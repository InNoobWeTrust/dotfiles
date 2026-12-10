import { constants } from "node:fs"
import { access, readFile, stat } from "node:fs/promises"
import { delimiter, dirname, isAbsolute, join, relative, resolve } from "node:path"
import {
  isExecutable,
  NativeProcesses,
  stderrLimit,
  stdoutLimit,
} from "../../../shared/process/native.ts"
import { findRdfLauncher, rdfCommand, rdfUnavailable } from "../../../shared/rdf/command.ts"
import { resolveWorkspacePath, within } from "../workspace/paths.ts"
import type { ProviderResult, QualityProvider } from "./contracts.ts"
import { checkApplicability, checkNativeOutput, providersForFile } from "./registry.ts"

const diagnosticLimit = 100

function validateTimeout(timeoutMs?: number): void {
  if (timeoutMs !== undefined && (!Number.isSafeInteger(timeoutMs) || timeoutMs <= 0))
    throw new Error("timeoutMs must be a positive safe integer")
}

/** Owns native CLI children only; project jobs share a single serial queue. */
export class QualityRunner {
  private readonly native = new NativeProcesses("Quality runner")
  private projectTail: Promise<unknown> = Promise.resolve()
  private fileRunning = 0
  private readonly fileWaiters: (() => void)[] = []
  private readonly active = new Set<Promise<unknown>>()

  constructor(private readonly cwd: string) {}

  private async paths(file: string, root: string) {
    // Feed even absolute operands through the existing relative-component checks.
    const workspace = await resolveWorkspacePath(this.cwd, ".", { directory: true })
    const operand = (input: string) => {
      if (input.split(/[\\/]/).includes("..")) throw new Error(`Unsafe path: ${input}`)
      return isAbsolute(input) ? relative(workspace.path, input) || "." : input
    }
    const target = await resolveWorkspacePath(workspace.path, operand(file))
    const boundary = await resolveWorkspacePath(workspace.path, operand(root), { directory: true })
    if (!(await stat(boundary.path)).isDirectory())
      throw new Error("Expected a workspace root directory")
    if (!within(boundary.path, target.path)) throw new Error("File is outside the requested root")
    await access(target.path, constants.R_OK)
    await access(boundary.path, constants.R_OK | constants.X_OK)
    return { file: target.path, root: boundary.path }
  }

  async runProvider(
    provider: QualityProvider,
    file: string,
    root: string,
    options?: { timeoutMs?: number },
  ): Promise<ProviderResult> {
    validateTimeout(options?.timeoutMs)
    return this.track(async () => {
      const paths = await this.paths(file, root)
      const run = () => this.execute(provider, paths.file, paths.root, options?.timeoutMs)
      if (provider.scope !== "project") return this.runFile(run, provider, options?.timeoutMs)
      return this.runProject(run)
    })
  }

  private runProject<T>(run: () => Promise<T>): Promise<T> {
    const queued = this.projectTail.then(run)
    this.projectTail = queued.catch(() => {})
    return queued
  }

  private async track<T>(run: () => Promise<T>): Promise<T> {
    if (this.native.closed) throw new Error("Quality runner is closed")
    const operation = run()
    this.active.add(operation)
    try {
      return await operation
    } finally {
      this.active.delete(operation)
    }
  }

  async runAll(
    file: string,
    root: string,
    options?: { tools?: string[]; timeoutMs?: number },
  ): Promise<ProviderResult[]> {
    validateTimeout(options?.timeoutMs)
    if (this.native.closed) throw new Error("Quality runner is closed")
    const paths = await this.paths(file, root)
    const providers = providersForFile(paths.file, paths.root).filter(
      (provider) => !options?.tools || options.tools.includes(provider.id),
    )
    const results = await Promise.allSettled(
      providers.map((provider) => this.runProvider(provider, paths.file, paths.root, options)),
    )
    return results.map((result, index) => {
      if (result.status === "fulfilled") return result.value
      return this.result(providers[index], options?.timeoutMs, "error", String(result.reason))
    })
  }

  private async runFile(
    run: () => Promise<ProviderResult>,
    provider: QualityProvider,
    override?: number,
  ): Promise<ProviderResult> {
    while (!this.native.closed && this.fileRunning >= 4)
      await new Promise<void>((resolve) => this.fileWaiters.push(resolve))
    if (this.native.closed)
      return this.result(provider, override, "error", "Quality runner is closed")
    this.fileRunning++
    try {
      return await run()
    } finally {
      this.fileRunning--
      this.fileWaiters.shift()?.()
    }
  }

  private result(
    provider: QualityProvider,
    override: number | undefined,
    status: ProviderResult["status"],
    note?: string,
  ): ProviderResult {
    return {
      provider: provider.id,
      mechanism: "cli",
      status,
      caps: {
        timeoutMs: override ?? provider.defaultTimeoutMs,
        stdoutBytes: stdoutLimit,
        stderrBytes: stderrLimit,
        diagnostics: diagnosticLimit,
      },
      evidence: { source: "cli", tool: provider.id },
      ...(note ? { note } : {}),
    }
  }

  private async executionContext(provider: QualityProvider, file: string, root: string) {
    if (provider.feedStdin) return { directory: root, input: await readFile(file) }
    if (provider.scope === "file") return { directory: dirname(file) }
    const manifest = provider.needs.includes("cargo-manifest") ? "Cargo.toml" : "go.mod"
    let dir = dirname(file)
    while (within(root, dir)) {
      try {
        if ((await stat(join(dir, manifest))).isFile()) return { directory: dir }
      } catch {}
      if (dir === root) break
      dir = dirname(dir)
    }
    throw new Error(`No ${manifest} found inside requested root`)
  }

  private async executable(
    name: string,
    directory: string,
    root: string,
  ): Promise<string | undefined> {
    if (name === rdfCommand[0]) return findRdfLauncher(this.cwd)
    let dir = directory
    while (within(root, dir)) {
      for (const bin of ["node_modules/.bin", ".venv/bin", "venv/bin", ".pixi/envs/default/bin"]) {
        const candidate = join(dir, bin, name)
        // Retain the launcher path: Node shims may depend on it.
        if (await isExecutable(candidate)) return candidate
      }
      if (dir === root) break
      dir = dirname(dir)
    }
    for (const entry of (process.env.PATH ?? "").split(delimiter).filter(Boolean)) {
      const candidate = resolve(this.cwd, entry, name)
      if (await isExecutable(candidate)) return candidate
    }
    return undefined
  }

  private async execute(
    provider: QualityProvider,
    file: string,
    root: string,
    override?: number,
  ): Promise<ProviderResult> {
    const result = this.result(provider, override, "error")
    try {
      if (this.native.closed) throw new Error("Quality runner is closed")
      const applicable = await checkApplicability(provider, file, root)
      if (applicable !== "ready") return { ...result, ...applicable }
      const argv = provider.argv(file)
      const executable = await this.executable(argv[0], dirname(file), root)
      if (!executable)
        return {
          ...result,
          status: "unavailable",
          note:
            provider.id === "rdflib"
              ? rdfUnavailable
              : "executable not found in workspace bins or PATH",
        }
      const timeoutMs = override ?? provider.defaultTimeoutMs
      validateTimeout(timeoutMs)
      const { directory, input } = await this.executionContext(provider, file, root)
      const output = await this.native.spawn(
        executable,
        argv.slice(1),
        directory,
        timeoutMs,
        override !== undefined,
        input,
      )
      const status = checkNativeOutput(provider, output)
      if (status) return { ...result, ...status }
      // Native relative paths are execution-directory-relative, not workspace-relative.
      const parsed = provider.parse(output, { root: directory, absoluteFile: file })
      if (output.code !== 0 && parsed.length === 0)
        throw new Error(
          `exited ${output.code} without parseable findings: ${output.stderr.slice(0, 4096)}`,
        )
      const normalized = parsed.map((diagnostic) => {
        const match = /^(.*):(\d+):(\d+)$/.exec(diagnostic.location)
        if (!match) throw new Error("invalid native diagnostic location")
        const absolute = resolve(directory, match[1])
        return {
          absolute,
          diagnostic: {
            ...diagnostic,
            location: `${relative(root, absolute)}:${match[2]}:${match[3]}`,
          },
        }
      })
      const selected = normalized
        .filter((item) => item.absolute === file)
        .map((item) => item.diagnostic)
      const other = parsed.length - selected.length
      const note = [
        provider.feedStdin
          ? "readonly stdin mode; workspace root markdownlint-cli2 configuration applied; subdirectory overrides are not applied"
          : undefined,
        other
          ? `+${other} findings in other files; run the tool directly for the full package report`
          : undefined,
      ]
        .filter(Boolean)
        .join("; ")
      return {
        ...result,
        status: "ok",
        diagnostics: selected.slice(0, diagnosticLimit),
        totalDiagnostics: selected.length,
        truncated: selected.length > diagnosticLimit,
        ...(note ? { note } : {}),
      }
    } catch (cause) {
      return { ...result, note: cause instanceof Error ? cause.message : String(cause) }
    }
  }

  async close(): Promise<void> {
    this.native.close()
    for (const resume of this.fileWaiters.splice(0)) resume()
    await Promise.allSettled([...this.active])
  }
}
