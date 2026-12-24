import { z } from "zod@4"
import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import type { SymbolAnchor } from "../../language-service/protocol/semantics.ts"
import {
  caps,
  flattenDocumentSymbols,
  positionAtByteOffset,
  rangeWithin,
  requireCapability,
  smallestEnclosing,
  symbolAnchor,
  textDocument,
} from "../../language-service/protocol/semantics.ts"
import { astGrepInput } from "../../syntax-search/ast-grep.ts"
import { causeText, error, readOnly, result, type ToolContext } from "./context.ts"

function appendWarning(warnings: string[], message: string) {
  if (warnings.length < caps.augmentWarnings) warnings.push(message)
}

export function registerAstGrepSearchTool(server: McpServer, context: ToolContext) {
  server.registerTool(
    "ast_grep_search",
    {
      description:
        "Preferred over plain grep: read-only polyglot syntax search via ast-grep >=0.51 (never sg), not semantic rename. Explicit workspace paths; exactly one pattern or kind. Matches use workspace-relative files (also symbol.address), omit charCount, retain text/language/ranges/metadata/replacement fields, with 1-based lines, native 0-based columns and authoritative byte offsets. Never edits. symbol_ids is default-on: whole-match-contained 1-based UTF-16 LSP anchors plus non-fatal symbolWarnings; false gives plain output and no LSP. Reports availability/version errors. 30s/4MiB stdout/64KiB stderr; FIFO queue: one active plus four pending.",
      inputSchema: {
        ...astGrepInput,
        symbol_ids: z
          .boolean()
          .default(true)
          .describe("Default-on per-match LSP symbol IDs; set false for plain output with no LSP."),
      },
      annotations: readOnly,
    },
    async ({ symbol_ids, ...input }) => {
      try {
        const found = await context.astGrep.search(input)
        if (!symbol_ids) return result(found)

        const matches: Array<(typeof found.matches)[number] & { symbol?: SymbolAnchor }> =
          found.matches.map((match) => ({ ...match }))
        const grouped = new Map<string, number[]>()
        for (let index = 0; index < matches.length; index++) {
          const file = matches[index].file
          const indices = grouped.get(file) ?? []
          indices.push(index)
          grouped.set(file, indices)
        }
        const symbolWarnings: string[] = []
        let fileIndex = 0
        for (const [file, indices] of grouped) {
          if (fileIndex++ >= caps.augmentFiles) {
            appendWarning(symbolWarnings, `${file}: symbol lookup skipped; file cap reached`)
            continue
          }
          try {
            const acquired = await context.sessions.acquire(file)
            requireCapability(
              acquired.session.client.capabilities,
              "documentSymbolProvider",
              "textDocument/documentSymbol",
              acquired.session.name,
            )
            const flattened = flattenDocumentSymbols(
              await acquired.session.client.call(
                "textDocument/documentSymbol",
                textDocument(acquired.file.uri),
              ),
            )
            if (flattened.symbols.length > caps.augmentSymbolsPerFile) {
              appendWarning(
                symbolWarnings,
                `${file}: symbol lookup skipped; ${flattened.symbols.length} symbols exceed cap ${caps.augmentSymbolsPerFile}`,
              )
              continue
            }
            for (const index of indices) {
              const match = matches[index]
              const start = positionAtByteOffset(acquired.content, match.range.byteOffset.start)
              const end = positionAtByteOffset(acquired.content, match.range.byteOffset.end)
              const symbol = smallestEnclosing(flattened.symbols, start.line, start.character)
              if (symbol && rangeWithin({ start, end }, symbol.range))
                match.symbol = symbolAnchor(symbol, acquired.file.display)
            }
          } catch (cause) {
            for (const index of indices) delete matches[index].symbol
            appendWarning(symbolWarnings, `${file}: ${causeText(cause)}`)
          }
        }
        return result({ ...found, matches, symbolWarnings })
      } catch (cause) {
        return error(cause)
      }
    },
  )
}
