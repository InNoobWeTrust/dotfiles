import { z } from "zod@4"
import { readFile } from "node:fs/promises"
import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import {
  boundSymbolBody,
  caps,
  flattenDocumentSymbols,
  type LocationEntry,
  normalizeLocations,
  positionParams,
  requireCapability,
  smallestEnclosing,
  symbolAnchor,
  textDocument,
} from "../../language-service/protocol/semantics.ts"
import type { AcquiredSession } from "../../language-service/sessions.ts"
import { sliceTextRange, toLspPosition } from "../../workspace/edits.ts"
import { absoluteFromUri, resolveWorkspacePath, within } from "../../workspace/paths.ts"
import {
  error,
  locationDigest,
  lspFailure,
  positionShape,
  providerFailure,
  providerResult,
  readOnly,
  result,
  type ToolContext,
  validateTarget,
} from "./context.ts"

type BodySkip =
  | "outside-workspace"
  | "no-provider"
  | "lookup-failed"
  | "no-enclosing-symbol"
  | "malformed-range"
  | "payload-cap"

type BodyLookup =
  | {
      kind: "ok"
      acquired: AcquiredSession
      symbols: ReturnType<typeof flattenDocumentSymbols>["symbols"]
    }
  | { kind: "no-provider" }
  | { kind: "lookup-failed" }

async function definitionBodies(
  context: ToolContext,
  root: string,
  found: LocationEntry[],
): Promise<unknown[]> {
  const cache = new Map<string, Promise<BodyLookup>>()
  const bodies: unknown[] = []
  let remaining = caps.symbolBodiesChars

  for (let index = 0; index < Math.min(found.length, caps.definition); index++) {
    const entry = found[index]
    if (!entry) continue
    if (remaining <= 0) {
      bodies.push({ skipped: "payload-cap" satisfies BodySkip })
      continue
    }

    const absolute = absoluteFromUri(entry.uri)
    if (absolute === undefined || !within(root, absolute)) {
      bodies.push({ skipped: "outside-workspace" satisfies BodySkip })
      continue
    }

    let target: Awaited<ReturnType<typeof resolveWorkspacePath>>
    try {
      target = await resolveWorkspacePath(root, absolute)
    } catch {
      bodies.push({ skipped: "outside-workspace" satisfies BodySkip })
      continue
    }
    try {
      await readFile(target.path, "utf8")
    } catch {
      bodies.push({ skipped: "lookup-failed" satisfies BodySkip })
      continue
    }

    let lookup = cache.get(target.uri)
    if (!lookup) {
      lookup = (async (): Promise<BodyLookup> => {
        let acquired: AcquiredSession
        try {
          acquired = await context.sessions.acquire(target.path)
        } catch {
          return { kind: "lookup-failed" }
        }
        try {
          requireCapability(
            acquired.session.client.capabilities,
            "documentSymbolProvider",
            "textDocument/documentSymbol",
            acquired.session.name,
          )
        } catch {
          return { kind: "no-provider" }
        }
        try {
          const flattened = flattenDocumentSymbols(
            await acquired.session.client.call(
              "textDocument/documentSymbol",
              textDocument(acquired.file.uri),
            ),
          )
          if (flattened.symbols.length > caps.augmentSymbolsPerFile)
            return { kind: "lookup-failed" }
          return { kind: "ok", acquired, symbols: flattened.symbols }
        } catch {
          return { kind: "lookup-failed" }
        }
      })()
      cache.set(target.uri, lookup)
    }

    const loaded = await lookup
    if (loaded.kind !== "ok") {
      bodies.push({ skipped: loaded.kind satisfies BodySkip })
      continue
    }
    const symbol = smallestEnclosing(loaded.symbols, entry.start.line, entry.start.character)
    if (!symbol) {
      bodies.push({ skipped: "no-enclosing-symbol" satisfies BodySkip })
      continue
    }
    try {
      const sliced = sliceTextRange(loaded.acquired.content, symbol.range)
      const fitted = boundSymbolBody(sliced.body, remaining)
      if ("body" in fitted) {
        remaining -= fitted.body.length
        const anchor = symbolAnchor(symbol, loaded.acquired.file.display)
        bodies.push({
          anchor: anchor.address,
          startLine: sliced.startLine,
          endLine: sliced.endLine,
          body: fitted.body,
          truncated: fitted.truncated,
        })
      }
    } catch {
      bodies.push({ skipped: "malformed-range" satisfies BodySkip })
    }
  }
  return bodies
}

export function registerDefinitionTool(server: McpServer, context: ToolContext) {
  server.registerTool(
    "definition",
    {
      description:
        "Go-to-definition at a 1-based UTF-16 position. Omitted/false keeps legacy {location, preview?} rows with no bodies and no document-symbol lookup. True removes location previews and returns aligned bounded verbatim bodies as {anchor,startLine,endLine,body,truncated}; non-fatal {skipped} entries cover non-enrichable targets. Empty definitions keep bodies:[] and a note. One provider array; 10-definition, 8,000/16,000-character caps.",
      inputSchema: {
        ...positionShape,
        include_body: z
          .boolean()
          .default(false)
          .describe("Include bounded verbatim enclosing-symbol bodies; default false."),
      },
      annotations: readOnly,
    },
    async ({ file: target, line, character, include_body }) => {
      try {
        const validated = await validateTarget(context.cwd, target)
        toLspPosition(validated.content, { line, character })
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
          "definitionProvider",
          "textDocument/definition",
          acquired.session.name,
        )
        const position = toLspPosition(acquired.content, { line, character })
        const found = normalizeLocations(
          await acquired.session.client.call(
            "textDocument/definition",
            positionParams(acquired.file.uri, position),
          ),
        )
        const digest = await locationDigest(acquired.file.root, found, caps.definition)
        const locations = include_body
          ? digest.locations.map(({ location }) => ({ location }))
          : digest.locations
        const data = { ...digest, locations }
        const bodies = include_body
          ? await definitionBodies(context, acquired.file.root, found)
          : undefined
        return result([
          providerResult(
            acquired.session.recipeId,
            found.length === 0
              ? {
                  ...data,
                  ...(bodies ? { bodies } : {}),
                  note: "No definition found at this position.",
                }
              : bodies
                ? { ...data, bodies }
                : digest,
            "pull",
          ),
        ])
      } catch (cause) {
        return result([providerFailure(acquired.session.recipeId, cause)])
      }
    },
  )
}
