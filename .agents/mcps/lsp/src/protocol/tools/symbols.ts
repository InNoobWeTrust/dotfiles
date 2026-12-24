import { z } from "zod@4"
import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import {
  caps,
  compactSymbolOutline,
  flattenDocumentSymbols,
  requireCapability,
  symbolDigest,
} from "../../language-service/protocol/semantics.ts"
import type { AcquiredSession } from "../../language-service/sessions.ts"
import { displayUri } from "../../workspace/paths.ts"
import {
  error,
  fileShape,
  lspFailure,
  providerFailure,
  providerResult,
  readOnly,
  result,
  type ToolContext,
  validateTarget,
} from "./context.ts"

export function registerSymbolsTool(server: McpServer, context: ToolContext) {
  server.registerTool(
    "symbols",
    {
      description:
        "Read-only compact outline: startLine-endLine:column, lowercase kind and /-scoped name; anchors are 1-based UTF-16 and ends inclusive. Use an anchor with definition(...,include_body:true) for a bounded body. Default depth 1 (0..3), excluding locals/callback noise; includeLocals=true ignores depth and returns the legacy hierarchical 200-symbol digest.",
      inputSchema: {
        ...fileShape,
        depth: z
          .number()
          .int()
          .min(0)
          .max(3)
          .default(1)
          .describe("Maximum retained symbol depth; 0 is top-level and 1 is a direct child."),
        includeLocals: z
          .boolean()
          .default(false)
          .describe("Return the legacy full hierarchical digest; ignores depth."),
      },
      annotations: readOnly,
    },
    async ({ file: target, depth, includeLocals }) => {
      try {
        await validateTarget(context.cwd, target)
      } catch (cause) {
        return error(cause)
      }
      let acquired: AcquiredSession
      try {
        acquired = await context.sessions.acquire(target)
      } catch (cause) {
        return result([lspFailure(cause)])
      }
      try {
        requireCapability(
          acquired.session.client.capabilities,
          "documentSymbolProvider",
          "textDocument/documentSymbol",
          acquired.session.name,
        )
        const found = await acquired.session.client.call("textDocument/documentSymbol", {
          textDocument: { uri: acquired.file.uri },
        })
        const digest = includeLocals
          ? symbolDigest(
              found,
              acquired.file.uri,
              (uri) => displayUri(acquired.file.root, uri),
              caps.symbols,
            )
          : compactSymbolOutline(flattenDocumentSymbols(found).symbols, depth)
        return result([providerResult(acquired.session.recipeId, digest, "pull")])
      } catch (cause) {
        return result([providerFailure(acquired.session.recipeId, cause)])
      }
    },
  )
}
