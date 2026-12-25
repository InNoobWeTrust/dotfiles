#!/usr/bin/env -S bun --no-env-file
/** Composition, startup discovery/instructions and stdio lifetime. */
import { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk@1/server/stdio.js"
import { createDelegateRun, DEPTH_ENV, MAX_DEPTH } from "./execution/run.ts"
import { resolveWorkdir } from "./execution/workdir.ts"
import { assertRegistryInvariants } from "./harnesses/catalog/registry.ts"
import { detectHarnesses } from "./harnesses/discovery/detect.ts"
import { createInspectionGate } from "./harnesses/discovery/inspection.ts"
import { listModels } from "./harnesses/discovery/models.ts"
import { createDiscoveryState } from "./harnesses/discovery/state.ts"
import { onceAsync } from "./lifecycle.ts"
import { registerDelegateTools } from "./protocol/tools.ts"

// A malformed registry entry would misbuild argv for a real delegated turn, so
// it stops the server here rather than surfacing as one odd command line later.
assertRegistryInvariants()

const launchDirectory = process.cwd()

function readDepth(raw: string | undefined): number {
  const parsed = Number.parseInt(raw ?? "", 10)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 0
}

const depth = readDepth(process.env[DEPTH_ENV])

const inspectionGate = createInspectionGate()
const initialSnapshot = await detectHarnesses({
  cwd: launchDirectory,
  env: process.env,
  gate: inspectionGate,
})

const { getSnapshot, performRefresh, waitForRefresh } = createDiscoveryState({
  launchDirectory,
  inspectionGate,
  initialSnapshot,
})

// --- Instructions ---

const instructionPolicy = `Use the current harness's native subagent for current-harness work; never delegate_run the current harness—use this MCP only for a different harness, or when it lacks a capable non-GPT route. delegate_run: one detached, non-interactive turn; send a self-contained prompt (goal/context/actions/paths/criteria/output), with no parent chat or follow-up. Choose by task suitability, capabilities, interface needs and observed availability; no fixed priority; keep coupled work in the main agent. Check delegate_status for readiness and OpenCode Zen 'free' name hints (name matches prove neither price, access nor quota); delegate_models explicitly lists OpenCode/AGY selectors; refresh:true after account/config changes; discovery starts no task. Permission profiles are preconfigured/nonselectable; state read-only/edit scope, but prompt guidance is not enforcement. AGY/Codex image tasks need an explicit absolute output path and return text/streams, not attachments. wallTimeMs: 900000 default for substantive AGY, 7200000 max; fit effort to deadline, since longer bounds can raise cost. Quota failure is not outage: check outcome/stderr before switching model/pool; never blindly replay side effects. Inline previews: 64 KiB; full stdoutPath/stderrPath persist in XDG cache; output size never ends a turn. Expiry, capture failure or cancellation stops the process group. Depth ${depth} of maximum ${MAX_DEPTH}; nested servers refuse further hops.`

function instructions(): string {
  const names = initialSnapshot.detected.map((h) => h.spec.id)
  const startup =
    names.length === 0
      ? "No CLI was configured at startup; use delegate_status for current readiness and refusal reasons."
      : `Configured CLI workers at startup: ${names.join(", ")}; use delegate_status for current readiness.`
  return `${instructionPolicy} ${startup}`
}

const server = new McpServer(
  { name: "delegate", version: "1.0.0" },
  { instructions: instructions() },
)

const delegateRun = createDelegateRun({
  depth,
  launchDirectory,
  inspectionGate,
  getSnapshot,
  waitForRefresh,
  resolveWorkdir: (workdir) => resolveWorkdir(server, workdir, launchDirectory),
})

// --- Tool registration ---

registerDelegateTools(server, {
  getSnapshot,
  performRefresh,
  delegateRun,
  delegateModels: async (input) => {
    const cwd = await resolveWorkdir(server, input.workdir, launchDirectory)
    return listModels(input, { cwd, env: process.env, gate: inspectionGate })
  },
  depth,
  maxDepth: MAX_DEPTH,
})

// --- Transport and shutdown ---

const transport = new StdioServerTransport()
// Detached harness process groups are deliberately left alone: a turn already
// paid for should be allowed to finish instead of being cut off mid-edit.
const close = onceAsync(() => transport.close())
server.server.onclose = () => {
  void close()
}
for (const event of ["end", "close", "error"] as const) {
  process.stdin.once(event, () => {
    void close()
  })
}
process.stdout.once("error", () => {
  void close()
})
process.once("SIGTERM", () => {
  void close()
})
process.once("SIGINT", () => {
  void close()
})
await server.connect(transport)
