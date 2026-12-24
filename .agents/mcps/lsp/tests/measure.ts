import assert from "node:assert/strict"
import { chmod, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { delimiter, join, resolve } from "node:path"
import { isDeepStrictEqual } from "node:util"
import { Client } from "@modelcontextprotocol/sdk@1/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk@1/client/stdio.js"

export const measurementNote =
  "Local deterministic measurement through MCP tool handlers against the fake LSP. Token proxy = serialized UTF-8 payload bytes / 4. Not an LLM token count, not an agent-cost or task-success benchmark; correctness and payload metrics are deterministic for fixed fixtures, while wallMs is advisory local time and noisy."

export interface MeasurementScenario {
  name: "ast_grep_search" | "resolve_symbols" | "definition"
  mode: "off" | "on"
  toolCalls: number
  payloadBytes: number
  tokenProxy: number
  wallMs: number
  correct: boolean
  failures: string[]
}

export interface MeasurementPair {
  name: MeasurementScenario["name"]
  offToolCalls: number
  onToolCalls: number
  toolCallDelta: number
  offPayloadBytes: number
  onPayloadBytes: number
  payloadBytesDelta: number
  offTokenProxy: number
  onTokenProxy: number
  tokenProxyDelta: number
  offWallMs: number
  onWallMs: number
  wallMsDelta: number
  bothCorrect: boolean
}

export interface MeasurementReport {
  harness: "lsp-05-paired-measurement"
  note: string
  tokenProxyFormula: "payloadBytes / 4"
  scenarios: MeasurementScenario[]
  pairs: MeasurementPair[]
}

interface Options {
  forceFailures?: Record<string, string[]>
}

function decoded(response: Awaited<ReturnType<Client["callTool"]>>) {
  const text = (response.content[0] as { text?: string } | undefined)?.text
  assert(text, "tool response must contain text")
  return { text, value: JSON.parse(text) as unknown }
}

function finiteNonNegative(value: number, label: string) {
  if (!Number.isFinite(value) || value < 0)
    throw new Error(`${label} must be a finite non-negative number`)
}

function verifyReport(report: MeasurementReport) {
  const scenarioNames = report.scenarios.map(({ name, mode }) => `${name}:${mode}`)
  assert.deepEqual(scenarioNames, [
    "ast_grep_search:off",
    "ast_grep_search:on",
    "resolve_symbols:off",
    "resolve_symbols:on",
    "definition:off",
    "definition:on",
  ])
  for (const scenario of report.scenarios) {
    finiteNonNegative(scenario.toolCalls, `${scenario.name}:${scenario.mode}.toolCalls`)
    finiteNonNegative(scenario.payloadBytes, `${scenario.name}:${scenario.mode}.payloadBytes`)
    finiteNonNegative(scenario.tokenProxy, `${scenario.name}:${scenario.mode}.tokenProxy`)
    assert.equal(scenario.tokenProxy, scenario.payloadBytes / 4)
    assert.equal(scenario.correct, scenario.failures.length === 0)
  }
  assert.deepEqual(
    report.pairs.map(({ name }) => name),
    ["ast_grep_search", "resolve_symbols", "definition"],
  )
  for (const pair of report.pairs) {
    const off = report.scenarios.find((item) => item.name === pair.name && item.mode === "off")
    const on = report.scenarios.find((item) => item.name === pair.name && item.mode === "on")
    assert(off && on)
    assert.equal(pair.offToolCalls, off.toolCalls)
    assert.equal(pair.onToolCalls, on.toolCalls)
    assert.equal(pair.toolCallDelta, on.toolCalls - off.toolCalls)
    assert.equal(pair.offPayloadBytes, off.payloadBytes)
    assert.equal(pair.onPayloadBytes, on.payloadBytes)
    assert.equal(pair.payloadBytesDelta, on.payloadBytes - off.payloadBytes)
    assert.equal(pair.offTokenProxy, off.tokenProxy)
    assert.equal(pair.onTokenProxy, on.tokenProxy)
    assert.equal(pair.tokenProxyDelta, on.tokenProxy - off.tokenProxy)
    assert.equal(pair.offWallMs, off.wallMs)
    assert.equal(pair.onWallMs, on.wallMs)
    assert.equal(pair.wallMsDelta, on.wallMs - off.wallMs)
    assert.equal(pair.bothCorrect, off.correct && on.correct)
    assert.equal(off.toolCalls, on.toolCalls, `${pair.name} modes must use equal tool calls`)
  }
}

export async function runMeasurements(options: Options = {}): Promise<MeasurementReport> {
  const workspace = await mkdtemp(join(tmpdir(), "lsp-measure-"))
  const serverBin = join(workspace, "server-bin")
  const noSymbolsBin = join(workspace, "no-symbols-bin")
  const astBin = join(workspace, "ast-bin")
  await mkdir(serverBin)
  await mkdir(noSymbolsBin)
  await mkdir(astBin)
  await mkdir(join(workspace, ".git"))
  const fixture = resolve(import.meta.dir, "fake-lsp.ts")
  const launcherOptions = {
    definitions: 1,
    references: 2,
    definitionTargets: {
      "nav.rs": [{ file: "nav.rs", line: 0, character: 9 }],
    },
    referenceTargets: {
      "nav.rs": [
        { file: "nav.rs", line: 0, character: 9 },
        { file: "nav.rs", line: 4, character: 9 },
      ],
    },
    documentSymbols: {
      "nav.rs": [
        {
          name: "target",
          kind: 12,
          range: { start: { line: 0, character: 0 }, end: { line: 3, character: 0 } },
          selectionRange: { start: { line: 0, character: 9 }, end: { line: 0, character: 15 } },
        },
        {
          name: "caller",
          kind: 12,
          range: { start: { line: 3, character: 0 }, end: { line: 5, character: 1 } },
          selectionRange: { start: { line: 3, character: 9 }, end: { line: 3, character: 15 } },
        },
      ],
    },
  }
  const makeLauncher = async (
    directory: string,
    name: string,
    args: unknown[],
    fakeOptions: object,
  ) => {
    const path = join(directory, name)
    await writeFile(
      path,
      `#!${process.execPath}\nif (JSON.stringify(process.argv.slice(2)) !== ${JSON.stringify(JSON.stringify(args))}) process.exit(42);\nprocess.env.LSP_FAKE_OPTIONS = ${JSON.stringify(JSON.stringify(fakeOptions))};\nawait import(${JSON.stringify(fixture)});\n`,
    )
    await chmod(path, 0o755)
  }
  await makeLauncher(serverBin, "rust-analyzer", [], launcherOptions)
  await makeLauncher(noSymbolsBin, "rust-analyzer", [], {
    ...launcherOptions,
    supports: { symbols: false },
  })
  for (const name of ["dirname", "env", "bun"]) {
    const found = Bun.which(name)
    assert(found, `${name} must be resolvable`)
    await symlink(found, join(serverBin, name))
    await symlink(found, join(noSymbolsBin, name))
  }
  await writeFile(
    join(astBin, "ast-grep"),
    `#!${process.execPath}\nimport { readFileSync } from "node:fs";\nif (process.argv[2] === "--version") console.log("ast-grep 0.51.0");\nelse console.log(readFileSync("measure-ast.json", "utf8"));\n`,
  )
  await chmod(join(astBin, "ast-grep"), 0o755)
  await writeFile(
    join(workspace, "nav.rs"),
    "function target() {\n  return 1\n}\nfunction caller() {\n  return target()\n}\n",
  )
  const callStart = Buffer.byteLength(
    "function target() {\n  return 1\n}\nfunction caller() {\n  return ",
  )
  await writeFile(
    join(workspace, "measure-ast.json"),
    JSON.stringify([
      {
        text: "target()",
        file: join(workspace, "nav.rs"),
        language: "Rust",
        range: {
          byteOffset: { start: callStart, end: callStart + 8 },
          start: { line: 5, column: 9 },
          end: { line: 5, column: 17 },
        },
      },
    ]),
  )

  const makeClient = (languageServerBin: string) => {
    const transport = new StdioClientTransport({
      command: resolve(import.meta.dir, "../bin/mcp-lsp"),
      args: [],
      cwd: workspace,
      env: Object.fromEntries(
        Object.entries({
          ...process.env,
          PATH: [astBin, languageServerBin].join(delimiter),
        }).filter((entry): entry is [string, string] => entry[1] !== undefined),
      ),
      stderr: "pipe",
    })
    return { transport, client: new Client({ name: "lsp-measure", version: "1" }) }
  }
  const on = makeClient(serverBin)
  const off = makeClient(noSymbolsBin)
  const scenarios: MeasurementScenario[] = []
  const measure = async (
    name: MeasurementScenario["name"],
    mode: MeasurementScenario["mode"],
    args: object,
    correct: (value: unknown) => string[],
    caller = on.client,
  ) => {
    let toolCalls = 0
    const started = performance.now()
    toolCalls++
    const response = await caller.callTool({ name, arguments: args })
    const wallMs = performance.now() - started
    assert.notEqual(response.isError, true)
    const { text, value } = decoded(response)
    const failures = [...correct(value), ...(options.forceFailures?.[`${name}:${mode}`] ?? [])]
    const payloadBytes = Buffer.byteLength(text, "utf8")
    scenarios.push({
      name,
      mode,
      toolCalls,
      payloadBytes,
      tokenProxy: payloadBytes / 4,
      wallMs,
      correct: failures.length === 0,
      failures,
    })
  }

  try {
    await Promise.all([on.client.connect(on.transport), off.client.connect(off.transport)])
    await measure(
      "ast_grep_search",
      "off",
      {
        language: "rust",
        paths: ["nav.rs"],
        kind: "call_expression",
        symbol_ids: false,
      },
      (value) =>
        isDeepStrictEqual(value, {
          matches: [
            {
              text: "target()",
              file: "nav.rs",
              language: "Rust",
              range: {
                byteOffset: { start: callStart, end: callStart + 8 },
                start: { line: 6, column: 9 },
                end: { line: 6, column: 17 },
              },
            },
          ],
          totalMatches: 1,
          truncated: false,
          warnings: "",
        })
          ? []
          : ["ast_grep_search off must return the exact plain match fields"],
    )
    await measure(
      "ast_grep_search",
      "on",
      {
        language: "rust",
        paths: ["nav.rs"],
        kind: "call_expression",
      },
      (value) =>
        isDeepStrictEqual(value, {
          matches: [
            {
              text: "target()",
              file: "nav.rs",
              language: "Rust",
              range: {
                byteOffset: { start: callStart, end: callStart + 8 },
                start: { line: 6, column: 9 },
                end: { line: 6, column: 17 },
              },
              symbol: {
                address: "nav.rs:4:10::caller",
                name: "caller",
                kind: "Function",
                file: "nav.rs",
                line: 4,
                character: 10,
              },
            },
          ],
          totalMatches: 1,
          truncated: false,
          warnings: "",
          symbolWarnings: [],
        })
          ? []
          : ["ast_grep_search on must return the exact enriched fields"],
    )
    const resolveEntry = { file: "nav.rs", line: 5, character: 10 }
    const resolveLocations = [
      { location: "nav.rs:1:10", preview: "function target() {" },
      { location: "nav.rs:5:10", preview: "return target()" },
    ]
    await measure(
      "resolve_symbols",
      "off",
      { entries: [resolveEntry] },
      (value) =>
        isDeepStrictEqual(value, [
          {
            provider: "rust",
            mechanism: "lsp",
            status: "ok",
            data: {
              definition: {
                locations: [resolveLocations[0]],
                totalLocations: 1,
                truncated: false,
              },
              references: {
                locations: resolveLocations,
                totalLocations: 2,
                truncated: false,
              },
            },
            evidence: { source: "pull" },
            entry: resolveEntry,
          },
        ])
          ? []
          : ["resolve_symbols off must return the exact flat locations"],
      off.client,
    )
    await measure("resolve_symbols", "on", { entries: [resolveEntry] }, (value) =>
      isDeepStrictEqual(value, [
        {
          provider: "rust",
          mechanism: "lsp",
          status: "ok",
          data: {
            definition: {
              locations: [resolveLocations[0]],
              totalLocations: 1,
              truncated: false,
            },
            references: {
              locations: resolveLocations,
              totalLocations: 2,
              truncated: false,
              groups: [
                {
                  caller: {
                    address: "nav.rs:1:10::target",
                    name: "target",
                    kind: "Function",
                    file: "nav.rs",
                    line: 1,
                    character: 10,
                  },
                  sites: ["nav.rs:1:10"],
                },
                {
                  caller: {
                    address: "nav.rs:4:10::caller",
                    name: "caller",
                    kind: "Function",
                    file: "nav.rs",
                    line: 4,
                    character: 10,
                  },
                  sites: ["nav.rs:5:10"],
                },
              ],
              groupsTotal: 2,
              groupsTruncated: false,
            },
          },
          evidence: { source: "pull" },
          entry: resolveEntry,
        },
      ])
        ? []
        : ["resolve_symbols on must return the exact flat and grouped fields"],
    )
    await measure(
      "definition",
      "off",
      {
        file: "nav.rs",
        line: 5,
        character: 10,
        include_body: false,
      },
      (value) =>
        isDeepStrictEqual(value, [
          {
            provider: "rust",
            mechanism: "lsp",
            status: "ok",
            data: {
              locations: [{ location: "nav.rs:1:10", preview: "function target() {" }],
              totalLocations: 1,
              truncated: false,
            },
            evidence: { source: "pull" },
          },
        ])
          ? []
          : ["definition off must return the exact digest without bodies"],
    )
    await measure(
      "definition",
      "on",
      {
        file: "nav.rs",
        line: 5,
        character: 10,
        include_body: true,
      },
      (value) =>
        isDeepStrictEqual(value, [
          {
            provider: "rust",
            mechanism: "lsp",
            status: "ok",
            data: {
              locations: [{ location: "nav.rs:1:10" }],
              totalLocations: 1,
              truncated: false,
              bodies: [
                {
                  anchor: "nav.rs:1:10::target",
                  startLine: 1,
                  endLine: 3,
                  body: "function target() {\n  return 1\n}\n",
                  truncated: false,
                },
              ],
            },
            evidence: { source: "pull" },
          },
        ])
          ? []
          : ["definition on must return the exact aligned verbatim body"],
    )
  } finally {
    await Promise.allSettled([on.client.close(), off.client.close()])
    await Promise.allSettled([on.transport.close(), off.transport.close()])
    await rm(workspace, { recursive: true, force: true })
  }

  const pairs: MeasurementPair[] = []
  for (const name of ["ast_grep_search", "resolve_symbols", "definition"] as const) {
    const off = scenarios.find((item) => item.name === name && item.mode === "off")
    const on = scenarios.find((item) => item.name === name && item.mode === "on")
    assert(off && on)
    pairs.push({
      name,
      offToolCalls: off.toolCalls,
      onToolCalls: on.toolCalls,
      toolCallDelta: on.toolCalls - off.toolCalls,
      offPayloadBytes: off.payloadBytes,
      onPayloadBytes: on.payloadBytes,
      payloadBytesDelta: on.payloadBytes - off.payloadBytes,
      offTokenProxy: off.tokenProxy,
      onTokenProxy: on.tokenProxy,
      tokenProxyDelta: on.tokenProxy - off.tokenProxy,
      offWallMs: off.wallMs,
      onWallMs: on.wallMs,
      wallMsDelta: on.wallMs - off.wallMs,
      bothCorrect: off.correct && on.correct,
    })
  }
  const report: MeasurementReport = {
    harness: "lsp-05-paired-measurement",
    note: measurementNote,
    tokenProxyFormula: "payloadBytes / 4",
    scenarios,
    pairs,
  }
  verifyReport(report)
  return report
}

if (import.meta.main) {
  const report = await runMeasurements()
  const invalid =
    report.scenarios.some((scenario) => !scenario.correct) ||
    report.pairs.some((pair) => !pair.bothCorrect)
  console.log(JSON.stringify(report))
  if (invalid) process.exitCode = 1
}
