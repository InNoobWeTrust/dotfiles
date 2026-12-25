import { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk@1/server/stdio.js"
import { registerMemoryTools } from "./protocol/tools.ts"
import { BaseResolver } from "./scopes/scope.ts"

// Resolve the SDK graph before the engine graph. Bun 1.4.2 can fail to resolve
// csv-parse's versioned /sync subpath on a cold cache when both graphs load together.
const { runEngine } = await import("./retrieval/engine.ts")
const { ScopedGraphs } = await import("./retrieval/graph.ts")

const instructions = `External memory/read-only search. Stable caller-selected nonsecret IDs; verify .scope.md each lookup; mismatch fails closed. resolve_root returns scope path; create=true creates dirs/.scope.md only, never memory docs. resolve_scratchpad optional-create. index/search rebuild ephemeral BM25+ index per call. Targets: memory scope [+subdir] or absolute dir [+exact files]; no globs/parents. Graph: explicit files or Markdown path#block-id (# id: block-id), dataFiles/inference. Host-local: same namespace or mount.`

const server = new McpServer({ name: "remote-memory", version: "0.1.0" }, { instructions })
const baseResolver = new BaseResolver()
const graphs = new ScopedGraphs()
registerMemoryTools(server, baseResolver, runEngine, graphs)

async function close() {
  try {
    await graphs.close()
  } finally {
    await server.close()
  }
}
process.stdin.once("end", () => void close())
process.once("SIGTERM", () => void close())
process.once("SIGINT", () => void close())
await server.connect(new StdioServerTransport())
