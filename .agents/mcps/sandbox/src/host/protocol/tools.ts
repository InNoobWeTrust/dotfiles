#!/usr/bin/env -S bun

/**
 * Host MCP instructions and registration; workdir/launch/process effects live below this protocol boundary.
 * Both expose host files for reading; this is not a clean hostile-code environment.
 * Exposes mode-specific tools across MCP-compatible AI agent harnesses:
 * Claude Code, OpenAI Codex, Google Antigravity (AGY), OpenCode, Cursor, and Kilo.
 */

import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import type { CallToolResult } from "@modelcontextprotocol/sdk@1/types.js"
import { executeSandbox } from "../launch/execute.ts"
import { resolveWorkdir } from "../launch/workdir.ts"
import {
  defaultLimits,
  inputSchema,
  limitsSchema,
  outputSchema,
  type ResourceLimits,
  type SandboxMode,
  type SandboxOutput,
} from "./contracts.ts"

export const hostInstructions =
  "Choose host mode: sandbox_pure is offline read-only; sandbox_ro is authorized network reads; sandbox_rw is authorized workspace writes plus network. " +
  "command runs synchronously in a non-login shell with optional absolute workdir; require explicit workdir when roots are multiple, unusable, or uncertain. Use $TMPDIR for scratch. " +
  "Budgets apply per call; investigate denials, never bypass isolation, and obtain human permission before raising limits. Authorization belongs to the caller, not the MCP. " +
  "Host files/environment remain readable: never expose secrets or assume hostile-code isolation. Native read/edit tools do not need wrapping. Full streams stay in private cache; responses contain bounded previews and paths."

const tools: { name: string; mode: SandboxMode; description: string }[] = [
  {
    name: "sandbox_ro",
    mode: "ro",
    description: "Authorized networked reads on host/workspace; bounded command execution.",
  },
  {
    name: "sandbox_pure",
    mode: "pure",
    description: "Offline read-only host/workspace checks; no network access.",
  },
  {
    name: "sandbox_rw",
    mode: "rw",
    description: "Authorized host/workspace writes plus network; workdir becomes writable.",
  },
]

export function registerHostTools(server: McpServer): void {
  for (const { name, mode, description } of tools) {
    server.registerTool(
      name,
      {
        description,
        inputSchema,
        outputSchema,
      },
      async ({ command, workdir, limits: overrides }): Promise<CallToolResult> => {
        let output: SandboxOutput
        let cwd: string | null = null
        let source: string | null = null
        let limits: ResourceLimits | undefined
        try {
          limits = limitsSchema.parse({ ...defaultLimits, ...overrides })
          const resolved = await resolveWorkdir(server, workdir)
          cwd = resolved.cwd
          source = resolved.source
          const result = await executeSandbox(command, mode, cwd, limits)
          output = { ...result, workdir: cwd, workdirSource: source }
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : String(err)
          output = {
            exitCode: null,
            stdoutPath: null,
            stderrPath: null,
            stdoutBytes: 0,
            stderrBytes: 0,
            stdout: "",
            stderr: "",
            workdir: cwd,
            workdirSource: source,
            error: `Sandbox request failed: ${message}. No command executed.`,
            ...(limits ? { limits } : {}),
            limitsApplied: false,
            termination: "setup_error",
          }
        }
        return {
          structuredContent: output,
          // MCP recommends serialized JSON for clients without structured output support.
          content: [{ type: "text", text: JSON.stringify(output) }],
          isError:
            output.exitCode !== 0 || output.error !== undefined || output.termination === "timeout",
        }
      },
    )
  }
}
