import assert from "node:assert/strict"
import {
  access,
  chmod,
  mkdir,
  mkdtemp,
  readFile,
  realpath,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises"
import { tmpdir } from "node:os"
import { delimiter, join, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { Client } from "@modelcontextprotocol/sdk@1/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk@1/client/stdio.js"
import { discover } from "../src/language-service/discovery/discovery.ts"
import { recipeLanguages, recipes } from "../src/language-service/discovery/recipes.ts"
import { detectProjectRoot } from "../src/language-service/discovery/roots.ts"
import { LspClient } from "../src/language-service/protocol/client.ts"
import { caps } from "../src/language-service/protocol/semantics.ts"
import { measurementNote, runMeasurements } from "./measure.ts"

const workspace = await mkdtemp(join(tmpdir(), "lsp-mcp-e2e-"))
const projectBin = join(workspace, ".venv/bin")
const globalBin = join(workspace, "global-bin")
const noLeanBin = join(workspace, "no-lean-bin")
const astBin = join(workspace, "ast-bin")
const dirtyBin = join(workspace, "dirty-bin")
await mkdir(projectBin, { recursive: true })
await mkdir(globalBin)
await mkdir(noLeanBin)
await mkdir(astBin)
await mkdir(dirtyBin)
await mkdir(join(workspace, ".git"))
const fixture = resolve(import.meta.dir, "fake-lsp.ts")
const entrypoint = resolve(import.meta.dir, "../bin/mcp-lsp")
const staticTools = [
  "ast_grep_search",
  "definition",
  "diagnostics",
  "format",
  "hover",
  "lean_goal",
  "references",
  "rename",
  "request",
  "resolve_symbols",
  "symbols",
  "workspace_symbols",
]

interface LauncherConfig {
  expectArgs?: unknown[]
  env?: Record<string, unknown>
  tag?: string
  pidFile?: string
}
async function launcher(directory: string, name: string, config: LauncherConfig) {
  const lines = [`#!${process.execPath}`]
  if (config.expectArgs !== undefined) {
    lines.push(
      `if (JSON.stringify(process.argv.slice(2)) !== ${JSON.stringify(JSON.stringify(config.expectArgs))}) process.exit(42);`,
    )
  }
  if (config.env)
    lines.push(`process.env.LSP_FAKE_OPTIONS = ${JSON.stringify(JSON.stringify(config.env))};`)
  if (config.tag) lines.push(`process.env.LSP_FAKE_TAG = ${JSON.stringify(config.tag)};`)
  if (config.pidFile)
    lines.push(
      `process.env.LSP_FAKE_PID_FILE = ${JSON.stringify(join(workspace, config.pidFile))};`,
    )
  lines.push(`await import(${JSON.stringify(fixture)});`)
  const path = join(directory, name)
  await writeFile(path, `${lines.join("\n")}\n`)
  await chmod(path, 0o755)
}

for (const directory of [projectBin, globalBin]) {
  await launcher(directory, "pyright-langserver", { expectArgs: ["--stdio"] })
  await launcher(directory, "ty", { expectArgs: ["server"], tag: "ty", pidFile: "ty.pid" })
  await launcher(directory, "pyrefly", { expectArgs: ["lsp"] })
  await launcher(directory, "basedpyright-langserver", {
    expectArgs: ["--stdio"],
    env: { crash: true },
  })
}
await launcher(globalBin, "rust-analyzer", {
  expectArgs: [],
  env: {
    pullDiagnostics: true,
    definitions: 12,
    references: 120,
    workspaceSymbols: 60,
    symbolCallsFile: join(workspace, "symbol-calls"),
    navigationCallsFile: join(workspace, "navigation-calls"),
    requestCallsFile: join(workspace, "request-calls"),
    definitionTargets: {
      "body-call.rs": [{ file: "body-target.rs", line: 1, character: 9 }],
      "field-body.rs": [{ file: "field-body-target.rs", line: 1, character: 2 }],
      "variable-body.rs": [{ file: "variable-body-target.rs", line: 1, character: 2 }],
      "indented-body.rs": [{ file: "indented-body-target.rs", line: 0, character: 2 }],
      "same-line-body.rs": [{ file: "same-line-body-target.rs", line: 0, character: 9 }],
      "missing-body.rs": [{ file: "missing-body-target.rs", line: 0, character: 0 }],
      "outside-body.rs": [{ uri: "untitled:scratch", line: 0, character: 0 }],
      "recipe-body.rs": [{ file: "body-target.zzz", line: 0, character: 0 }],
      "failed-body.rs": [{ file: "failed-symbol.rs", line: 0, character: 0 }],
      "overflow-body.rs": [{ file: "overflow.rs", line: 0, character: 0 }],
      "none-body.rs": [{ file: "no-enclosing.rs", line: 0, character: 0 }],
      "malformed-body.rs": [{ file: "malformed-body-target.rs", line: 0, character: 0 }],
      "payload-body.rs": [
        { file: "payload-target.rs", line: 0, character: 0 },
        { file: "payload-target.rs", line: 0, character: 0 },
        { file: "payload-target.rs", line: 0, character: 0 },
      ],
    },
    referenceTargets: {
      "grouped.rs": [
        { file: "group-a.rs", line: 0, character: 0 },
        { file: "group-b.rs", line: 0, character: 0 },
        { file: "group-a.rs", line: 0, character: 0 },
        { uri: "untitled:external" },
      ],
      "many-refs.rs": Array.from({ length: 31 }, (_, index) => ({
        file: `ref-${index}.rs`,
        line: 0,
        character: 0,
      })),
      "overflow-refs.rs": [{ file: "overflow.rs", line: 0, character: 0 }],
      "no-provider-refs.rs": [{ file: "no-provider-ref.sh", line: 0, character: 0 }],
      "failed-refs.rs": [{ file: "failed-symbol.rs", line: 0, character: 0 }],
      "read-failed-refs.rs": [{ file: "read-failed-ref.zzz", line: 0, character: 0 }],
      "group-cap.rs": Array.from({ length: 21 }, (_, index) => ({
        file: `cap-${index}.rs`,
        line: 0,
        character: 0,
      })),
      "char-cap.rs": [
        { file: "char-a.rs", line: 0, character: 0 },
        { file: "char-b.rs", line: 0, character: 0 },
      ],
    },
    documentSymbolFailures: ["failed-symbol.rs"],
    documentSymbols: {
      "nested.rs": [
        {
          name: "Outer",
          kind: 5,
          range: { start: { line: 0, character: 0 }, end: { line: 5, character: 1 } },
          selectionRange: {
            start: { line: 0, character: 6 },
            end: { line: 0, character: 11 },
          },
          children: [
            {
              name: "render",
              kind: 6,
              range: { start: { line: 1, character: 2 }, end: { line: 4, character: 3 } },
              selectionRange: {
                start: { line: 1, character: 2 },
                end: { line: 1, character: 8 },
              },
              children: [13, 7, 8].map((kind, index) => ({
                name: ["local", "property", "field"][index],
                kind,
                range: {
                  start: { line: 2 + index, character: 4 },
                  end: { line: 2 + index, character: 10 },
                },
                selectionRange: {
                  start: { line: 2 + index, character: 4 },
                  end: { line: 2 + index, character: 9 },
                },
              })),
            },
          ],
        },
      ],
      "flat.rs": [
        {
          name: "flat",
          kind: 12,
          containerName: "Outer",
          location: {
            range: { start: { line: 0, character: 9 }, end: { line: 2, character: 1 } },
          },
        },
      ],
      "compact.rs": [
        {
          name: "Compact",
          kind: 5,
          range: { start: { line: 0, character: 0 }, end: { line: 20, character: 1 } },
          selectionRange: { start: { line: 0, character: 6 }, end: { line: 0, character: 13 } },
          children: [
            {
              name: "state",
              kind: 7,
              range: { start: { line: 1, character: 2 }, end: { line: 1, character: 12 } },
              selectionRange: { start: { line: 1, character: 2 }, end: { line: 1, character: 7 } },
            },
            {
              name: "run",
              kind: 6,
              range: { start: { line: 3, character: 2 }, end: { line: 12, character: 3 } },
              selectionRange: { start: { line: 3, character: 2 }, end: { line: 3, character: 5 } },
              children: [
                {
                  name: "schema",
                  kind: 7,
                  range: { start: { line: 5, character: 4 }, end: { line: 5, character: 15 } },
                  selectionRange: {
                    start: { line: 5, character: 4 },
                    end: { line: 5, character: 10 },
                  },
                },
                {
                  name: "helper",
                  kind: 12,
                  range: { start: { line: 7, character: 4 }, end: { line: 9, character: 5 } },
                  selectionRange: {
                    start: { line: 7, character: 13 },
                    end: { line: 7, character: 19 },
                  },
                },
                {
                  name: "local",
                  kind: 13,
                  range: { start: { line: 10, character: 4 }, end: { line: 10, character: 15 } },
                  selectionRange: {
                    start: { line: 10, character: 4 },
                    end: { line: 10, character: 9 },
                  },
                },
              ],
            },
            {
              name: "field",
              kind: 8,
              range: { start: { line: 13, character: 2 }, end: { line: 13, character: 12 } },
              selectionRange: {
                start: { line: 13, character: 2 },
                end: { line: 13, character: 7 },
              },
            },
            {
              name: "wait.then() callback",
              kind: 12,
              range: { start: { line: 14, character: 2 }, end: { line: 14, character: 24 } },
              selectionRange: {
                start: { line: 14, character: 2 },
                end: { line: 14, character: 8 },
              },
            },
            {
              name: "anonymous(value)",
              kind: 12,
              range: { start: { line: 15, character: 2 }, end: { line: 15, character: 24 } },
              selectionRange: {
                start: { line: 15, character: 2 },
                end: { line: 15, character: 8 },
              },
            },
            {
              name: "operator()",
              kind: 12,
              range: { start: { line: 16, character: 2 }, end: { line: 16, character: 24 } },
              selectionRange: {
                start: { line: 16, character: 2 },
                end: { line: 16, character: 10 },
              },
            },
            {
              name: "localField",
              kind: 13,
              range: { start: { line: 17, character: 2 }, end: { line: 17, character: 16 } },
              selectionRange: {
                start: { line: 17, character: 2 },
                end: { line: 17, character: 12 },
              },
            },
          ],
        },
      ],
      "many-outline.rs": Array.from({ length: 81 }, (_, index) => ({
        name: `s${index}`,
        kind: 12,
        range: { start: { line: index, character: 0 }, end: { line: index, character: 10 } },
        selectionRange: {
          start: { line: index, character: 0 },
          end: { line: index, character: 8 },
        },
      })),
      "long-outline.rs": [
        {
          name: `${"é".repeat(500)}"\\\n😀`,
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 2, character: 0 } },
          selectionRange: { start: { line: 0, character: 1 }, end: { line: 0, character: 4 } },
        },
        {
          name: "x".repeat(caps.outlineChars),
          kind: 12,
          range: { start: { line: 3, character: 0 }, end: { line: 3, character: 2 } },
          selectionRange: { start: { line: 3, character: 0 }, end: { line: 3, character: 1 } },
        },
      ],

      "boundary.rs": [
        ...Array.from({ length: 500 }, (_, index) => ({
          name: `symbol${index}`,
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 0, character: 2 } },
          selectionRange: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
        })),
        // This visited object is not a retained flattened symbol and must not affect the cap.
        { name: "invalid" },
      ],
      "cross-boundary.rs": [
        {
          name: "short",
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
          selectionRange: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
        },
      ],
      "overflow.rs": Array.from({ length: 501 }, (_, index) => ({
        name: `symbol${index}`,
        kind: 12,
        range: { start: { line: 0, character: 0 }, end: { line: 0, character: 2 } },
        selectionRange: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
      })),
      "body-target.rs": [
        {
          name: "target",
          kind: 12,
          range: { start: { line: 1, character: 0 }, end: { line: 5, character: 0 } },
          selectionRange: { start: { line: 1, character: 9 }, end: { line: 1, character: 15 } },
        },
      ],
      "field-body-target.rs": [
        {
          name: "Outer",
          kind: 5,
          range: { start: { line: 0, character: 0 }, end: { line: 3, character: 0 } },
          selectionRange: { start: { line: 0, character: 6 }, end: { line: 0, character: 11 } },
          children: [
            {
              name: "field",
              kind: 8,
              range: { start: { line: 1, character: 2 }, end: { line: 1, character: 13 } },
              selectionRange: { start: { line: 1, character: 2 }, end: { line: 1, character: 7 } },
            },
          ],
        },
      ],
      "variable-body-target.rs": [
        {
          name: "outer",
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 3, character: 0 } },
          selectionRange: { start: { line: 0, character: 9 }, end: { line: 0, character: 14 } },
          children: [
            {
              name: "local",
              kind: 13,
              range: { start: { line: 1, character: 2 }, end: { line: 1, character: 13 } },
              selectionRange: { start: { line: 1, character: 8 }, end: { line: 1, character: 13 } },
            },
          ],
        },
      ],
      "indented-body-target.rs": [
        {
          name: "target",
          kind: 12,
          range: { start: { line: 0, character: 2 }, end: { line: 1, character: 0 } },
          selectionRange: { start: { line: 0, character: 11 }, end: { line: 0, character: 17 } },
        },
      ],
      "same-line-body-target.rs": [
        {
          name: "target",
          kind: 12,
          range: { start: { line: 0, character: 9 }, end: { line: 0, character: 20 } },
          selectionRange: { start: { line: 0, character: 9 }, end: { line: 0, character: 15 } },
        },
      ],
      "no-enclosing.rs": [],
      "malformed-body-target.rs": [
        {
          name: "broken",
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 99, character: 1 } },
          selectionRange: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
        },
      ],
      "payload-target.rs": [
        {
          name: "payload",
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 0, character: 9000 } },
          selectionRange: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
        },
      ],
      ...Object.fromEntries(
        [
          "group-a.rs",
          "group-b.rs",
          ...Array.from({ length: 21 }, (_, index) => `cap-${index}.rs`),
          "char-a.rs",
        ].map((file, index) => [
          file,
          [
            {
              name: `caller${index}`,
              kind: 12,
              range: { start: { line: 0, character: 0 }, end: { line: 1, character: 0 } },
              selectionRange: {
                start: { line: 0, character: 0 },
                end: { line: 0, character: 1 },
              },
              children: [
                {
                  name: "local",
                  kind: 13,
                  range: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
                  selectionRange: {
                    start: { line: 0, character: 0 },
                    end: { line: 0, character: 1 },
                  },
                },
              ],
            },
          ],
        ]),
      ),
      "char-b.rs": [
        {
          name: "x".repeat(6000),
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 1, character: 0 } },
          selectionRange: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
        },
      ],
    },
  },
  pidFile: "rust.pid",
})
await launcher(globalBin, "tsgo", {
  expectArgs: ["--lsp", "--stdio"],
  env: {
    documentSymbols: {
      "ts-locals.ts": [
        {
          name: "outer",
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 3, character: 1 } },
          selectionRange: { start: { line: 0, character: 9 }, end: { line: 0, character: 14 } },
          children: [
            {
              name: "local",
              kind: 13,
              range: { start: { line: 1, character: 2 }, end: { line: 2, character: 10 } },
              selectionRange: { start: { line: 1, character: 8 }, end: { line: 1, character: 13 } },
            },
          ],
        },
      ],
    },
  },
})
await launcher(dirtyBin, "rust-analyzer", {
  expectArgs: [],
  env: {
    dirtyFile: true,
    syncLogFile: join(workspace, "sync-log"),
    symbolCallsFile: join(workspace, "dirty-symbol-calls"),
  },
})
await launcher(globalBin, "gopls", { expectArgs: [], env: { publish: "once" }, pidFile: "go.pid" })
await launcher(globalBin, "bash-language-server", {
  expectArgs: ["start"],
  env: { publish: "delayed", supports: { references: false, symbols: false } },
  pidFile: "bash.pid",
})
await launcher(globalBin, "marksman", {
  expectArgs: ["server"],
  env: { noRename: true, formatMode: "empty", definitions: 0, references: 0 },
})
await launcher(globalBin, "vue-language-server", {
  expectArgs: ["--stdio"],
  env: { renameFileOps: true, supports: { references: false } },
})
await launcher(globalBin, "lake", {
  expectArgs: ["serve"],
  env: { cwdFile: join(workspace, "lake.cwd") },
  pidFile: "lake.pid",
})
const astGrep = join(astBin, "ast-grep")
await writeFile(
  astGrep,
  `#!${process.execPath}\nimport { readFileSync } from "node:fs";\nif (process.argv[2] === "--version") console.log("ast-grep 0.51.0");\nelse { console.error("fixture warning"); console.log(readFileSync("ast-results.json", "utf8")); }\n`,
)
await chmod(astGrep, 0o755)
// The launcher is a POSIX sh shim over Bun: keep the hermetic PATH functional
// by adding exactly the executables the shim needs before it execs the server.
for (const name of ["dirname", "env", "bun"]) {
  const resolved = Bun.which(name)
  assert(resolved, `${name} must be resolvable for the launcher shim`)
  await symlink(resolved, join(globalBin, name))
  await symlink(resolved, join(noLeanBin, name))
  await symlink(resolved, join(dirtyBin, name))
}
const transports: StdioClientTransport[] = []
async function cleanup() {
  await Promise.allSettled(transports.map((transport) => transport.close()))
  await rm(workspace, { recursive: true, force: true })
}

function decode<T>(response: unknown): T {
  const value = response as { content: { text: string }[] }
  const first = value.content[0]
  assert(first && typeof first.text === "string")
  return JSON.parse(first.text) as T
}

async function connect(extra: Record<string, string> = {}) {
  const transport = new StdioClientTransport({
    command: entrypoint,
    args: [],
    cwd: workspace,
    env: Object.fromEntries(
      Object.entries({ ...process.env, PATH: globalBin, ...extra }).filter(
        (entry): entry is [string, string] => entry[1] !== undefined,
      ),
    ),
    stderr: "pipe",
  })
  transports.push(transport)
  transport.stderr?.on("data", (chunk) => process.stderr.write(chunk))
  const client = new Client({ name: "lsp-e2e", version: "1" })
  await client.connect(transport)
  return client
}

interface ProviderEnvelope<T> {
  provider: string
  mechanism: "lsp" | "cli"
  status: "ok" | "unavailable" | "not-applicable" | "error"
  data?: T
  note?: string
  evidence: { source: string }
}
const semanticTools = new Set([
  "hover",
  "definition",
  "references",
  "resolve_symbols",
  "symbols",
  "workspace_symbols",
  "diagnostics",
  "lean_goal",
])

// Keep every original digest assertion below, but validate the new wire envelope
// before unwrapping it. Raw requests and edit results are deliberately untouched.
async function call<T>(client: Client, name: string, args: object): Promise<T> {
  const response = await client.callTool({ name, arguments: args })
  assert.notEqual(
    response.isError,
    true,
    `${name} failed: ${(response.content as { text: string }[])[0]?.text}`,
  )
  if (!semanticTools.has(name)) return decode<T>(response)
  const providers = decode<Array<ProviderEnvelope<T> & { entry?: unknown }>>(response)
  assert(Array.isArray(providers), `${name} must return a literal array`)
  if (name === "resolve_symbols") {
    const entries = (args as { entries: unknown[] }).entries
    assert.equal(providers.length, entries.length)
    for (let index = 0; index < providers.length; index++) {
      const row = providers[index]
      assert(row)
      assert.equal(row.mechanism, "lsp")
      assert(row.provider)
      assert(row.evidence.source)
      assert.deepEqual(row.entry, entries[index])
      if (row.status === "ok") assert(row.data !== undefined)
    }
    return providers as T
  }
  if (name !== "diagnostics") assert.equal(providers.length, 1)
  const selected = providers[0]
  assert(selected)
  assert.equal(selected.mechanism, "lsp")
  assert.equal(selected.status, "ok", selected.note)
  assert(selected.provider)
  assert(selected.evidence.source)
  assert(selected.data !== undefined, `${name} must preserve the digest in [0].data`)
  if (name === "diagnostics") {
    const file = (args as { file: string }).file
    const expected = file.endsWith(".py") ? "ruff" : file.endsWith(".sh") ? "shellcheck" : undefined
    if (expected) {
      const cli = providers.find((entry) => entry.provider === expected)
      assert(cli, `${expected} must be included even on a hermetic PATH`)
      assert.equal(cli.mechanism, "cli")
      assert.equal(cli.status, "unavailable")
    }
  }
  return selected.data
}

async function providerFailure(client: Client, name: string, args: object, status: string) {
  const response = await client.callTool({ name, arguments: args })
  assert.notEqual(response.isError, true)
  const providers = decode<ProviderEnvelope<unknown>[]>(response)
  assert(Array.isArray(providers))
  assert.equal(providers.length, 1)
  assert.equal(providers[0]?.mechanism, "lsp")
  assert.equal(providers[0]?.status, status)
  return providers[0]?.note ?? ""
}

async function fails(client: Client, name: string, args: object): Promise<string> {
  const response = await client.callTool({ name, arguments: args })
  assert.equal(response.isError, true, `${name} unexpectedly succeeded`)
  const content = response.content as { text: string }[]
  const error = JSON.parse(content[0]?.text ?? "null") as { error?: string }
  return error.error ?? ""
}

const readText = (name: string) => readFile(join(workspace, name), "utf8")
const readPid = async (name: string) => Number(await readText(name))
const exists = (path: string) =>
  access(path).then(
    () => true,
    () => false,
  )
const alive = (pid: number) => {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}
async function waitForDead(pid: number, ms = 5000) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    if (!alive(pid)) return true
    await Bun.sleep(50)
  }
  return false
}

async function metadataCheck() {
  assert.equal(recipes.length, 23)
  assert.equal(new Set(recipes.map((recipe) => recipe.id)).size, recipes.length)
  // Recipe IDs and their user-facing server names.
  assert.deepEqual(Object.fromEntries(recipes.map(({ id, name }) => [id, name])), {
    "typescript-native": "tsgo",
    typescript: "typescript-language-server",
    ty: "ty",
    pyrefly: "pyrefly",
    pyright: "pyright",
    basedpyright: "basedpyright",
    lean: "lake",
    "lean-server": "lean",
    "rust-glancer": "rust-glancer",
    rust: "rust-analyzer",
    go: "gopls",
    bash: "bash-language-server",
    dockerfile: "dockerfile-language-server",
    markdown: "marksman",
    typst: "tinymist",
    makefile: "autotools-language-server",
    toml: "tombi",
    yaml: "yaml-language-server",
    json: "json-lsp",
    html: "html-lsp",
    css: "css-lsp",
    vue: "vue-language-server",
    tailwind: "tailwindcss-language-server",
  })
  for (const recipe of recipes) {
    for (const extension of recipe.extensions) {
      assert(
        recipe.languages[extension],
        `${recipe.id} is missing a language mapping for ${extension}`,
      )
    }
    for (const key of Object.keys(recipe.languages)) {
      assert(recipe.extensions.includes(key), `${recipe.id} maps unlisted language key ${key}`)
    }
  }
  assert.deepEqual(
    recipeLanguages("app.ts").map(({ recipe }) => [recipe.id, recipe.args]),
    [
      ["typescript-native", ["--lsp", "--stdio"]],
      ["typescript", ["--stdio"]],
    ],
  )
  assert.deepEqual(
    recipeLanguages("temp.rs").map(({ recipe, languageId }) => [recipe.id, languageId]),
    [
      ["rust-glancer", "rust"],
      ["rust", "rust"],
    ],
  )
  assert.deepEqual(recipes.find(({ id }) => id === "rust-glancer")?.args, ["lsp"])
  assert.deepEqual(
    recipeLanguages("Dockerfile").map(({ recipe, languageId }) => [recipe.id, languageId]),
    [["dockerfile", "dockerfile"]],
  )
  assert.deepEqual(
    recipeLanguages("go.work").map(({ recipe }) => recipe.id),
    ["go"],
  )
  assert.deepEqual(
    recipeLanguages("settings.toml").map(({ recipe, languageId }) => [recipe.id, languageId]),
    [["toml", "toml"]],
  )
  assert.deepEqual(recipes.find(({ id }) => id === "toml")?.args, ["lsp"])
  assert.deepEqual(
    recipeLanguages("Main.lean").map(({ recipe, languageId }) => [
      recipe.id,
      languageId,
      recipe.args,
    ]),
    [
      ["lean", "lean", ["serve"]],
      ["lean-server", "lean", ["--server"]],
    ],
  )
  const leanRecipe = recipes.find(({ id }) => id === "lean")
  assert(leanRecipe)
  const canonicalWorkspace = await realpath(workspace)
  for (const [directory, marker] of [
    ["lean-root-toml", "lakefile.toml"],
    ["lean-root-lean", "lakefile.lean"],
    ["lean-root-chain", "lean-toolchain"],
  ] as const) {
    const project = join(workspace, directory)
    await mkdir(join(project, "sub"), { recursive: true })
    await writeFile(join(project, marker), "fixture\n")
    await writeFile(join(project, "sub", "Main.lean"), "example\n")
    const file = await realpath(join(project, "sub", "Main.lean"))
    assert.equal(
      await detectProjectRoot(leanRecipe, file, canonicalWorkspace),
      await realpath(project),
      `${marker} must select the nearest project root`,
    )
  }
  const unmarked = join(workspace, "lean-no-root")
  await mkdir(unmarked)
  await writeFile(join(unmarked, "Main.lean"), "example\n")
  assert.equal(
    await detectProjectRoot(
      leanRecipe,
      await realpath(join(unmarked, "Main.lean")),
      canonicalWorkspace,
    ),
    canonicalWorkspace,
  )
  assert.deepEqual(recipeLanguages("unknown.zzz"), [])
  assert.equal(recipeLanguages("module.pyi")[0]?.recipe.id, "ty")
  const records = await discover(workspace, globalBin)
  const python = records.find((record) => record.id === "pyright")
  assert.equal(python?.executable, join(projectBin, "pyright-langserver"))
  assert.deepEqual(
    records.filter((record) => record.languageIds.includes("python")).map((record) => record.id),
    ["ty", "pyrefly", "pyright", "basedpyright"],
  )
  assert.equal(records.find((record) => record.id === "lean")?.executable, join(globalBin, "lake"))
  assert(
    records.every((record) => record.source.startsWith("project:") || record.source === "PATH"),
  )
}

async function reuseCheck() {
  const client = await connect()
  await writeFile(join(workspace, "reuse.py"), "alpha = 1\nbeta = 2\n")
  const first = await call<{ hover: string }>(client, "hover", {
    file: "reuse.py",
    line: 1,
    character: 1,
  })
  assert.equal(first.hover, "pos:0:0")
  const pid = await readPid("ty.pid")
  const definition = await call<{ locations: { location: string }[]; totalLocations: number }>(
    client,
    "definition",
    { file: "reuse.py", line: 1, character: 1 },
  )
  assert.equal(definition.totalLocations, 1)
  assert.equal(definition.locations[0]?.location, "reuse.py:2:3")
  const uri = pathToFileURL(join(workspace, "reuse.py")).href
  const echo = await call<{ calls: string[]; tag: string; processId: number }>(client, "request", {
    server: "ty",
    method: "textDocument/hover",
    params: { textDocument: { uri }, position: { line: 0, character: 0 } },
  })
  assert.deepEqual(echo.calls, ["open", "definition"])
  assert.equal(echo.tag, "ty")
  assert.equal(echo.processId, pid)
  await writeFile(join(workspace, "reuse.py"), "gamma = 3\n")
  const drift = await call<{ hover: string }>(client, "hover", {
    file: "reuse.py",
    line: 1,
    character: 1,
  })
  assert.equal(drift.hover, "pos:0:0")
  const after = await call<{ calls: string[]; processId: number }>(client, "request", {
    server: "ty",
    method: "textDocument/hover",
    params: { textDocument: { uri }, position: { line: 1, character: 0 } },
  })
  assert(after.calls.includes("change"), "disk drift must be synced with didChange")
  assert.equal(after.processId, pid)
  assert.equal(await readPid("ty.pid"), pid)
  await client.close()
  assert(await waitForDead(pid), "closing MCP must stop its owned LSP child")
}

async function conversionCheck() {
  const client = await connect()
  await writeFile(join(workspace, "conv.py"), "😀x\nvalue = 2\n")
  const emoji = await call<{ hover: string }>(client, "hover", {
    file: "conv.py",
    line: 1,
    character: 4,
  })
  assert.equal(emoji.hover, "pos:0:3")
  const second = await call<{ hover: string }>(client, "hover", {
    file: "conv.py",
    line: 2,
    character: 4,
  })
  assert.equal(second.hover, "pos:1:3")
  assert.match(
    await fails(client, "hover", { file: "conv.py", line: 1, character: 5 }),
    /out of bounds/,
  )
  assert.match(
    await fails(client, "hover", { file: "conv.py", line: 9, character: 1 }),
    /out of bounds/,
  )
  const definition = await call<{ locations: { location: string }[] }>(client, "definition", {
    file: "conv.py",
    line: 2,
    character: 1,
  })
  assert.equal(definition.locations[0]?.location, "conv.py:2:3")
  await client.close()
}

async function parallelCheck() {
  const client = await connect()
  await writeFile(join(workspace, "parallel.py"), "first = 1\nsecond = 2\n")
  const [hover, definition] = await Promise.all([
    call<{ hover: string }>(client, "hover", {
      file: "parallel.py",
      line: 1,
      character: 1,
    }),
    call<{ locations: { location: string }[]; totalLocations: number }>(client, "definition", {
      file: "parallel.py",
      line: 1,
      character: 1,
    }),
  ])
  assert.equal(hover.hover, "pos:0:0")
  assert.equal(definition.totalLocations, 1)
  const uri = pathToFileURL(join(workspace, "parallel.py")).href
  const echo = await call<{ calls: string[] }>(client, "request", {
    server: "ty",
    method: "textDocument/hover",
    params: { textDocument: { uri }, position: { line: 0, character: 0 } },
  })
  assert.deepEqual(
    echo.calls.filter((name) => name === "open"),
    ["open"],
    "parallel calls on one file must coalesce into a single didOpen",
  )
  await client.close()
}

async function augmentationCheck() {
  const client = await connect({ PATH: [astBin, globalBin].join(delimiter) })
  const symbolCallsFile = join(workspace, "symbol-calls")
  const navigationCallsFile = join(workspace, "navigation-calls")
  await rm(symbolCallsFile, { force: true })
  await rm(navigationCallsFile, { force: true })

  const nested = "class Outer {\n  render() {\n    needle();\n    needle();\n  }\n}\n"
  const flat = "function flat() {\n  flatCall();\n}\n"
  await writeFile(join(workspace, "nested.rs"), nested)
  const tsLocals = "function outer() {\n  const local = 1\n  local()\n}\n"
  await writeFile(join(workspace, "ts-locals.ts"), tsLocals)
  await writeFile(join(workspace, "flat.rs"), flat)
  await writeFile(join(workspace, "boundary.rs"), "x\n")
  await writeFile(join(workspace, "cross-boundary.rs"), "xy\n")
  await writeFile(join(workspace, "overflow.rs"), "x\n")
  await writeFile(join(workspace, "no-symbol.sh"), "x\n")
  const match = (file: string, text: string, start: number) => ({
    text,
    file: join(workspace, file),
    language: "Rust",
    range: {
      byteOffset: { start, end: start + Buffer.byteLength(text) },
      // Deliberately untrusted coordinates: enrichment must use byteOffset.
      start: { line: 99, column: 99 },
      end: { line: 99, column: 99 + text.length },
    },
    marker: "kept",
    lines: [text],
    metaVariables: {
      single: { A: { text, range: { start: { line: 7, column: 2 } } } },
    },
  })
  const search = async (matches: unknown[], symbolIds?: boolean) => {
    await writeFile(join(workspace, "ast-results.json"), JSON.stringify(matches))
    return call<{
      matches: Array<{
        file: string
        marker?: string
        lines?: string[]
        range: {
          start: { line: number; column: number }
          end: { line: number; column: number }
        }
        metaVariables?: { single: { A: { range: { start: { line: number } } } } }
        symbol?: {
          address: string
          name: string
          kind: string
          file: string
          line: number
          character: number
        }
      }>
      symbolWarnings?: string[]
      warnings: string
    }>(client, "ast_grep_search", {
      language: "rust",
      paths: ["."],
      kind: "call_expression",
      ...(symbolIds === undefined ? {} : { symbol_ids: symbolIds }),
    })
  }

  const nestedOffset = Buffer.byteLength(nested.slice(0, nested.indexOf("needle")))
  const secondOffset = Buffer.byteLength(nested.slice(0, nested.lastIndexOf("needle")))
  const nestedMatches = [
    match("nested.rs", "needle", nestedOffset),
    match("nested.rs", "needle", secondOffset),
  ]
  const explicitlyOff = await search(nestedMatches, false)
  assert.equal("symbolWarnings" in explicitlyOff, false)
  assert(explicitlyOff.matches.every((entry) => !("symbol" in entry)))
  assert(explicitlyOff.matches.every((entry) => !("lines" in entry)))
  assert.equal(await Bun.file(symbolCallsFile).exists(), false)

  const baseline = await search(nestedMatches)
  const hierarchical = await search(nestedMatches, true)
  assert.deepEqual(hierarchical, baseline)
  assert.equal(baseline.matches[0]?.file, "nested.rs")
  assert.equal("charCount" in (baseline.matches[0] ?? {}), false)
  assert.equal(baseline.matches[0]?.range.start.line, 100)
  assert.equal(baseline.matches[0]?.range.end.line, 100)
  assert.equal(baseline.matches[0]?.range.start.column, 99)
  assert.equal(baseline.matches[0]?.marker, "kept")
  assert.equal(baseline.matches[0]?.metaVariables?.single.A.range.start.line, 8)
  assert.equal(hierarchical.warnings, "fixture warning\n")
  assert.equal(hierarchical.warnings, baseline.warnings)
  assert.deepEqual(hierarchical.symbolWarnings, [])
  assert(hierarchical.matches.every((entry) => entry.range.start.line === 100))
  assert(hierarchical.matches.every((entry) => !("lines" in entry)))
  assert(hierarchical.matches.every((entry) => entry.marker === "kept"))
  assert(hierarchical.matches.every((entry) => !entry.file.startsWith(workspace)))
  assert(Buffer.byteLength(JSON.stringify(hierarchical.matches[0]), "utf8") < 512)
  assert(
    hierarchical.matches.every((entry) => entry.metaVariables?.single.A.range.start.line === 8),
  )
  assert.deepEqual(
    hierarchical.matches.map((entry) => entry.symbol),
    [
      {
        address: "nested.rs:2:3::Outer/render",
        name: "render",
        kind: "Method",
        file: "nested.rs",
        line: 2,
        character: 3,
      },
      {
        address: "nested.rs:2:3::Outer/render",
        name: "render",
        kind: "Method",
        file: "nested.rs",
        line: 2,
        character: 3,
      },
    ],
  )
  assert.equal((await readFile(symbolCallsFile, "utf8")).trim().split("\n").length, 2)

  const flatOffset = Buffer.byteLength(flat.slice(0, flat.indexOf("flatCall")))
  const flattened = await search([match("flat.rs", "flatCall", flatOffset)], true)
  assert.deepEqual(flattened.matches[0]?.symbol, {
    address: "flat.rs:1:10::Outer/flat",
    name: "flat",
    kind: "Function",
    file: "flat.rs",
    line: 1,
    character: 10,
  })
  assert.equal((await readFile(symbolCallsFile, "utf8")).trim().split("\n").length, 3)

  const tsOffset = Buffer.byteLength(tsLocals.slice(0, tsLocals.lastIndexOf("local()")))
  const tsAnchored = await search([match("ts-locals.ts", "local()", tsOffset)], true)
  assert.equal(tsAnchored.matches[0]?.symbol?.name, "outer")
  assert.equal(tsAnchored.matches[0]?.symbol?.kind, "Function")

  const boundary = await search([match("boundary.rs", "x", 0)], true)
  assert.equal(boundary.matches[0]?.symbol?.address, "boundary.rs:1:1::symbol0")
  assert.deepEqual(boundary.symbolWarnings, [])

  const crossBoundary = await search([match("cross-boundary.rs", "xy", 0)], true)
  assert.equal(crossBoundary.matches[0]?.symbol, undefined)
  assert.deepEqual(crossBoundary.symbolWarnings, [])

  const overflow = await search([match("overflow.rs", "x", 0)], true)
  assert.equal(overflow.matches[0]?.symbol, undefined)
  assert.equal(overflow.symbolWarnings?.length, 1)
  assert.match(overflow.symbolWarnings?.[0] ?? "", /501 symbols exceed cap 500/)

  const missingCapability = await search([match("no-symbol.sh", "x", 0)], true)
  assert.equal(missingCapability.matches[0]?.symbol, undefined)
  assert.equal(missingCapability.symbolWarnings?.length, 1)
  assert.match(missingCapability.symbolWarnings?.[0] ?? "", /documentSymbolProvider is missing/)

  const manyFiles: unknown[] = []
  for (let index = 0; index < 31; index++) {
    const file = `many-${index}.rs`
    const content = "x\n"
    await writeFile(join(workspace, file), content)
    manyFiles.push(match(file, "x", 0))
  }
  const fileCapped = await search(manyFiles, true)
  assert(fileCapped.matches.slice(0, 30).every((entry) => entry.symbol !== undefined))
  assert.equal(fileCapped.matches[30]?.symbol, undefined)
  assert.equal(fileCapped.symbolWarnings?.length, 1)
  assert.match(fileCapped.symbolWarnings?.[0] ?? "", /file cap reached/)

  await writeFile(join(workspace, "one-unserved.zzz"), "x\n")
  const oneUnserved = await search([match("one-unserved.zzz", "x", 0)], true)
  assert.equal(oneUnserved.matches[0]?.symbol, undefined)
  assert.match(oneUnserved.symbolWarnings?.[0] ?? "", /No language server recipe|not installed/i)

  const unserved: unknown[] = []
  for (let index = 0; index < 25; index++) {
    const file = `unserved-${index}.zzz`
    const content = "x\n"
    await writeFile(join(workspace, file), content)
    unserved.push(match(file, "x", 0))
  }
  const warningCapped = await search(unserved, true)
  assert(warningCapped.matches.every((entry) => entry.symbol === undefined))
  assert.equal(warningCapped.symbolWarnings?.length, 20)

  await writeFile(join(workspace, "batch.zzz"), "lost\n")
  assert.match(
    await fails(client, "resolve_symbols", {
      entries: [
        { file: "nested.rs", line: 3, character: 5 },
        { file: "nested.rs", line: 99, character: 1 },
      ],
    }),
    /index 1/,
  )
  assert.equal(await Bun.file(navigationCallsFile).exists(), false)

  interface BatchData {
    definition: { locations: unknown[]; totalLocations: number; truncated: boolean }
    references: { locations: unknown[]; totalLocations: number; truncated: boolean }
  }
  const entries = [
    { file: "batch.zzz", line: 1, character: 1 },
    { file: "nested.rs", line: 3, character: 5 },
  ]
  const rows = await call<Array<ProviderEnvelope<BatchData> & { entry: unknown }>>(
    client,
    "resolve_symbols",
    { entries },
  )
  assert.equal(rows.length, 2)
  assert.equal(rows[0]?.status, "not-applicable")
  assert.equal(rows[0]?.provider, "lsp")
  assert.equal(rows[0]?.data, undefined)
  assert.equal(rows[1]?.status, "ok")
  assert.equal(rows[1]?.provider, "rust")
  assert.deepEqual(Object.keys(rows[1]?.data ?? {}).sort(), ["definition", "references"])
  assert.equal(rows[1]?.data?.definition.totalLocations, 12)
  assert.equal(rows[1]?.data?.definition.locations.length, 10)
  assert.equal(rows[1]?.data?.definition.truncated, true)
  assert.equal(rows[1]?.data?.references.totalLocations, 120)
  assert.equal(rows[1]?.data?.references.locations.length, 100)
  assert.equal(rows[1]?.data?.references.truncated, true)
  assert.deepEqual(
    rows.map((row) => row.entry),
    entries,
  )
  assert.deepEqual((await readFile(navigationCallsFile, "utf8")).trim().split("\n"), [
    "definition",
    "references",
  ])

  await writeFile(join(workspace, "empty.md"), "# Empty\n")
  const emptyRows = await call<
    Array<
      ProviderEnvelope<BatchData> & { entry: { file: string; line: number; character: number } }
    >
  >(client, "resolve_symbols", {
    entries: [{ file: "empty.md", line: 1, character: 1 }],
  })
  assert.deepEqual(emptyRows[0]?.data?.definition, {
    locations: [],
    totalLocations: 0,
    truncated: false,
  })
  assert.deepEqual(emptyRows[0]?.data?.references, {
    locations: [],
    totalLocations: 0,
    truncated: false,
  })
  await client.close()
}

async function groupedReferencesCheck() {
  const client = await connect()
  const symbolCalls = join(workspace, "symbol-calls")
  await rm(symbolCalls, { force: true })
  const oneLine = "x\n"
  for (const file of [
    "grouped.rs",
    "group-a.rs",
    "group-b.rs",
    "many-refs.rs",
    "failed-refs.rs",
    "failed-symbol.rs",
    "overflow-refs.rs",
    "no-provider-refs.rs",
    "group-cap.rs",
    "char-cap.rs",
    "char-a.rs",
    "char-b.rs",
    "read-failed-refs.rs",
    "read-failed-ref.zzz",
    ...Array.from({ length: 31 }, (_, index) => `ref-${index}.rs`),
    ...Array.from({ length: 21 }, (_, index) => `cap-${index}.rs`),
  ])
    await writeFile(join(workspace, file), oneLine)
  await writeFile(join(workspace, "no-provider-ref.sh"), oneLine)

  interface GroupedData {
    references: {
      locations: Array<{ location: string; preview?: string }>
      totalLocations: number
      truncated: boolean
      groups?: Array<{
        caller: { address: string; name: string; kind: string; file: string } | null
        sites: string[]
      }>
      groupsTotal?: number
      groupsTruncated?: boolean
    }
  }
  const row = async (file: string) => {
    const rows = await call<Array<ProviderEnvelope<GroupedData>>>(client, "resolve_symbols", {
      entries: [{ file, line: 1, character: 1 }],
    })
    assert.equal(rows[0]?.status, "ok", rows[0]?.note)
    return rows[0]?.data?.references
  }

  const batchEntry = { file: "grouped.rs", line: 1, character: 1 }
  const groupedRows = await call<Array<ProviderEnvelope<GroupedData>>>(client, "resolve_symbols", {
    entries: [batchEntry, batchEntry],
  })
  const grouped = groupedRows[0]?.data?.references
  assert.deepEqual(
    grouped?.locations.map(({ location }) => location),
    ["group-a.rs:1:1", "group-b.rs:1:1", "group-a.rs:1:1", "untitled:external:1:1"],
  )
  assert.deepEqual(
    grouped?.groups?.map((group) => ({ name: group.caller?.name ?? null, sites: group.sites })),
    [
      { name: "caller0", sites: ["group-a.rs:1:1", "group-a.rs:1:1"] },
      { name: "caller1", sites: ["group-b.rs:1:1"] },
      { name: null, sites: ["untitled:external:1:1"] },
    ],
  )
  assert.equal(grouped?.groupsTotal, 3)
  assert.equal(grouped?.groupsTruncated, false)
  assert.deepEqual(groupedRows[1]?.data?.references?.groups, grouped?.groups)
  const symbolCallLines = (await readFile(symbolCalls, "utf8")).trim().split("\n").filter(Boolean)
  assert.deepEqual(symbolCallLines.sort(), ["symbols:group-a.rs", "symbols:group-b.rs"])
  await rm(symbolCalls, { force: true })
  const failedEntry = { file: "failed-refs.rs", line: 1, character: 1 }
  const failedRows = await call<Array<ProviderEnvelope<GroupedData>>>(client, "resolve_symbols", {
    entries: [failedEntry, failedEntry],
  })
  assert(
    failedRows.every(
      (entry) => entry.status === "ok" && !("groups" in (entry.data?.references ?? {})),
    ),
  )
  assert.equal((await readFile(symbolCalls, "utf8")).trim(), "symbols:failed-symbol.rs")

  const capRows = await call<Array<ProviderEnvelope<GroupedData>>>(client, "resolve_symbols", {
    entries: [
      { file: "many-refs.rs", line: 1, character: 1 },
      { file: "grouped.rs", line: 1, character: 1 },
    ],
  })
  assert.equal(capRows[0]?.status, "ok")
  assert.deepEqual(
    capRows[0]?.data?.references.locations.map(({ location }) => location),
    Array.from({ length: 31 }, (_, index) => `ref-${index}.rs:1:1`),
  )
  assert.equal("groups" in (capRows[0]?.data?.references ?? {}), false)
  assert.equal("groupsTotal" in (capRows[0]?.data?.references ?? {}), false)
  assert.equal("groupsTruncated" in (capRows[0]?.data?.references ?? {}), false)
  assert.equal(capRows[1]?.status, "ok")
  assert(capRows[1]?.data?.references.groups)

  for (const file of [
    "overflow-refs.rs",
    "no-provider-refs.rs",
    "failed-refs.rs",
    "read-failed-refs.rs",
  ]) {
    const references = await row(file)
    assert(references.locations.length > 0)
    assert.equal("groups" in references, false, `${file} must omit grouped fields`)
    assert.equal("groupsTotal" in references, false)
    assert.equal("groupsTruncated" in references, false)
  }
  const groupCap = await row("group-cap.rs")
  assert.equal(groupCap?.groups?.length, caps.referenceGroups)
  assert.equal(groupCap?.groupsTotal, 21)
  assert.equal(groupCap?.groupsTruncated, true)
  assert.equal(groupCap?.locations.length, 21)
  const charCap = await row("char-cap.rs")
  assert.equal(charCap?.groups?.length, 1)
  assert.equal(charCap?.groupsTotal, 2)
  assert.equal(charCap?.groupsTruncated, true)
  assert.equal(JSON.stringify(charCap?.groups ?? []).length <= caps.referenceGroupsChars, true)
  await client.close()
}

async function definitionBodiesCheck() {
  const client = await connect()
  const symbolCalls = join(workspace, "symbol-calls")
  await rm(symbolCalls, { force: true })
  const body = "// lead\nfunction target() {\n  const changed = 2\n  return changed\n}\n"
  await writeFile(join(workspace, "body-target.rs"), body)
  await writeFile(join(workspace, "body-call.rs"), "call\n")
  await writeFile(join(workspace, "field-body-target.rs"), "class Outer {\n  field = 1\n}\n")
  await writeFile(join(workspace, "field-body.rs"), "call\n")
  await writeFile(
    join(workspace, "variable-body-target.rs"),
    "function outer() {\n  const local = 1\n}\n",
  )
  await writeFile(join(workspace, "variable-body.rs"), "call\n")
  await writeFile(join(workspace, "same-line-body-target.rs"), "call();  target() {}\n")
  await writeFile(join(workspace, "same-line-body.rs"), "call\n")
  await writeFile(join(workspace, "indented-body-target.rs"), "  function target() {}\n")
  await writeFile(join(workspace, "indented-body.rs"), "call\n")
  await writeFile(join(workspace, "missing-body.rs"), "call\n")
  await writeFile(join(workspace, "outside-body.rs"), "call\n")
  await writeFile(join(workspace, "recipe-body.rs"), "call\n")
  await writeFile(join(workspace, "body-target.zzz"), "x\n")
  await writeFile(join(workspace, "failed-body.rs"), "call\n")
  await writeFile(join(workspace, "failed-symbol.rs"), "x\n")
  await writeFile(join(workspace, "overflow-body.rs"), "call\n")
  await writeFile(join(workspace, "overflow.rs"), "x\n")
  await writeFile(join(workspace, "none-body.rs"), "call\n")
  await writeFile(join(workspace, "no-enclosing.rs"), "x\n")
  await writeFile(join(workspace, "malformed-body.rs"), "call\n")
  await writeFile(join(workspace, "malformed-body-target.rs"), "x\n")
  await writeFile(join(workspace, "payload-body.rs"), "call\n")
  await writeFile(join(workspace, "payload-target.rs"), "x".repeat(9000))
  await writeFile(join(workspace, "cap.sh"), "echo cap\n")

  const position = { file: "body-call.rs", line: 1, character: 1 }
  const omittedResponse = await client.callTool({ name: "definition", arguments: position })
  const offResponse = await client.callTool({
    name: "definition",
    arguments: { ...position, include_body: false },
  })
  const responseText = (response: Awaited<ReturnType<Client["callTool"]>>) =>
    (response.content as { text: string }[])[0]?.text
  assert.equal(responseText(offResponse), responseText(omittedResponse))
  type DefinitionRows = Array<ProviderEnvelope<Record<string, unknown>>>
  const omitted = decode<DefinitionRows>(omittedResponse)[0]?.data
  const off = decode<DefinitionRows>(offResponse)[0]?.data
  assert(off && omitted)
  assert.deepEqual(off, omitted)
  assert.equal("bodies" in off, false)
  assert.equal(await Bun.file(symbolCalls).exists(), false)

  interface Body {
    skipped?: string
    anchor?: string
    startLine?: number
    endLine?: number
    body?: string
    truncated?: boolean
  }
  const on = await call<{ locations: Array<{ location: string }>; bodies: Body[] }>(
    client,
    "definition",
    { ...position, include_body: true },
  )
  assert.equal(on.bodies.length, on.locations.length)
  assert.deepEqual(on.locations, [{ location: "body-target.rs:2:10" }])
  const onLocation = on.locations[0]
  assert(onLocation)
  assert.equal("preview" in onLocation, false)
  assert.deepEqual(on.bodies[0], {
    anchor: "body-target.rs:2:10::target",
    startLine: 2,
    endLine: 5,
    body: "function target() {\n  const changed = 2\n  return changed\n}\n",
    truncated: false,
  })
  assert.equal((await readFile(symbolCalls, "utf8")).trim().split("\n").length, 1)

  const fieldBody = await call<{ bodies: Body[] }>(client, "definition", {
    file: "field-body.rs",
    line: 1,
    character: 1,
    include_body: true,
  })
  assert.equal(
    fieldBody.bodies[0]?.anchor,
    "field-body-target.rs:1:7::Outer",
    JSON.stringify(fieldBody),
  )
  assert.equal(fieldBody.bodies[0]?.body, "class Outer {\n  field = 1\n}\n")
  const variableBody = await call<{ bodies: Body[] }>(client, "definition", {
    file: "variable-body.rs",
    line: 1,
    character: 1,
    include_body: true,
  })
  assert.equal(variableBody.bodies[0]?.anchor, "variable-body-target.rs:1:10::outer")
  assert.equal(variableBody.bodies[0]?.body, "function outer() {\n  const local = 1\n}\n")
  const sameLineBody = await call<{ bodies: Body[] }>(client, "definition", {
    file: "same-line-body.rs",
    line: 1,
    character: 1,
    include_body: true,
  })
  assert.equal(sameLineBody.bodies[0]?.startLine, 1)
  assert.equal(sameLineBody.bodies[0]?.body, "  target() {}")
  const indentedBody = await call<{ bodies: Body[] }>(client, "definition", {
    file: "indented-body.rs",
    line: 1,
    character: 1,
    include_body: true,
  })
  assert.equal(indentedBody.bodies[0]?.startLine, 1)
  assert.equal(indentedBody.bodies[0]?.body, "  function target() {}\n")

  const skipped = async (file: string) => {
    const value = await call<{ bodies: Body[] }>(client, "definition", {
      file,
      line: 1,
      character: 1,
      include_body: true,
    })
    const entry = value.bodies[0]
    assert(entry)
    assert.equal("location" in entry, false)
    return entry
  }
  for (const [file, reason] of [
    ["missing-body.rs", "outside-workspace"],
    ["outside-body.rs", "outside-workspace"],
    ["recipe-body.rs", "lookup-failed"],
    ["failed-body.rs", "lookup-failed"],
    ["overflow-body.rs", "lookup-failed"],
    ["none-body.rs", "no-enclosing-symbol"],
    ["malformed-body.rs", "malformed-range"],
    ["cap.sh", "no-provider"],
  ] as const)
    assert.deepEqual(await skipped(file), { skipped: reason })

  await rm(symbolCalls, { force: true })
  const capped = await call<{ bodies: Body[] }>(client, "definition", {
    file: "payload-body.rs",
    line: 1,
    character: 1,
    include_body: true,
  })
  assert.equal(capped.bodies.length, 3)
  assert.equal(capped.bodies[0]?.body?.length, caps.symbolBodyChars)
  assert.equal(capped.bodies[0]?.truncated, true)
  assert.equal(capped.bodies[1]?.body?.length, caps.symbolBodyChars)
  assert.equal(capped.bodies[1]?.truncated, true)
  assert.deepEqual(capped.bodies[2], { skipped: "payload-cap" })
  const cappedSkip = capped.bodies[2]
  assert(cappedSkip)
  assert.equal("location" in cappedSkip, false)
  assert.equal((await readFile(symbolCalls, "utf8")).trim().split("\n").length, 1)

  await writeFile(join(workspace, "empty-body.md"), "# Empty\n")
  const empty = await call<{ locations: unknown[]; bodies: unknown[]; note: string }>(
    client,
    "definition",
    { file: "empty-body.md", line: 1, character: 1, include_body: true },
  )
  assert.deepEqual(empty.locations, [])
  assert.deepEqual(empty.bodies, [])
  assert.match(empty.note, /No definition found/)
  await client.close()
}

async function dirtyTreeCheck() {
  const initial = "function target() {\n  return 1\n}\nfunction caller() {\n  return target()\n}\n"
  const changed =
    "// dirty edit\nfunction target() {\n  const changed = 2\n  return changed\n}\nfunction caller() {\n  return target()\n}\n"
  const dirty = join(workspace, "dirty.rs")
  const syncLog = join(workspace, "sync-log")
  const symbolCalls = join(workspace, "dirty-symbol-calls")
  await rm(syncLog, { force: true })
  await rm(symbolCalls, { force: true })
  await writeFile(dirty, initial)
  const client = await connect({ PATH: [astBin, dirtyBin].join(delimiter) })
  const astResult = async (content: string, symbolIds?: boolean) => {
    const start = Buffer.byteLength(content.slice(0, content.lastIndexOf("target()")))
    await writeFile(
      join(workspace, "ast-results.json"),
      JSON.stringify([
        {
          text: "target()",
          file: dirty,
          language: "Rust",
          range: {
            byteOffset: { start, end: start + 8 },
            start: { line: 1, column: 0 },
            end: { line: 1, column: 8 },
          },
        },
      ]),
    )
    return call<{
      matches: Array<{
        file: string
        symbol?: { address: string; line: number; character: number }
      }>
      symbolWarnings?: string[]
    }>(client, "ast_grep_search", {
      language: "rust",
      paths: ["dirty.rs"],
      kind: "call_expression",
      ...(symbolIds === undefined ? {} : { symbol_ids: symbolIds }),
    })
  }

  const definition = await call<{ locations: Array<{ location: string }> }>(client, "definition", {
    file: "dirty.rs",
    line: 5,
    character: 10,
  })
  assert.equal(definition.locations[0]?.location, "dirty.rs:1:10")
  const references = await call<{ locations: Array<{ location: string }> }>(client, "references", {
    file: "dirty.rs",
    line: 5,
    character: 10,
  })
  assert.deepEqual(
    references.locations.map(({ location }) => location),
    ["dirty.rs:1:10", "dirty.rs:5:10"],
  )
  const resolved = await call<
    Array<
      ProviderEnvelope<{
        references: {
          locations: Array<{ location: string }>
          groups: Array<{
            caller: { address: string; name: string } | null
            sites: string[]
          }>
        }
      }>
    >
  >(client, "resolve_symbols", {
    entries: [{ file: "dirty.rs", line: 5, character: 10 }],
  })
  assert.deepEqual(
    resolved[0]?.data?.references.locations.map(({ location }) => location),
    ["dirty.rs:1:10", "dirty.rs:5:10"],
  )
  assert.deepEqual(
    resolved[0]?.data?.references.groups.map((group) => ({
      address: group.caller?.address,
      name: group.caller?.name,
      sites: group.sites,
    })),
    [
      { address: "dirty.rs:1:10::target", name: "target", sites: ["dirty.rs:1:10"] },
      { address: "dirty.rs:4:10::caller", name: "caller", sites: ["dirty.rs:5:10"] },
    ],
  )
  await rm(symbolCalls, { force: true })
  const enriched = await astResult(initial)
  assert.equal(enriched.matches[0]?.file, "dirty.rs")
  assert.equal(enriched.matches[0]?.symbol?.address, "dirty.rs:4:10::caller")
  assert.deepEqual(enriched.symbolWarnings, [])
  const plain = await astResult(initial, false)
  assert.equal("symbolWarnings" in plain, false)
  assert.equal((await readFile(symbolCalls, "utf8")).trim().split("\n").length, 1)
  assert.equal((await readFile(syncLog, "utf8")).trim(), "open:1")

  await writeFile(dirty, changed)
  const movedDefinition = await call<{ locations: Array<{ location: string }> }>(
    client,
    "definition",
    { file: "dirty.rs", line: 7, character: 10 },
  )
  assert.equal(movedDefinition.locations[0]?.location, "dirty.rs:2:10")
  const movedReferences = await call<{ locations: Array<{ location: string }> }>(
    client,
    "references",
    { file: "dirty.rs", line: 7, character: 10 },
  )
  assert.deepEqual(
    movedReferences.locations.map(({ location }) => location),
    ["dirty.rs:2:10", "dirty.rs:7:10"],
  )
  const movedResolved = await call<
    Array<
      ProviderEnvelope<{
        references: {
          locations: Array<{ location: string }>
          groups: Array<{ caller: { address: string }; sites: string[] }>
        }
      }>
    >
  >(client, "resolve_symbols", {
    entries: [{ file: "dirty.rs", line: 7, character: 10 }],
  })
  assert.deepEqual(
    movedResolved[0]?.data?.references.groups.map((group) => [group.caller.address, group.sites]),
    [
      ["dirty.rs:2:10::target", ["dirty.rs:2:10"]],
      ["dirty.rs:6:10::caller", ["dirty.rs:7:10"]],
    ],
  )
  const movedAst = await astResult(changed)
  assert.equal(movedAst.matches[0]?.symbol?.address, "dirty.rs:6:10::caller")
  assert.equal(movedAst.matches[0]?.symbol?.line, 6)
  assert.equal(movedAst.matches[0]?.symbol?.character, 10)
  assert.deepEqual(movedAst.symbolWarnings, [])
  const withBody = await call<{
    bodies: Array<{ body?: string; startLine?: number; endLine?: number }>
  }>(client, "definition", {
    file: "dirty.rs",
    line: 7,
    character: 10,
    include_body: true,
  })
  assert.deepEqual(withBody.bodies[0], {
    anchor: "dirty.rs:2:10::target",
    startLine: 2,
    endLine: 5,
    body: "function target() {\n  const changed = 2\n  return changed\n}\n",
    truncated: false,
  })
  assert.deepEqual((await readFile(syncLog, "utf8")).trim().split("\n"), ["open:1", "change:2"])
  assert.equal(await readFile(dirty, "utf8"), changed)
  await client.close()
}

async function retryCheck() {
  const requestCalls = join(workspace, "request-calls")
  const direct = new LspClient({
    executable: process.execPath,
    args: [fixture],
    cwd: workspace,
    initializationOptions: { requestCallsFile: requestCalls },
    requestTimeoutMs: 250,
    onEvent: () => {},
    onExit: () => {},
  })
  await direct.initialize()
  const paramsFor = (file: string) => ({
    textDocument: { uri: pathToFileURL(join(workspace, file)).href },
    position: { line: 0, character: 0 },
  })
  const attemptsFor = async (needle: string) => {
    const lines = (await readFile(requestCalls, "utf8").catch(() => ""))
      .trim()
      .split("\n")
      .filter(Boolean)
    return lines.filter((line) => line === needle).length
  }

  await writeFile(join(workspace, "retry-success.rs"), "fn success() {}\n")
  await writeFile(join(workspace, "retry-third.rs"), "fn third() {}\n")
  await writeFile(join(workspace, "retry-noncold.rs"), "fn denied() {}\n")
  await writeFile(join(workspace, "retry-exhaust.rs"), "fn exhausted() {}\n")
  await writeFile(join(workspace, "retry-timeout.rs"), "fn timeout() {}\n")
  await writeFile(join(workspace, "retry-rename.rs"), "fn renamed() {}\n")
  await writeFile(requestCalls, "")
  const successful = await direct.call("textDocument/hover", paramsFor("retry-success.rs"))
  assert(successful)
  assert.equal(await attemptsFor("textDocument/hover:retry-success.rs"), 2)

  const third = await direct.call("textDocument/hover", paramsFor("retry-third.rs"))
  assert(third)
  assert.equal(await attemptsFor("textDocument/hover:retry-third.rs"), 3)

  await assert.rejects(
    direct.call("textDocument/hover", paramsFor("retry-noncold.rs")),
    (cause: Error) => {
      assert.match(cause.message, /permission denied/)
      assert.equal(
        cause.message.match(/retry after language-server indexing completes/g)?.length,
        1,
      )
      return true
    },
  )
  assert.equal(await attemptsFor("textDocument/hover:retry-noncold.rs"), 2)

  await assert.rejects(
    direct.call("textDocument/hover", paramsFor("retry-exhaust.rs")),
    (cause: Error) => {
      assert.match(cause.message, /still resolving/)
      assert.equal(
        cause.message.match(/retry after language-server indexing completes/g)?.length,
        1,
      )
      return true
    },
  )
  assert.equal(await attemptsFor("textDocument/hover:retry-exhaust.rs"), 3)

  const retryTimeoutHintCheck = async () => {
    const retryTimeoutStart = Date.now()
    await assert.rejects(
      direct.call("textDocument/hover", paramsFor("retry-timeout.rs")),
      (cause: Error) => {
        assert.match(cause.message, /timed out after 250ms/)
        assert.equal(
          cause.message.match(/retry after language-server indexing completes/g)?.length,
          1,
        )
        return true
      },
    )
    const retryTimeoutMs = Date.now() - retryTimeoutStart
    assert.equal(await attemptsFor("textDocument/hover:retry-timeout.rs"), 2)
    assert(
      retryTimeoutMs >= 700,
      `expected 500ms retry delay plus attempt timeout, took ${retryTimeoutMs}ms`,
    )
    assert(retryTimeoutMs < 1200, `retry timeout took unexpectedly long: ${retryTimeoutMs}ms`)
  }
  await retryTimeoutHintCheck()

  await assert.rejects(
    direct.call("textDocument/rename", {
      textDocument: paramsFor("retry-rename.rs").textDocument,
      position: { line: 0, character: 0 },
      newName: "renamed",
    }),
    /indexing/,
  )
  assert.equal(await attemptsFor("textDocument/rename:retry-rename.rs"), 1)
  await direct.stop()

  const timed = new LspClient({
    executable: process.execPath,
    args: [fixture],
    cwd: workspace,
    initializationOptions: { requestCallsFile: requestCalls },
    requestTimeoutMs: 40,
    onEvent: () => {},
    onExit: () => {},
  })
  await timed.initialize()
  await writeFile(join(workspace, "timeout.rs"), "fn timeout() {}\n")
  const timedStart = Date.now()
  await assert.rejects(timed.call("textDocument/hover", paramsFor("timeout.rs")), /timed out/)
  assert(Date.now() - timedStart < 500, "timeout must not enter retry delay")
  assert.equal(await attemptsFor("textDocument/hover:timeout.rs"), 1)
  await timed.stop()

  const stopping = new LspClient({
    executable: process.execPath,
    args: [fixture],
    cwd: workspace,
    initializationOptions: { requestCallsFile: requestCalls },
    requestTimeoutMs: 250,
    onEvent: () => {},
    onExit: () => {},
  })
  await stopping.initialize()
  await writeFile(join(workspace, "stop-delay.rs"), "fn stop() {}\n")
  const pending = stopping.call("textDocument/hover", paramsFor("stop-delay.rs"))
  await Bun.sleep(75)
  const stop = stopping.stop()
  await assert.rejects(pending, /stopped before cold-start retry/)
  await stop
  assert.equal(await attemptsFor("textDocument/hover:stop-delay.rs"), 1)

  const stoppingSecond = new LspClient({
    executable: process.execPath,
    args: [fixture],
    cwd: workspace,
    initializationOptions: { requestCallsFile: requestCalls },
    requestTimeoutMs: 250,
    onEvent: () => {},
    onExit: () => {},
  })
  await stoppingSecond.initialize()
  await writeFile(join(workspace, "stop-second.rs"), "fn stop() {}\n")
  const secondPending = stoppingSecond.call("textDocument/hover", paramsFor("stop-second.rs"))
  await Bun.sleep(650)
  const secondStop = stoppingSecond.stop()
  await assert.rejects(secondPending, (cause: Error) => {
    assert.match(cause.message, /stopped before cold-start retry/)
    assert.equal(cause.message.match(/retry after language-server indexing completes/g)?.length, 1)
    return true
  })
  await secondStop
  assert.equal(await attemptsFor("textDocument/hover:stop-second.rs"), 2)

  const client = await connect()
  await writeFile(join(workspace, "raw-hover.rs"), "fn raw() {}\n")
  await writeFile(requestCalls, "")
  const raw = await fails(client, "request", {
    method: "textDocument/hover",
    file: "raw-hover.rs",
    params: paramsFor("raw-hover.rs"),
  })
  assert.equal((raw.match(/retry after language-server indexing completes/g) ?? []).length, 1)
  assert.equal(await attemptsFor("textDocument/hover:raw-hover.rs"), 1)
  await client.close()
  console.log(
    "PASS cold-start retry: three-attempt bounded backoff, one-time hints, raw-request hints, mutating/read opt-out exclusions, stop abort and timeout non-retry",
  )
}

async function digestCheck() {
  const client = await connect()
  await writeFile(join(workspace, "digest.rs"), "first line\nsecond line\n")
  assert.match(
    await fails(client, "workspace_symbols", { query: "cold" }),
    /No session is warm and no single server can be inferred \(\d+ installed(?:: [^;]+)?; pass file or server\)/,
  )
  const definition = await call<{
    locations: { location: string; preview?: string }[]
    totalLocations: number
    truncated: boolean
  }>(client, "definition", { file: "digest.rs", line: 1, character: 1 })
  assert.equal(definition.totalLocations, 12)
  assert.equal(definition.locations.length, 10)
  assert.equal(definition.truncated, true)
  assert.equal(definition.locations[0]?.location, "digest.rs:2:3")
  assert.equal(definition.locations[0]?.preview, "second line")
  const references = await call<{
    locations: unknown[]
    totalLocations: number
    truncated: boolean
  }>(client, "references", { file: "digest.rs", line: 1, character: 1 })
  assert.equal(references.totalLocations, 120)
  assert.equal(references.locations.length, 100)
  assert.equal(references.truncated, true)
  const symbols = await call<{
    outline: string[]
    totalSymbols: number
    truncated: boolean
    depth: number
  }>(client, "symbols", { file: "digest.rs" })
  assert.deepEqual(symbols, {
    outline: ["1-1:7 class Widget", "2-2:3 method Widget/render"],
    totalSymbols: 2,
    truncated: false,
    depth: 1,
  })
  const legacySymbols = await call<{
    symbols: {
      kind: string
      name: string
      location: string
      children?: { kind: string; name: string; location: string }[]
    }[]
    totalSymbols: number
    truncated: boolean
  }>(client, "symbols", { file: "digest.rs", depth: 0, includeLocals: true })
  assert.equal(legacySymbols.totalSymbols, 2)
  assert.equal(legacySymbols.truncated, false)
  assert.equal(legacySymbols.symbols[0]?.kind, "Class")
  assert.equal(legacySymbols.symbols[0]?.name, "Widget")
  assert.equal(legacySymbols.symbols[0]?.location, "digest.rs:1:7")
  assert.equal(legacySymbols.symbols[0]?.children?.[0]?.kind, "Method")
  assert.equal(legacySymbols.symbols[0]?.children?.[0]?.location, "digest.rs:2:3")

  await writeFile(
    join(workspace, "compact.rs"),
    `${Array.from({ length: 21 }, () => "x").join("\n")}\n`,
  )
  const compactDepthZero = await call<{
    outline: string[]
    totalSymbols: number
    truncated: boolean
    depth: number
  }>(client, "symbols", { file: "compact.rs", depth: 0 })
  assert.deepEqual(compactDepthZero, {
    outline: ["1-21:7 class Compact"],
    totalSymbols: 1,
    truncated: false,
    depth: 0,
  })
  const compactDepthOne = await call<typeof compactDepthZero>(client, "symbols", {
    file: "compact.rs",
  })
  assert.equal(compactDepthOne.totalSymbols, 5)
  assert.deepEqual(compactDepthOne.outline, [
    "1-21:7 class Compact",
    "2-2:3 property Compact/state",
    "4-13:3 method Compact/run",
    "14-14:3 field Compact/field",
    "17-17:3 function Compact/operator()",
  ])
  assert.equal(
    compactDepthOne.outline.some((line) => /callback|anonymous|local/.test(line)),
    false,
  )
  const compactDepthTwo = await call<typeof compactDepthZero>(client, "symbols", {
    file: "compact.rs",
    depth: 2,
  })
  assert.equal(compactDepthTwo.totalSymbols, 6)
  assert(compactDepthTwo.outline.includes("8-10:14 function Compact/run/helper"))
  assert.equal(
    compactDepthTwo.outline.some((line) => line.includes("schema")),
    false,
  )
  const compactLegacy = await call<{
    symbols: Array<{ name: string; children?: Array<{ name: string }> }>
    totalSymbols: number
    truncated: boolean
  }>(client, "symbols", { file: "compact.rs", depth: 0, includeLocals: true })
  assert.equal(compactLegacy.totalSymbols, 11)
  assert.equal(
    compactLegacy.symbols[0]?.children?.some(({ name }) => name.includes("callback")),
    true,
  )
  assert.equal(
    compactLegacy.symbols[0]?.children?.some(({ name }) => name === "localField"),
    true,
  )

  await writeFile(
    join(workspace, "many-outline.rs"),
    Array.from({ length: 81 }, (_, index) => `fn s${index}() {}`)
      .join("\n")
      .concat("\n"),
  )
  const many = await call<typeof compactDepthZero>(client, "symbols", {
    file: "many-outline.rs",
  })
  assert.equal(many.totalSymbols, 81)
  assert.equal(many.outline.length, 80)
  assert.equal(many.truncated, true)

  await writeFile(join(workspace, "long-outline.rs"), "x\n\nx\nx\n")
  const long = await call<typeof compactDepthZero>(client, "symbols", {
    file: "long-outline.rs",
  })
  assert.equal(long.outline.length, 1)
  assert.equal(long.truncated, true)
  assert(long.outline[0]?.includes("😀"))
  assert(
    long.outline.reduce((total, line) => total + Buffer.byteLength(line, "utf8"), 0) <=
      caps.outlineChars,
  )
  console.log("PASS compact symbols line and text caps")

  const viaWarm = await call<{
    symbols: { kind: string; location: string }[]
    totalSymbols: number
  }>(client, "workspace_symbols", { query: "sym" })
  assert.equal(viaWarm.symbols[0]?.kind, "Function")
  assert.equal(viaWarm.symbols[0]?.location, "ws.js:1:1")
  const forced = await call<{ symbols: unknown[]; totalSymbols: number; truncated: boolean }>(
    client,
    "workspace_symbols",
    { query: "sym", server: "rust" },
  )
  assert.equal(forced.totalSymbols, 60)
  assert.equal(forced.symbols.length, 50)
  assert.equal(forced.truncated, true)
  const scoped = await call<{
    symbols: { name: string; location: string }[]
    totalSymbols: number
    truncated: boolean
  }>(client, "workspace_symbols", { query: "mixed", server: "rust" })
  assert.equal(scoped.totalSymbols, 51)
  assert.equal(scoped.symbols.length, 50)
  assert.equal(scoped.truncated, true)
  assert(scoped.symbols.every((symbol) => symbol.name.startsWith("inside")))
  const external = await call<{
    symbols: { name: string; location: string }[]
    totalSymbols: number
    truncated: boolean
  }>(client, "workspace_symbols", {
    query: "mixed",
    server: "rust",
    include_external: true,
  })
  assert.equal(external.totalSymbols, 54)
  assert.equal(external.symbols.length, 50)
  assert.equal(external.truncated, true)
  assert(external.symbols.every((symbol) => symbol.name.startsWith("inside")))
  const ranked = await call<{ symbols: { name: string }[] }>(client, "workspace_symbols", {
    query: "Needle",
    server: "rust",
  })
  assert.deepEqual(
    ranked.symbols.map(({ name }) => name),
    ["Needle", "NeedleTail", "xneedle", "n-e-e-d-l-e", "nEdLe", "<unnamed>"],
  )
  const ordered = await call<{
    symbols: { name: string; location: string }[]
    totalSymbols: number
    truncated: boolean
  }>(client, "workspace_symbols", {
    query: "ordered",
    server: "rust",
    include_external: true,
  })
  assert.equal(ordered.totalSymbols, 5)
  assert.equal(ordered.truncated, true)
  assert.deepEqual(
    ordered.symbols.map(({ name, location }) => ({ name, location })),
    [
      { name: "insideExact", location: "ws.js:1:1" },
      { name: "homeExternal", location: "~/cache/home.rs:1:1" },
      { name: "outsideExternal", location: "outside.rs:1:1" },
      { name: "malformed", location: "untitled:ordered:1:1" },
    ],
  )
  assert.equal(definition.locations[0]?.location, "digest.rs:2:3")
  assert.equal((references.locations[0] as { location: string }).location, "digest.rs:2:3")
  await writeFile(join(workspace, "notes.md"), "# Notes\n")
  const emptyDefinition = await call<{ locations: unknown[]; note?: string }>(
    client,
    "definition",
    {
      file: "notes.md",
      line: 1,
      character: 1,
    },
  )
  assert.equal(emptyDefinition.locations.length, 0)
  assert.match(emptyDefinition.note ?? "", /No definition found/)
  const emptyReferences = await call<{ locations: unknown[]; note?: string }>(
    client,
    "references",
    {
      file: "notes.md",
      line: 1,
      character: 1,
    },
  )
  assert.equal(emptyReferences.locations.length, 0)
  assert.match(emptyReferences.note ?? "", /No references found/)
  await client.close()
}

async function leanGoalCheck() {
  const project = join(workspace, "leanproj")
  await mkdir(join(project, "Nested"), { recursive: true })
  await writeFile(join(project, "lakefile.toml"), 'name = "fixture"\n')
  await writeFile(join(project, "Nested", "Deep.lean"), "theorem deep : True := by\n  trivial\n")
  await writeFile(join(project, "GoalNone.lean"), "theorem none : True := by trivial\n")
  await writeFile(join(project, "GoalEmpty.lean"), "theorem empty : True := by trivial\n")
  await writeFile(join(project, "GoalError.lean"), "theorem bad : True := by trivial\n")
  await writeFile(join(project, "Unavailable.lean"), "theorem lost : True := by trivial\n")
  await writeFile(join(workspace, "goal.py"), "value = 1\n")
  const client = await connect()
  const goal = await call<{ rendered: string; goals: string[]; termGoal?: unknown }>(
    client,
    "lean_goal",
    { file: "leanproj/Nested/Deep.lean", line: 2, character: 1 },
  )
  assert.equal(goal.rendered, "case ⊢ True :\n  trivial")
  assert.deepEqual(goal.goals, ["case ⊢ True", "trivial"])
  assert.equal("termGoal" in goal, false)
  assert.equal(await realpath(await readText("lake.cwd")), await realpath(project))
  const withTerm = await call<{ termGoal: unknown }>(client, "lean_goal", {
    file: "leanproj/Nested/Deep.lean",
    line: 2,
    character: 1,
    term_goal: true,
  })
  assert.deepEqual(withTerm.termGoal, {
    rendered: "term: True",
    range: { start: { line: 0, character: 0 }, end: { line: 0, character: 4 } },
  })
  const none = await call<{ rendered: null; goals: string[]; note?: string }>(client, "lean_goal", {
    file: "leanproj/GoalNone.lean",
    line: 1,
    character: 1,
  })
  assert.equal(none.rendered, null)
  assert.deepEqual(none.goals, [])
  assert.match(none.note ?? "", /No goal at this position/)
  const empty = await call<{ rendered: string; goals: string[]; note?: string }>(
    client,
    "lean_goal",
    { file: "leanproj/GoalEmpty.lean", line: 1, character: 1 },
  )
  assert.equal(empty.rendered, "")
  assert.deepEqual(empty.goals, [])
  assert.match(empty.note ?? "", /No goal at this position/)
  assert.match(
    await providerFailure(
      client,
      "lean_goal",
      { file: "leanproj/GoalError.lean", line: 1, character: 1 },
      "error",
    ),
    /lean goal server failure/,
  )
  assert.match(
    await fails(client, "lean_goal", { file: "leanproj/Nested/Deep.lean", line: 9, character: 1 }),
    /out of bounds/,
  )
  assert.match(
    await fails(client, "lean_goal", { file: "goal.py", line: 1, character: 1 }),
    /requires a \.lean file/,
  )
  await client.close()
  const isolated = await connect({ PATH: noLeanBin })
  assert.match(
    await providerFailure(
      isolated,
      "hover",
      { file: "leanproj/Unavailable.lean", line: 1, character: 1 },
      "unavailable",
    ),
    /No installed language server/,
  )
  assert.match(
    await providerFailure(
      isolated,
      "lean_goal",
      { file: "leanproj/Unavailable.lean", line: 1, character: 1 },
      "unavailable",
    ),
    /No installed language server/,
  )
  await isolated.close()
}

async function diagnosticsCheck() {
  const client = await connect()
  interface Diagnostics {
    diagnostics: { location: string; severity: string; message: string; source?: string }[]
    totalDiagnostics: number
    source: string
    note?: string
    receivedAt?: string
  }
  await writeFile(join(workspace, "diag.py"), "solo = 1\n")
  const pushed = await call<Diagnostics>(client, "diagnostics", { file: "diag.py" })
  assert.equal(pushed.source, "push")
  assert.equal(pushed.totalDiagnostics, 0)
  assert(!Number.isNaN(Date.parse(pushed.receivedAt ?? "")))
  const repeatedPush = await call<Diagnostics>(client, "diagnostics", { file: "diag.py" })
  assert.equal(repeatedPush.source, "cache")
  assert(!Number.isNaN(Date.parse(repeatedPush.receivedAt ?? "")))
  await writeFile(join(workspace, "diag.sh"), "echo hi\n")
  const delayed = await call<Diagnostics>(client, "diagnostics", { file: "diag.sh" })
  assert.equal(delayed.source, "push")
  assert(!Number.isNaN(Date.parse(delayed.receivedAt ?? "")))
  assert.equal(delayed.totalDiagnostics, 1)
  assert.equal(delayed.diagnostics[0]?.location, "diag.sh:1:2")
  assert.equal(delayed.diagnostics[0]?.severity, "Warning")
  assert.equal(delayed.diagnostics[0]?.message, "delayed warning")
  assert.equal(delayed.diagnostics[0]?.source, "fake")
  await writeFile(join(workspace, "diag.go"), "package main\n")
  const initialPush = await call<Diagnostics>(client, "diagnostics", { file: "diag.go" })
  assert.equal(initialPush.source, "push")
  assert(!Number.isNaN(Date.parse(initialPush.receivedAt ?? "")))
  const cachedStart = Date.now()
  const cached = await call<Diagnostics>(client, "diagnostics", { file: "diag.go" })
  const cachedMs = Date.now() - cachedStart
  assert.equal(cached.source, "cache")
  assert(!Number.isNaN(Date.parse(cached.receivedAt ?? "")))
  assert(cachedMs < 800, `expected no wait when nothing was synced, took ${cachedMs}ms`)
  await writeFile(join(workspace, "diag.go"), "package main\n\nfunc changed() {}\n")
  const staleStart = Date.now()
  const stale = await call<Diagnostics>(client, "diagnostics", { file: "diag.go" })
  const staleMs = Date.now() - staleStart
  assert.equal(stale.source, "cache")
  assert.equal(stale.totalDiagnostics, 0)
  assert.match(stale.note ?? "", /no fresh diagnostics/)
  assert(!Number.isNaN(Date.parse(stale.receivedAt ?? "")))
  assert(staleMs >= 900, `expected a bounded stale wait, took ${staleMs}ms`)
  await writeFile(join(workspace, "diag.rs"), "fn main() {}\n")
  const pulled = await call<Diagnostics>(client, "diagnostics", { file: "diag.rs" })
  assert.equal(pulled.source, "pull")
  assert(!Number.isNaN(Date.parse(pulled.receivedAt ?? "")))
  assert.equal(pulled.totalDiagnostics, 1)
  assert.equal(pulled.diagnostics[0]?.location, "diag.rs:1:1")
  assert.equal(pulled.diagnostics[0]?.severity, "Error")
  assert.equal(pulled.diagnostics[0]?.message, "pull problem")
  assert.equal(pulled.diagnostics[0]?.source, "fake")
  await client.close()
}

async function capabilityCheck() {
  const client = await connect()
  await writeFile(join(workspace, "cap.sh"), "echo cap\n")
  assert.match(
    await providerFailure(client, "references", { file: "cap.sh", line: 1, character: 1 }, "error"),
    /does not support textDocument\/references/,
  )
  await client.close()
}

async function renameCheck() {
  const client = await connect()
  await writeFile(join(workspace, "ren.py"), "old = 1\n")
  await writeFile(join(workspace, "other.py"), "old = 2\n")
  // Sync other.py, then change it on disk behind the session: the rename must refuse all writes.
  await call(client, "hover", { file: "other.py", line: 1, character: 1 })
  await writeFile(join(workspace, "other.py"), "alt = 2\n")
  assert.match(
    await fails(client, "rename", { file: "ren.py", line: 1, character: 1, new_name: "fresh" }),
    /changed on disk/,
  )
  assert.equal(await readText("other.py"), "alt = 2\n")
  assert.equal(await readText("ren.py"), "old = 1\n")
  await call(client, "hover", { file: "other.py", line: 1, character: 1 })
  const applied = await call<{
    applied: boolean
    files: { file: string; edits: number; changed: boolean }[]
    totalEdits: number
  }>(client, "rename", { file: "ren.py", line: 1, character: 1, new_name: "fresh" })
  assert.equal(Array.isArray(applied), false, "edits remain a single result")
  assert.equal(applied.applied, true)
  assert.equal(applied.totalEdits, 2)
  assert.deepEqual(
    applied.files.map((entry) => [entry.file, entry.edits, entry.changed]),
    [
      ["ren.py", 1, true],
      ["other.py", 1, true],
    ],
  )
  assert.equal(await readText("ren.py"), "fresh = 1\n")
  assert.equal(await readText("other.py"), "fresh = 2\n")
  await writeFile(join(workspace, "ren.md"), "# Title\n")
  const noop = await call<{ applied: boolean; note?: string }>(client, "rename", {
    file: "ren.md",
    line: 1,
    character: 1,
    new_name: "x",
  })
  assert.equal(noop.applied, false)
  assert.match(noop.note ?? "", /no rename edits/)
  await writeFile(join(workspace, "ren.vue"), "<template></template>\n")
  const moved = await call<{
    applied: boolean
    operations: { kind: string; file: string; from?: string; to?: string }[]
    totalEdits: number
  }>(client, "rename", { file: "ren.vue", line: 1, character: 1, new_name: "x" })
  assert.equal(moved.applied, true)
  assert.deepEqual(moved.operations, [
    { kind: "rename", file: "ren.moved.vue", from: "ren.vue", to: "ren.moved.vue" },
  ])
  assert.equal(await exists(join(workspace, "ren.vue")), false)
  assert.equal(await readText("ren.moved.vue"), "xmplate></template>\n")
  const movedHover = await call<{ hover: string }>(client, "hover", {
    file: "ren.moved.vue",
    line: 1,
    character: 1,
  })
  assert.equal(movedHover.hover, "pos:0:0")
  await client.close()
}

async function formatCheck() {
  const client = await connect()
  await writeFile(join(workspace, "fmt.py"), "bad code\n")
  const applied = await call<{
    applied: boolean
    files: { file: string; edits: number; changed: boolean }[]
    totalEdits: number
  }>(client, "format", { file: "fmt.py" })
  assert.equal(Array.isArray(applied), false, "edits remain a single result")
  assert.equal(applied.applied, true)
  assert.equal(applied.totalEdits, 1)
  assert.equal(applied.files[0]?.file, "fmt.py")
  assert.equal(await readText("fmt.py"), "good code\n")
  const echo = await call<{ calls: string[] }>(client, "request", {
    method: "textDocument/hover",
    file: "fmt.py",
    params: {
      textDocument: { uri: pathToFileURL(join(workspace, "fmt.py")).href },
      position: { line: 0, character: 0 },
    },
  })
  assert(echo.calls.includes("change"), "applying edits must notify the server with didChange")
  await writeFile(join(workspace, "notes2.md"), "# Notes\n")
  const noop = await call<{ applied: boolean; note?: string }>(client, "format", {
    file: "notes2.md",
  })
  assert.equal(noop.applied, false)
  assert.match(noop.note ?? "", /no formatting changes/)
  await client.close()
}

async function requestCheck() {
  const client = await connect()
  await writeFile(join(workspace, "req.py"), "value = 1\n")
  assert.match(
    await fails(client, "request", { method: "completionItem/resolve", params: { label: "a" } }),
    /warm yet/,
  )
  const cold = await call<{
    configuration: unknown[]
    edit: { applied: boolean }
    tag: string | null
  }>(client, "request", { server: "pyright", method: "textDocument/hover", params: {} })
  assert.deepEqual(cold.configuration, [null, null])
  assert.equal(cold.edit.applied, false)
  assert.equal(cold.tag, null)
  const reqUri = pathToFileURL(join(workspace, "req.py")).href
  const viaFile = await call<{ tag: string; params: { position: { line: number } } }>(
    client,
    "request",
    {
      file: "req.py",
      method: "textDocument/hover",
      params: { textDocument: { uri: reqUri }, position: { line: 5, character: 0 } },
    },
  )
  assert.equal(viaFile.tag, "ty")
  assert.equal(viaFile.params.position.line, 5)
  assert.match(
    await fails(client, "request", { method: "textDocument/hover", params: {} }),
    /Several language server sessions are warm/,
  )
  assert.match(
    await fails(client, "request", { server: "ty", method: "textDocument/didOpen", params: {} }),
    /managed/,
  )
  assert.match(
    await fails(client, "request", { server: "ty", method: "shutdown", params: {} }),
    /managed/,
  )
  assert.match(
    await fails(client, "request", { server: "nope", method: "textDocument/hover", params: {} }),
    /not installed/,
  )
  await client.close()
}

async function crashCheck() {
  const client = await connect()
  await writeFile(join(workspace, "crash.py"), "value = 1\n")
  const crashUri = pathToFileURL(join(workspace, "crash.py")).href
  const crashed = await client.callTool({
    name: "request",
    arguments: {
      server: "basedpyright",
      file: "crash.py",
      method: "textDocument/hover",
      params: { textDocument: { uri: crashUri }, position: { line: 0, character: 0 } },
    },
  })
  assert.equal(crashed.isError, true)
  const recovery = await call<unknown[]>(client, "request", {
    server: "basedpyright",
    file: "crash.py",
    method: "textDocument/definition",
    params: { textDocument: { uri: crashUri } },
  })
  assert.equal(recovery.length, 1)
  assert.equal((recovery[0] as { uri: string }).uri, crashUri)
  const healthy = await call<{ hover: string }>(client, "hover", {
    file: "crash.py",
    line: 1,
    character: 1,
  })
  assert.equal(healthy.hover, "pos:0:0")
  await client.close()
}

async function lruCheck() {
  const client = await connect({ LSP_MAX_SESSIONS: "2" })
  await writeFile(join(workspace, "lru.py"), "a = 1\n")
  await writeFile(join(workspace, "lru.rs"), "fn main() {}\n")
  await writeFile(join(workspace, "lru.go"), "package main\n")
  await call(client, "hover", { file: "lru.py", line: 1, character: 1 })
  const firstPid = await readPid("ty.pid")
  await call(client, "hover", { file: "lru.rs", line: 1, character: 1 })
  const rustPid = await readPid("rust.pid")
  await call(client, "hover", { file: "lru.go", line: 1, character: 1 })
  const goPid = await readPid("go.pid")
  assert(await waitForDead(firstPid), "expected the least-recently-used session to be stopped")
  await call(client, "hover", { file: "lru.py", line: 1, character: 1 })
  const secondPid = await readPid("ty.pid")
  assert.notEqual(secondPid, firstPid)
  assert(alive(goPid), "the most recently used session must survive")
  assert(await waitForDead(rustPid), "expected the next oldest session to be stopped")
  await call(client, "hover", { file: "lru.go", line: 1, character: 1 })
  assert.equal(await readPid("go.pid"), goPid)
  await client.close()
}

async function surfaceCheck() {
  const client = await connect()
  const tools = (await client.listTools()).tools.map((tool) => tool.name).sort()
  assert.deepEqual(tools, staticTools)
  assert.equal(
    await fails(client, "hover", {
      file: "definitely-no-suggestion.xyz",
      line: 1,
      character: 1,
    }),
    "Path does not exist: definitely-no-suggestion.xyz",
  )
  await writeFile(join(workspace, "search.js"), "const x = 1\n")
  assert.match(
    await fails(client, "ast_grep_search", {
      language: "javascript",
      paths: ["search.js"],
      pattern: "x",
    }),
    /ast-grep not found/,
  )
  assert.match(
    await fails(client, "hover", { file: "missing.py", line: 1, character: 1 }),
    /does not exist/,
  )
  await writeFile(join(workspace, "out.zzz"), "x\n")
  assert.match(
    await providerFailure(
      client,
      "hover",
      { file: "out.zzz", line: 1, character: 1 },
      "not-applicable",
    ),
    /No language server recipe|no installed language server/i,
  )
  assert.match(
    await fails(client, "hover", {
      file: resolve(import.meta.dir, "e2e.ts"),
      line: 1,
      character: 1,
    }),
    /escapes the workspace/,
  )
  const absoluteMissing = join(workspace, "absolute-missing.ts")
  assert.equal(
    await fails(client, "hover", { file: absoluteMissing, line: 1, character: 1 }),
    `Path does not exist: ${absoluteMissing}`,
  )
  await symlink(join(workspace, "out.zzz"), join(workspace, "link.zzz"))
  assert.match(
    await fails(client, "hover", { file: "link.zzz", line: 1, character: 1 }),
    /Symlink path component refused/,
  )
  assert.match(
    await fails(client, "hover", { file: ".git/config", line: 1, character: 1 }),
    /Refused \.git/,
  )
  await client.close()
}

async function measurementCheck() {
  const report = await runMeasurements()
  assert.equal(report.harness, "lsp-05-paired-measurement")
  assert.equal(report.note, measurementNote)
  assert.equal(report.tokenProxyFormula, "payloadBytes / 4")
  assert.deepEqual(
    report.scenarios.map(({ name, mode }) => [name, mode]),
    [
      ["ast_grep_search", "off"],
      ["ast_grep_search", "on"],
      ["resolve_symbols", "off"],
      ["resolve_symbols", "on"],
      ["definition", "off"],
      ["definition", "on"],
    ],
  )
  assert.equal(report.pairs.length, 3)
  for (const scenario of report.scenarios) {
    assert.equal(scenario.correct, true)
    assert.deepEqual(scenario.failures, [])
    assert.equal(scenario.tokenProxy, scenario.payloadBytes / 4)
    assert(Number.isFinite(scenario.wallMs) && scenario.wallMs >= 0)
  }
  assert(report.pairs.every((pair) => pair.bothCorrect && pair.toolCallDelta === 0))

  const injected = await runMeasurements({
    forceFailures: { "ast_grep_search:off": ["configured measurement failure"] },
  })
  assert.equal(injected.scenarios[0]?.correct, false)
  assert.deepEqual(injected.scenarios[0]?.failures, ["configured measurement failure"])
  assert.equal(injected.pairs[0]?.bothCorrect, false)
  for (let index = 0; index < report.scenarios.length; index++) {
    assert.equal(injected.scenarios[index]?.toolCalls, report.scenarios[index]?.toolCalls)
    assert.equal(injected.scenarios[index]?.payloadBytes, report.scenarios[index]?.payloadBytes)
    assert.equal(injected.scenarios[index]?.tokenProxy, report.scenarios[index]?.tokenProxy)
  }
}

const deadline = setTimeout(() => {
  console.error("E2E deadline exceeded")
  process.exit(1)
}, 90_000)
try {
  await metadataCheck()
  await reuseCheck()
  await conversionCheck()
  await parallelCheck()
  await augmentationCheck()
  await groupedReferencesCheck()
  await definitionBodiesCheck()
  await dirtyTreeCheck()
  await measurementCheck()
  await retryCheck()
  await digestCheck()
  await leanGoalCheck()
  await diagnosticsCheck()
  await capabilityCheck()
  await renameCheck()
  await formatCheck()
  await requestCheck()
  await crashCheck()
  await lruCheck()
  await surfaceCheck()
  console.log(
    "PASS discovery metadata, reuse and disk sync, parallel call coalescing, position conversion, augmented AST symbol IDs and caps, ordered batch symbol resolution, digest caps, Lean goal fixtures and unavailable path, diagnostics push/pull/cache, capability errors, rename/format application with drift guard and file operations, raw request rules, crash respawn, session LRU and folded ast-grep errors",
  )
} finally {
  clearTimeout(deadline)
  await cleanup()
}
