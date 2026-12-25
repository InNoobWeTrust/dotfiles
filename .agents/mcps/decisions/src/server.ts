import { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk@1/server/stdio.js"
import { registerDecisionTools } from "./protocol/tools.ts"

const server = new McpServer({ name: "decisions", version: "1.1.0" }, {
  instructions: "Use evaluate for advisory decisions on meaningful trade-offs (autonomous next step, recommendation before asking, worker continue/return); skip trivial choices. Supply self-contained evidence; the model sees only state and questions, never chat/files/tools; no secrets. Startup verifies credentials/reachability with tiny probes; evaluate appears only on a verified route—if absent, call discover to refresh/relist, not before each call. One call in flight; no blind retries or reconfiguration. Estimates are not verified facts, approval or review; never override hard stops.",
})
const { refreshAvailability } = registerDecisionTools(server)
await refreshAvailability()
await server.connect(new StdioServerTransport())
