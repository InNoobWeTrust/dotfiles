import { z } from "zod@4"
import { realpath } from "node:fs/promises"
import { homedir } from "node:os"
import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import { caps, workspaceSymbolDigest } from "../../language-service/protocol/semantics.ts"
import { absoluteFromUri, displayPathCompact, within } from "../../workspace/paths.ts"
import {
  badArgumentError,
  error,
  lspFailure,
  providerResult,
  readOnly,
  result,
  type ToolContext,
  validateTarget,
} from "./context.ts"

function relevanceTier(item: unknown, query: string): number {
  if (typeof item !== "object" || item === null || Array.isArray(item)) return 4
  const name = (item as Record<string, unknown>).name
  if (typeof name !== "string") return 4
  const candidate = name.toLowerCase()
  const needle = query.toLowerCase()
  if (candidate === needle) return 0
  if (candidate.startsWith(needle)) return 1
  if (candidate.includes(needle)) return 2
  let cursor = 0
  for (const char of candidate) {
    if (char === needle[cursor]) cursor += 1
    if (cursor === needle.length) return 3
  }
  return 4
}

function stableRank(items: unknown[], query: string): unknown[] {
  return items
    .map((item, index) => ({ item, index, tier: relevanceTier(item, query) }))
    .sort((left, right) => left.tier - right.tier || left.index - right.index)
    .map(({ item }) => item)
}

function fileAbsolute(item: unknown): string | undefined {
  if (typeof item !== "object" || item === null || Array.isArray(item)) return undefined
  const location = (item as Record<string, unknown>).location
  if (typeof location !== "object" || location === null || Array.isArray(location)) return undefined
  const uri = (location as Record<string, unknown>).uri
  return typeof uri === "string" ? absoluteFromUri(uri) : undefined
}

function stablePartition(items: unknown[], root: string): unknown[] {
  const inRoot: unknown[] = []
  const external: unknown[] = []
  const malformed: unknown[] = []
  for (const item of items) {
    const absolute = fileAbsolute(item)
    if (absolute === undefined) malformed.push(item)
    else if (within(root, absolute)) inRoot.push(item)
    else external.push(item)
  }
  return [...inRoot, ...external, ...malformed]
}

export function registerWorkspaceSymbolsTool(server: McpServer, context: ToolContext) {
  server.registerTool(
    "workspace_symbols",
    {
      description:
        "Read-only workspace symbol query. Server-matched names are ranked lowercased exact/prefix/substring/case-insensitive subsequence/rest, stable within tiers. Default excludes out-of-root/malformed URIs from totals; include_external=true keeps all, ordered in-root, resolvable external, malformed, with home-relative/basename compact paths. Returns one provider compact digest; file/server selects it.",
      inputSchema: {
        query: z.string().min(1).describe("Query text, e.g. a symbol name or prefix."),
        include_external: z
          .boolean()
          .default(false)
          .describe("Include server items outside the canonical workspace root; default false."),
        file: z
          .string()
          .min(1)
          .optional()
          .describe("Optional workspace file hint; also starts/syncs that server."),
        server: z.string().min(1).optional().describe("Optional installed recipe ID to force."),
      },
      annotations: readOnly,
    },
    async ({ query, file: target, server: serverId, include_external: includeExternal }) => {
      if (target !== undefined) {
        try {
          await validateTarget(context.cwd, target)
        } catch (cause) {
          return error(cause)
        }
      }
      try {
        const found = await context.sessions.workspaceSymbols({
          query,
          file: target,
          server: serverId,
        })
        const root = await context.sessions.root()
        const ranked = Array.isArray(found.items) ? stableRank(found.items, query) : found.items
        const items = Array.isArray(ranked)
          ? includeExternal
            ? stablePartition(ranked, root)
            : ranked.filter((item) => {
                const absolute = fileAbsolute(item)
                return absolute !== undefined && within(root, absolute)
              })
          : ranked
        const homePath = process.env.HOME ?? homedir()
        const home = await realpath(homePath).catch(() => homePath)
        const digest = workspaceSymbolDigest(
          items,
          (uri) => {
            const absolute = absoluteFromUri(uri)
            return absolute === undefined ? uri : displayPathCompact(root, absolute, home)
          },
          caps.workspaceSymbols,
        )
        return result([providerResult(found.session.recipeId, digest, "pull")])
      } catch (cause) {
        if (badArgumentError(cause)) return error(cause)
        return result([lspFailure(cause)])
      }
    },
  )
}
