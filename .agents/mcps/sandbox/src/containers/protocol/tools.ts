/** Container MCP instructions, owner binding and failure envelopes over the shared lease manager. */
import { z } from "zod@4"
import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import type { TraceReference } from "../../execution/contracts.ts"
import { preserveFailure } from "../../execution/diagnostics.ts"
import {
  acquireSchema,
  type ExecResult,
  execSchema,
  type Owner,
  tokenSchema,
} from "../contracts.ts"
import type { ContainerManager } from "../manager.ts"

export const CONTAINER_INSTRUCTIONS =
  "Use container_acquire → container_exec/container_release for runtimes or scratch. Omit mounts to expose no host files; binds default read-only. " +
  "exec refreshes expiry; reacquire after expiry. Defaults: non-root, bounded scratch, no workload network. Pulls use host network. Approval is required for higher budgets, writable host files, or workload network."

const outputSchema = {
  ok: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
  tracePath: z.string().nullable().optional(),
  traceError: z.string().optional(),
}
async function respond(operation: string, action: () => Promise<unknown>) {
  let output: { ok: boolean; data?: unknown; error?: string } & Partial<TraceReference>
  try {
    const data = await action()
    output = { ok: true, data }
    if (data && typeof data === "object" && "exitCode" in data) {
      const result = data as ExecResult
      if (result.tracePath !== undefined) output.tracePath = result.tracePath
      if (result.traceError !== undefined) output.traceError = result.traceError
      if (result.exitCode !== 0 || result.termination !== "exited" || result.error) {
        output.ok = false
        output.error =
          result.error ??
          `Command ${result.termination}; exit code ${result.exitCode ?? "unavailable"}. Inspect preserved streams.`
      }
    }
  } catch (error) {
    output = {
      ok: false,
      // Manager errors expose fixed public messages; raw runtime exceptions are in their causes only.
      error:
        error instanceof Error
          ? error.message
          : "Sandbox operation failed; inspect the private trace.",
      ...preserveFailure(operation, error),
    }
  }
  return {
    structuredContent: output,
    content: [{ type: "text" as const, text: JSON.stringify(output) }],
    isError: !output.ok,
  }
}

export function registerContainerTools(
  server: McpServer,
  manager: ContainerManager,
  instance: string,
): void {
  function owner(context: { _meta?: Record<string, unknown> }): Owner {
    const session = context._meta?.["ai.opencode/sessionID"]
    return {
      session: typeof session === "string" && session.length ? session : `transport:${instance}`,
    }
  }
  server.registerTool(
    "container_acquire",
    {
      description:
        "Acquire isolated Linux runtime; returns handle. Defaults: writable scratch, no mounts/network, non-root.",
      inputSchema: acquireSchema.shape,
      outputSchema,
    },
    (input, context) =>
      respond("container_acquire", () =>
        manager.acquire(acquireSchema.parse(input), owner(context)),
      ),
  )
  server.registerTool(
    "container_exec",
    {
      description:
        "Execute by handle; refreshes expiry. Timeout/capture failure destroys it; reacquire if expired.",
      inputSchema: execSchema.shape,
      outputSchema,
    },
    (input, context) =>
      respond("container_exec", () => manager.exec(execSchema.parse(input), owner(context))),
  )
  server.registerTool(
    "container_release",
    {
      description: "Release owned container; idempotent after expiry.",
      inputSchema: { container: tokenSchema },
      outputSchema,
    },
    ({ container }, context) =>
      respond("container_release", () => manager.release(container, owner(context))),
  )
}
