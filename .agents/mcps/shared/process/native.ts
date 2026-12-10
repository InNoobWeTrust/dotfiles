// Bounded native process groups used by file-quality checks and scoped RDF graph operations.
import { type ChildProcess, spawn } from "node:child_process"
import { constants } from "node:fs"
import { access, realpath, stat } from "node:fs/promises"
import { isAbsolute, relative, sep } from "node:path"

export const stdoutLimit = 4 * 1024 * 1024
export const stderrLimit = 64 * 1024
const timerLimit = 2_147_483_647

export interface NativeOutput {
  code: number | null
  stdout: string
  stderr: string
}

export async function isExecutable(path: string): Promise<string | undefined> {
  try {
    await access(path, constants.X_OK)
    if (!(await stat(path)).isFile()) return
    return await realpath(path)
  } catch {
    return
  }
}

/** True when a canonical absolute path is inside the canonical root. */
export function within(root: string, absolute: string): boolean {
  const rest = relative(root, absolute)
  return rest === "" || (!rest.startsWith(`..${sep}`) && rest !== ".." && !isAbsolute(rest))
}

export class NativeProcesses {
  private closing = false
  private readonly children = new Set<ChildProcess>()

  constructor(private readonly owner: string) {}

  get closed(): boolean {
    return this.closing
  }

  private kill(child: ChildProcess): void {
    if (!child.pid) return
    try {
      process.kill(-child.pid, "SIGKILL")
    } catch {
      child.kill("SIGKILL")
    }
  }

  spawn(
    executable: string,
    args: readonly string[],
    directory: string,
    timeoutMs: number,
    overridden: boolean,
    input?: Buffer,
  ): Promise<NativeOutput> {
    if (this.closing) return Promise.reject(new Error(`${this.owner} is closed`))
    return new Promise((resolve, reject) => {
      // Every invocation owns a group, including file tools that launch helper processes.
      const child = spawn(executable, [...args], {
        cwd: directory,
        shell: false,
        detached: true,
        stdio: [input === undefined ? "ignore" : "pipe", "pipe", "pipe"],
      })
      this.children.add(child)
      const stdout: Buffer[] = [],
        stderr: Buffer[] = []
      let stdoutBytes = 0,
        stderrBytes = 0
      let failure: Error | undefined
      let closedInput: Error | undefined
      const fail = (message: string) => {
        failure ??= new Error(message)
        this.kill(child)
      }
      const started = performance.now()
      let timer: ReturnType<typeof setTimeout>
      // Node timers overflow above 2^31-1. Re-arm bounded timer segments, never clamp the deadline.
      const arm = () => {
        const remaining = timeoutMs - (performance.now() - started)
        if (remaining <= 0)
          fail(
            `timed out after ${timeoutMs}ms (bound: ${overridden ? "caller override" : "provider default"})`,
          )
        else timer = setTimeout(arm, Math.min(remaining, timerLimit))
      }
      arm()
      if (input !== undefined) {
        child.stdin?.on("error", (cause: NodeJS.ErrnoException) => {
          const message = `stdin write failed: ${cause.message}`
          // A tool missing a dependency can exit before reading a large stdin.
          // Keep its native nonzero status and stderr when the pipe closes early.
          if (cause.code === "EPIPE" || cause.code === "ECONNRESET") closedInput = new Error(message)
          else fail(message)
        })
        child.stdin?.end(input)
      }
      child.stdout?.on("data", (chunk: Buffer) => {
        stdoutBytes += chunk.length
        if (stdoutBytes > stdoutLimit) fail("stdout exceeded 4MiB")
        else stdout.push(chunk)
      })
      child.stderr?.on("data", (chunk: Buffer) => {
        stderrBytes += chunk.length
        if (stderrBytes > stderrLimit) fail("stderr exceeded 64KiB")
        else stderr.push(chunk)
      })
      child.once("error", (cause) => {
        failure ??= cause
      })
      child.once("close", (code, signal) => {
        clearTimeout(timer)
        // Reap remaining descendants even if the native launcher exited first.
        this.kill(child)
        this.children.delete(child)
        if (failure) reject(failure)
        else if (this.closing) reject(new Error(`${this.owner} is closed`))
        else if (signal) reject(new Error(`terminated by ${signal}`))
        else if (closedInput && (code === 0 || !stderrBytes)) reject(closedInput)
        else
          resolve({
            code,
            stdout: Buffer.concat(stdout).toString("utf8"),
            stderr: Buffer.concat(stderr).toString("utf8"),
          })
      })
    })
  }

  close(): void {
    this.closing = true
    for (const child of this.children) this.kill(child)
  }
}
