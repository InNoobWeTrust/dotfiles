import { createMessageConnection, StreamMessageReader, StreamMessageWriter } from "vscode-jsonrpc@8"
import { appendFileSync, realpathSync, writeFileSync } from "node:fs"
import { readFile } from "node:fs/promises"
import { basename, join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const pidFile = process.env.LSP_FAKE_PID_FILE
if (pidFile) writeFileSync(pidFile, String(process.pid))

const connection = createMessageConnection(
  new StreamMessageReader(process.stdin),
  new StreamMessageWriter(process.stdout),
)
const envOptions = JSON.parse(process.env.LSP_FAKE_OPTIONS ?? "{}") as Record<string, unknown>
let initialized = false
let options: Record<string, unknown> = { ...envOptions }
const calls: string[] = []
const attempts = new Map<string, number>()
const publishedOnce = new Set<string>()
const syncedDocuments = new Map<string, { content: string; version: number }>()
const supports = (name: string) =>
  (options.supports as Record<string, boolean> | undefined)?.[name] !== false
const range = (line = 1, start = 2, end = 5) => ({
  start: { line, character: start },
  end: { line, character: end },
})
const location = (uri: string) => ({ uri, range: range() })
const syncedText = (uri: string) => syncedDocuments.get(uri)?.content ?? ""
const dirtyMode = (uri: string) =>
  options.dirtyFile === true && basename(fileURLToPath(uri)) === "dirty.rs"
const dirtySymbols = (uri: string) => {
  const lines = syncedText(uri).split(/\r\n|\n|\r/)
  const symbol = (name: string, kind: number) => {
    const declaration = lines.findIndex((line) => line.startsWith(`function ${name}`))
    if (declaration < 0) return undefined
    let closing = declaration
    let depth = 0
    for (let index = declaration; index < lines.length; index++) {
      for (const char of lines[index] ?? "") {
        if (char === "{") depth += 1
        if (char === "}") depth -= 1
      }
      if (index > declaration && depth === 0) {
        closing = index
        break
      }
    }
    return {
      name,
      kind,
      range: {
        start: { line: declaration, character: 0 },
        end: { line: closing + 1, character: 0 },
      },
      selectionRange: {
        start: { line: declaration, character: 9 },
        end: { line: declaration, character: 9 + name.length },
      },
    }
  }
  return [symbol("target", 12), symbol("caller", 12)].filter((entry) => entry !== undefined)
}
const configuredLocations = (key: string, uri: string) => {
  const filename = basename(fileURLToPath(uri))
  const configured = options[key] as
    | Record<string, Array<{ file?: string; uri?: string; line?: number; character?: number }>>
    | undefined
  const entries = configured?.[filename]
  if (!entries) return undefined
  return entries.map((entry) => ({
    uri:
      typeof entry.uri === "string"
        ? entry.uri
        : pathToFileURL(join(process.cwd(), entry.file ?? filename)).href,
    range: {
      start: { line: entry.line ?? 0, character: entry.character ?? 0 },
      end: { line: entry.line ?? 0, character: (entry.character ?? 0) + 1 },
    },
  }))
}
const dirtyReferences = (uri: string) => {
  const lines = syncedText(uri).split(/\r\n|\n|\r/)
  const declaration = lines.findIndex((line) => line.startsWith("function target"))
  const found = []
  if (declaration >= 0)
    found.push({
      uri,
      range: {
        start: { line: declaration, character: 9 },
        end: { line: declaration, character: 15 },
      },
    })
  const seen = new Set<string>()
  for (let line = 0; line < lines.length; line++) {
    if (line === declaration) continue
    const character = lines[line]?.indexOf("target()") ?? -1
    if (character < 0) continue
    const key = `${line}:${character}`
    if (seen.has(key)) continue
    seen.add(key)
    found.push({
      uri,
      range: {
        start: { line, character },
        end: { line, character: character + 6 },
      },
    })
  }
  return found
}
const countCall = (key: string, method: string) => {
  const file = options[key]
  if (typeof file === "string") appendFileSync(file, `${method}\n`)
}
const beforeRequest = async (method: string, params: unknown) => {
  const textDocument =
    typeof params === "object" && params !== null && "textDocument" in params
      ? (params as { textDocument?: { uri?: string } }).textDocument
      : undefined
  const uri = textDocument?.uri
  if (typeof uri !== "string") return
  const name = basename(fileURLToPath(uri))
  countCall("requestCallsFile", `${method}:${name}`)
  if (name === "timeout.rs") await new Promise(() => {})
  const key = `${method}:${name}`
  const attempt = (attempts.get(key) ?? 0) + 1
  attempts.set(key, attempt)
  if (method === "textDocument/hover" && name === "retry-success.rs" && attempt === 1)
    throw new Error("analysis is still being resolved")
  if (method === "textDocument/hover" && name === "retry-third.rs" && attempt < 3)
    throw new Error(`analysis is still being resolved (attempt ${attempt})`)
  if (method === "textDocument/hover" && name === "retry-noncold.rs") {
    if (attempt === 1) throw new Error("analysis is still indexing")
    throw new Error("retry fixture permission denied")
  }
  if (method === "textDocument/hover" && name === "retry-timeout.rs") {
    if (attempt === 1) throw new Error("analysis is still indexing")
    await new Promise(() => {})
  }
  if (
    method === "textDocument/hover" &&
    ["retry-exhaust.rs", "raw-hover.rs", "stop-delay.rs", "stop-second.rs"].includes(name)
  )
    throw new Error("workspace is still resolving while indexing")
  if (method === "textDocument/rename" && name === "retry-rename.rs")
    throw new Error("rename unavailable while indexing")
}

connection.onRequest(
  "initialize",
  (params: { initializationOptions?: Record<string, unknown> }) => {
    options = { ...envOptions, ...(params.initializationOptions ?? {}) }
    if (options.stubborn) process.on("SIGTERM", () => {})
    return {
      capabilities: {
        positionEncoding: options.encoding ?? "utf-16",
        textDocumentSync: { openClose: true, change: 2 },
        hoverProvider: true,
        definitionProvider: supports("definition"),
        referencesProvider: supports("references"),
        documentSymbolProvider: supports("symbols"),
        documentFormattingProvider: supports("formatting"),
        renameProvider: supports("rename"),
        workspaceSymbolProvider: supports("workspaceSymbols"),
        completionProvider: { resolveProvider: true },
        ...(options.pullDiagnostics
          ? { diagnosticProvider: { documentSelector: null, interFileDependencies: false } }
          : {}),
      },
    }
  },
)
connection.onNotification("initialized", () => {
  initialized = true
})
const publish = (uri: string) => {
  const mode = (options.publish as string | undefined) ?? "immediate"
  if (mode === "none") return
  if (mode === "once") {
    if (publishedOnce.has(uri)) return
    publishedOnce.add(uri)
  }
  if (mode === "delayed") {
    setTimeout(() => {
      connection.sendNotification("textDocument/publishDiagnostics", {
        uri,
        diagnostics: [
          {
            range: { start: { line: 0, character: 1 }, end: { line: 0, character: 2 } },
            severity: 2,
            message: "delayed warning",
            source: "fake",
          },
        ],
      })
    }, 150)
    return
  }
  connection.sendNotification("textDocument/publishDiagnostics", { uri, diagnostics: [] })
}
connection.onNotification("textDocument/didOpen", (params) => {
  calls.push("open")
  const document = params.textDocument
  syncedDocuments.set(document.uri, { content: document.text, version: document.version })
  if (typeof options.syncLogFile === "string")
    appendFileSync(options.syncLogFile, `open:${document.version}\n`)
  publish(document.uri)
})
connection.onNotification("textDocument/didChange", (params) => {
  calls.push("change")
  const uri = params.textDocument.uri
  const existing = syncedDocuments.get(uri)
  const last = params.contentChanges.at(-1)
  const content = typeof last?.text === "string" ? last.text : (existing?.content ?? "")
  syncedDocuments.set(uri, { content, version: params.textDocument.version })
  if (typeof options.syncLogFile === "string")
    appendFileSync(options.syncLogFile, `change:${params.textDocument.version}\n`)
  publish(uri)
})
connection.onNotification("textDocument/didClose", () => {
  calls.push("close")
})
connection.onRequest(
  "textDocument/hover",
  async (params: {
    textDocument?: { uri?: string }
    position?: { line: number; character: number }
  }) => {
    if (!initialized) throw new Error("missing initialized")
    await beforeRequest("textDocument/hover", params)
    if (options.crash) process.exit(3)
    if (options.hang) return new Promise(() => {})
    const configuration = await connection.sendRequest("workspace/configuration", {
      items: [{ section: "test.answer" }, { section: "missing" }],
    })
    const edit = await connection.sendRequest("workspace/applyEdit", { edit: {} })
    return {
      contents: {
        kind: "markdown",
        value: `pos:${params?.position?.line ?? -1}:${params?.position?.character ?? -1}`,
      },
      params,
      calls: [...calls],
      configuration,
      edit,
      tag: process.env.LSP_FAKE_TAG ?? null,
      processId: process.pid,
    }
  },
)
connection.onRequest("textDocument/definition", (params: { textDocument: { uri: string } }) => {
  calls.push("definition")
  countCall("navigationCallsFile", "definition")
  const configured = configuredLocations("definitionTargets", params.textDocument.uri)
  if (configured !== undefined) return configured
  if (dirtyMode(params.textDocument.uri)) {
    const target = dirtySymbols(params.textDocument.uri).find((symbol) => symbol.name === "target")
    return target
      ? {
          uri: params.textDocument.uri,
          range: target.selectionRange,
        }
      : null
  }
  const count = (options.definitions as number | undefined) ?? 1
  return count === 0 ? null : Array.from({ length: count }, () => location(params.textDocument.uri))
})
connection.onRequest("textDocument/references", (params: { textDocument: { uri: string } }) => {
  calls.push("references")
  countCall("navigationCallsFile", "references")
  if (dirtyMode(params.textDocument.uri)) return dirtyReferences(params.textDocument.uri)
  const configured = configuredLocations("referenceTargets", params.textDocument.uri)
  if (configured !== undefined) return configured
  const count = (options.references as number | undefined) ?? 2
  return Array.from({ length: count }, () => location(params.textDocument.uri))
})
connection.onRequest("textDocument/documentSymbol", (params: { textDocument: { uri: string } }) => {
  calls.push("symbols")
  countCall("symbolCallsFile", `symbols:${basename(fileURLToPath(params.textDocument.uri))}`)
  if (dirtyMode(params.textDocument.uri)) return dirtySymbols(params.textDocument.uri)
  const configured = options.documentSymbols as Record<string, unknown> | undefined
  const filename = basename(fileURLToPath(params.textDocument.uri))
  const failures = options.documentSymbolFailures as string[] | undefined
  if (failures?.includes(filename)) throw new Error("document symbol fixture failure")
  if (configured && filename in configured) return configured[filename]
  return [
    {
      name: "Widget",
      kind: 5,
      range: { start: { line: 0, character: 0 }, end: { line: 1, character: 0 } },
      selectionRange: { start: { line: 0, character: 6 }, end: { line: 0, character: 12 } },
      children: [
        {
          name: "render",
          kind: 6,
          range: { start: { line: 1, character: 0 }, end: { line: 1, character: 8 } },
          selectionRange: { start: { line: 1, character: 2 }, end: { line: 1, character: 8 } },
        },
      ],
    },
  ]
})
connection.onRequest("workspace/symbol", (params: { query?: string }) => {
  calls.push("workspaceSymbol")
  const count = (options.workspaceSymbols as number | undefined) ?? 2
  const uri = pathToFileURL(join(process.cwd(), "ws.js")).href
  if (params.query === "Needle") {
    return [
      { name: "xneedle", kind: 12, location: { uri, range: range(0, 0, 1) } },
      { name: "nEdLe", kind: 12, location: { uri, range: range(0, 0, 1) } },
      { name: "Needle", kind: 12, location: { uri, range: range(0, 0, 1) } },
      { name: "n-e-e-d-l-e", kind: 12, location: { uri, range: range(0, 0, 1) } },
      { name: "NeedleTail", kind: 12, location: { uri, range: range(0, 0, 1) } },
      { name: null, kind: 12, location: { uri, range: range(0, 0, 1) } },
    ]
  }
  if (params.query === "ordered") {
    const home = realpathSync(process.env.HOME ?? process.cwd())
    return [
      { name: "insideExact", kind: 12, location: { uri, range: range(0, 0, 1) } },
      {
        name: "homeExternal",
        kind: 12,
        location: {
          uri: pathToFileURL(join(home, "cache", "home.rs")).href,
          range: range(0, 0, 1),
        },
      },
      {
        name: "outsideExternal",
        kind: 12,
        location: { uri: pathToFileURL("/opt/cache/outside.rs").href, range: range(0, 0, 1) },
      },
      { name: "malformed", kind: 12, location: { uri: "untitled:ordered", range: range(0, 0, 1) } },
      null,
    ]
  }
  if (params.query === "mixed") {
    const external = pathToFileURL(join(process.cwd(), "..", "external.rs")).href
    return [
      { name: "outside", kind: 12, location: { uri: external, range: range(0, 0, 3) } },
      { name: "malformed", kind: 12, location: { uri: "not-a-file-uri", range: range(0, 0, 3) } },
      null,
      ...Array.from({ length: 51 }, (_, index) => ({
        name: `inside${index}`,
        kind: 12,
        location: { uri, range: range(0, 0, 3) },
      })),
    ]
  }
  return Array.from({ length: count }, (_, index) => ({
    name: `sym${index}`,
    kind: 12,
    location: { uri, range: range(0, 0, 3) },
  }))
})
connection.onRequest(
  "textDocument/rename",
  async (params: { textDocument: { uri: string }; newName: string }) => {
    calls.push("rename")
    await beforeRequest("textDocument/rename", params)
    const edit = {
      range: { start: { line: 0, character: 0 }, end: { line: 0, character: 3 } },
      newText: params.newName,
    }
    if (options.noRename) return null
    if (options.renameFileOps) {
      const target = params.textDocument.uri.endsWith(".vue")
        ? params.textDocument.uri.replace(/\.vue$/, ".moved.vue")
        : `${params.textDocument.uri}.moved`
      return {
        documentChanges: [
          { kind: "rename", oldUri: params.textDocument.uri, newUri: target },
          { textDocument: { uri: target, version: null }, edits: [edit] },
        ],
      }
    }
    return {
      documentChanges: [
        { textDocument: { uri: params.textDocument.uri, version: null }, edits: [edit] },
        {
          textDocument: {
            uri: pathToFileURL(join(process.cwd(), "other.py")).href,
            version: null,
          },
          edits: [edit],
        },
      ],
    }
  },
)
connection.onRequest(
  "textDocument/formatting",
  async (params: { textDocument: { uri: string } }) => {
    calls.push("format")
    const mode = options.formatMode as string | undefined
    if (mode === "none") return null
    if (mode === "empty") return []
    const content = await readFile(fileURLToPath(params.textDocument.uri), "utf8").catch(() => "")
    if (!content.startsWith("bad ")) return null
    return [
      {
        range: { start: { line: 0, character: 0 }, end: { line: 0, character: 4 } },
        newText: "good ",
      },
    ]
  },
)
connection.onRequest("textDocument/diagnostic", () => {
  calls.push("diagnostic")
  return {
    kind: "full",
    items: [
      {
        range: { start: { line: 0, character: 0 }, end: { line: 0, character: 1 } },
        severity: 1,
        message: "pull problem",
        source: "fake",
      },
    ],
  }
})
connection.onRequest("$/lean/plainGoal", (params: { textDocument?: { uri?: string } }) => {
  calls.push("leanGoal")
  if (!initialized) throw new Error("missing initialized")
  if (typeof options.cwdFile === "string") writeFileSync(options.cwdFile, process.cwd())
  const uri = params?.textDocument?.uri
  const name = typeof uri === "string" ? fileURLToPath(uri) : ""
  if (options.leanGoal === "error" || name.endsWith("GoalError.lean"))
    throw new Error("lean goal server failure")
  if (options.leanGoal === "null" || name.endsWith("GoalNone.lean")) return null
  if (options.leanGoal === "empty" || name.endsWith("GoalEmpty.lean"))
    return { rendered: "", goals: [] }
  return {
    rendered: "case ⊢ True :\n  trivial",
    goals: ["case ⊢ True", "trivial"],
  }
})
connection.onRequest("$/lean/plainTermGoal", () => {
  calls.push("leanTermGoal")
  if (!initialized) throw new Error("missing initialized")
  return {
    rendered: "term: True",
    range: { start: { line: 0, character: 0 }, end: { line: 0, character: 4 } },
  }
})
connection.onRequest("textDocument/completion", () => [])
connection.onRequest("completionItem/resolve", (params) => params)
connection.onRequest("shutdown", () => (options.stubborn ? new Promise(() => {}) : null))
connection.onNotification("exit", () => {
  if (!options.stubborn) {
    connection.dispose()
    process.exit(0)
  }
})
connection.listen()
