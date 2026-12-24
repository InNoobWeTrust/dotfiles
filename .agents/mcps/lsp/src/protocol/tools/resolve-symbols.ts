import { z } from "zod@4"
import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import {
  caps,
  enclosingSymbolAnchor,
  flattenDocumentSymbols,
  groupReferenceSites,
  type LocationEntry,
  normalizeLocations,
  positionParams,
  referencesParams,
  requireCapability,
  textDocument,
} from "../../language-service/protocol/semantics.ts"
import type { AcquiredSession } from "../../language-service/sessions.ts"
import { toLspPosition } from "../../workspace/edits.ts"
import { absoluteFromUri, resolveWorkspacePath, within } from "../../workspace/paths.ts"
import {
  causeText,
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

interface Entry {
  file: string
  line: number
  character: number
}

interface ValidatedEntry {
  entry: Entry
  path: string
  position: { line: number; character: number }
}

type SymbolLookup =
  | { ok: true; symbols: ReturnType<typeof flattenDocumentSymbols>["symbols"]; display: string }
  | { ok: false }

interface ReferenceSite {
  entry: LocationEntry
  location: string
  targetUri?: string
}

async function groupedReferences(
  context: ToolContext,
  root: string,
  found: LocationEntry[],
  locations: Array<{ location: string }>,
  cache: Map<string, Promise<SymbolLookup>>,
) {
  if (locations.length === 0) return undefined
  const targets = new Map<string, Awaited<ReturnType<typeof resolveWorkspacePath>>>()
  const sites: ReferenceSite[] = []
  for (let index = 0; index < Math.min(found.length, caps.references); index++) {
    const entry = found[index]
    const location = locations[index]?.location
    if (!entry || !location) continue
    const absolute = absoluteFromUri(entry.uri)
    if (absolute === undefined || !within(root, absolute)) {
      sites.push({ entry, location })
      continue
    }
    let target: Awaited<ReturnType<typeof resolveWorkspacePath>>
    try {
      target = await resolveWorkspacePath(root, absolute)
    } catch (cause) {
      if (causeText(cause).includes("Path escapes the workspace")) {
        sites.push({ entry, location })
        continue
      }
      return undefined
    }
    targets.set(target.uri, target)
    if (targets.size > caps.augmentFiles) return undefined
    sites.push({ entry, location, targetUri: target.uri })
  }

  for (const target of targets.values()) {
    let pending = cache.get(target.uri)
    if (!pending) {
      pending = (async (): Promise<SymbolLookup> => {
        try {
          const acquired = await context.sessions.acquire(target.path)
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
          if (flattened.symbols.length > caps.augmentSymbolsPerFile) return { ok: false }
          return { ok: true, symbols: flattened.symbols, display: acquired.file.display }
        } catch {
          return { ok: false }
        }
      })()
      cache.set(target.uri, pending)
    }
    if (!(await pending).ok) return undefined
  }

  const groupedSites = []
  for (const site of sites) {
    if (!site.targetUri) {
      groupedSites.push({ location: site.location, caller: null })
      continue
    }
    const loaded = await cache.get(site.targetUri)
    if (!loaded?.ok) return undefined
    groupedSites.push({
      location: site.location,
      caller:
        enclosingSymbolAnchor(
          loaded.symbols,
          site.entry.start.line,
          site.entry.start.character,
          loaded.display,
        ) ?? null,
    })
  }
  return groupReferenceSites(groupedSites)
}

export function registerResolveSymbolsTool(server: McpServer, context: ToolContext) {
  server.registerTool(
    "resolve_symbols",
    {
      description:
        "Read-only ordered definition/reference batch for 1-10 1-based UTF-16 positions, validated before provider work. Each row echoes only entry as request identity; provider failures stay per-entry, and success has only definition/references. Add bounded grouped caller references only when all lookups fit; otherwise flat locations remain primary (empty, no provider, acquire/read or documentSymbol failure, >30 files, >500 symbols).",
      inputSchema: {
        entries: z.array(z.object(positionShape)).min(1).max(10),
      },
      annotations: readOnly,
    },
    async ({ entries }) => {
      const validated: ValidatedEntry[] = []
      try {
        for (let index = 0; index < entries.length; index++) {
          const entry = entries[index]
          try {
            const target = await validateTarget(context.cwd, entry.file)
            validated.push({
              entry,
              path: target.path,
              position: toLspPosition(target.content, entry),
            })
          } catch (cause) {
            throw new Error(`Invalid entry at index ${index}: ${causeText(cause)}`)
          }
        }
      } catch (cause) {
        return error(cause)
      }

      const acquiredByFile = new Map<string, Promise<AcquiredSession>>()
      const symbolCache = new Map<string, Promise<SymbolLookup>>()
      const acquire = (item: ValidatedEntry) => {
        let acquired = acquiredByFile.get(item.path)
        if (!acquired) {
          acquired = context.sessions.acquire(item.entry.file)
          acquiredByFile.set(item.path, acquired)
        }
        return acquired
      }
      const rows = []
      for (const item of validated) {
        const { entry, position } = item
        let acquired: AcquiredSession
        try {
          acquired = await acquire(item)
        } catch (cause) {
          rows.push({ ...lspFailure(cause), entry })
          continue
        }
        try {
          requireCapability(
            acquired.session.client.capabilities,
            "definitionProvider",
            "textDocument/definition",
            acquired.session.name,
          )
          requireCapability(
            acquired.session.client.capabilities,
            "referencesProvider",
            "textDocument/references",
            acquired.session.name,
          )
          const [definitionResult, referencesResult] = await Promise.all([
            acquired.session.client.call(
              "textDocument/definition",
              positionParams(acquired.file.uri, position),
            ),
            acquired.session.client.call(
              "textDocument/references",
              referencesParams(acquired.file.uri, position, true),
            ),
          ])
          const definitionLocations = normalizeLocations(definitionResult)
          const referenceLocations = normalizeLocations(referencesResult)
          const definition = await locationDigest(
            acquired.file.root,
            definitionLocations,
            caps.definition,
          )
          const references = await locationDigest(
            acquired.file.root,
            referenceLocations,
            caps.references,
          )
          const grouped = await groupedReferences(
            context,
            acquired.file.root,
            referenceLocations,
            references.locations,
            symbolCache,
          ).catch(() => undefined)
          rows.push({
            ...providerResult(
              acquired.session.recipeId,
              {
                definition,
                references: grouped ? { ...references, ...grouped } : references,
              },
              "pull",
            ),
            entry,
          })
        } catch (cause) {
          rows.push({ ...providerFailure(acquired.session.recipeId, cause), entry })
        }
      }
      return result(rows)
    },
  )
}
