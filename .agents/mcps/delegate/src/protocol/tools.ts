/** MCP tool registration, response envelopes and public status projection. */

import { z } from "zod@4"
import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import { DelegatedTurnError } from "../execution/errors.ts"
import type { DetectionResult } from "../harnesses/discovery/detect.ts"
import { supportsModelListing } from "../harnesses/discovery/models.ts"
import {
  type DelegateOutput,
  delegateOutputSchema,
  delegateRunSchema,
  type ModelsInput,
  type ModelsOutput,
  modelsInputSchema,
  modelsOutputSchema,
  resultEnvelope,
  type StatusOutput,
  statusOutputSchema,
} from "./contracts.ts"

export interface DelegateToolHandlers {
  getSnapshot: () => DetectionResult
  performRefresh: () => Promise<void>
  delegateRun: (rawInput: unknown, signal?: AbortSignal) => Promise<DelegateOutput>
  delegateModels: (input: ModelsInput) => Promise<ModelsOutput>
  depth: number
  maxDepth: number
}

export function registerDelegateTools(server: McpServer, handlers: DelegateToolHandlers): void {
  server.registerTool(
    "delegate_status",
    {
      description:
        "Discover external subagent IDs/readiness and OpenCode Zen 'free' name hints. Status is authoritative; hints prove no catalog, price, access or quota—use delegate_models. refresh:true rechecks; no startup rewrite; discovery runs no task.",
      inputSchema: {
        refresh: z
          .boolean()
          .optional()
          .default(false)
          .describe(
            "Re-run startup detection and return the updated snapshot; the server's startup instructions are not regenerated. Concurrent callers share one detection run. Default false.",
          ),
      },
      outputSchema: resultEnvelope(statusOutputSchema),
    },
    (input) =>
      respond(async () => {
        if (input.refresh) await handlers.performRefresh()
        return statusData(handlers.getSnapshot(), handlers.depth, handlers.maxDepth)
      }),
  )

  server.registerTool(
    "delegate_models",
    {
      description:
        "Inspect OpenCode/AGY selectors with literal case-insensitive filtering and pagination. No model runs or delegation starts; each call is fresh. Pass selectors to delegate_run.model. Unsupported/failed discovery errors differ from a valid empty catalog.",
      inputSchema: modelsInputSchema.shape,
      outputSchema: resultEnvelope(modelsOutputSchema),
    },
    (input) => respond(() => handlers.delegateModels(input)),
  )

  server.registerTool(
    "delegate_run",
    {
      description:
        "Run one bounded external AI subagent task in a different harness than the current one; never delegate back to the same harness—use its native subagent. Select by task suitability, capabilities, interface needs and readiness; no fixed priority. Check delegate_status. One detached turn; self-contained prompt, no parent chat/follow-up.",
      inputSchema: delegateRunSchema,
      outputSchema: resultEnvelope(delegateOutputSchema),
    },
    (input, extra) => respond(() => handlers.delegateRun(input, extra.signal)),
  )
}

async function respond(action: () => Promise<unknown>) {
  let output: { ok: boolean; data?: unknown; error?: string }
  try {
    output = { ok: true, data: await action() }
  } catch (error) {
    if (error instanceof DelegatedTurnError) {
      // Execution failure: retain the partial DelegateOutput alongside the error.
      output = { ok: false, data: error.data, error: error.message }
    } else {
      output = { ok: false, error: error instanceof Error ? error.message : String(error) }
    }
  }
  return {
    structuredContent: output,
    content: [{ type: "text" as const, text: JSON.stringify(output) }],
    isError: !output.ok,
  }
}

function statusData(snapshot: DetectionResult, depth: number, maxDepth: number): StatusOutput {
  return statusOutputSchema.parse({
    ok: snapshot.detected.length > 0,
    harnesses: snapshot.detected.map((entry) => ({
      id: entry.spec.id,
      executable: entry.executable,
      version: entry.version,
      readiness: entry.readiness,
      reason: entry.reason,
      models: entry.spec.id === "opencode" ? (entry.modelHints ?? []) : [],
      modelHintsState:
        entry.spec.id === "opencode" ? (entry.modelHintsState ?? "unknown") : "not_applicable",
      modelListing: supportsModelListing(entry.spec.id) ? "supported" : "unsupported",
      modelSupported: entry.spec.modelSupported,
      depth: depth + 1,
    })),
    unsupported: snapshot.unavailable.map((entry) => ({
      id: entry.id,
      executable: entry.executable,
      readiness: entry.readiness,
      reason: entry.reason,
    })),
    maxDepth,
    depth,
  })
}
