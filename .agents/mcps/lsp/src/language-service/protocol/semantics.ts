/** Pure helpers: capability checks, request builders, position math and digest normalizers. */

export interface Position0 {
  line: number
  character: number
}

export const caps = {
  definition: 10,
  references: 100,
  symbols: 200,
  workspaceSymbols: 50,
  diagnostics: 100,
  hover: 1000,
  preview: 120,
  message: 300,
  augmentFiles: 30,
  augmentSymbolsPerFile: 500,
  augmentWarnings: 20,
  referenceGroups: 20,
  referenceGroupsChars: 6000,
  symbolBodyChars: 8000,
  symbolBodiesChars: 16000,
  outlineLines: 80,
  outlineChars: 1800,
}

const SYMBOL_KINDS: Record<number, string> = {
  1: "File",
  2: "Module",
  3: "Namespace",
  4: "Package",
  5: "Class",
  6: "Method",
  7: "Property",
  8: "Field",
  9: "Constructor",
  10: "Enum",
  11: "Interface",
  12: "Function",
  13: "Variable",
  14: "Constant",
  15: "String",
  16: "Number",
  17: "Boolean",
  18: "Array",
  19: "Object",
  20: "Key",
  21: "Null",
  22: "EnumMember",
  23: "Struct",
  24: "Event",
  25: "Operator",
  26: "TypeParameter",
}

const SEVERITIES: Record<number, string> = {
  1: "Error",
  2: "Warning",
  3: "Information",
  4: "Hint",
}

export function kindName(kind: number): string {
  return SYMBOL_KINDS[kind] ?? "Unknown"
}

export function severityName(severity: number): string {
  return SEVERITIES[severity] ?? "Unknown"
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function position(value: unknown): Position0 | undefined {
  if (!isObject(value)) return undefined
  const { line, character } = value
  if (typeof line !== "number" || typeof character !== "number") return undefined
  return { line, character }
}

/** 1-based display location: `path:line:character`. */
export function locationText(display: string, at: Position0): string {
  return `${display}:${at.line + 1}:${at.character + 1}`
}

/** Converts a UTF-8 byte offset to a 0-based UTF-16 LSP position. */
export function positionAtByteOffset(content: string, byteOffset: number): Position0 {
  const bytes = Buffer.from(content, "utf8")
  if (!Number.isInteger(byteOffset) || byteOffset < 0 || byteOffset > bytes.byteLength)
    throw new Error(`Byte offset ${byteOffset} is out of bounds (${bytes.byteLength} byte file)`)
  const prefix = new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, byteOffset))
  const lines = prefix.split(/\r\n|\n|\r/)
  return { line: lines.length - 1, character: lines[lines.length - 1].length }
}

export function clamp(value: string, limit: number): string {
  return value.length <= limit ? value : value.slice(0, limit)
}

export function trimmed(value: string, limit: number): string {
  return value.length <= limit ? value : `${value.slice(0, limit)} …(truncated)`
}

/** Throws a self-describing error when the server never advertised the provider. */
export function requireCapability(
  capabilities: unknown,
  provider: string,
  method: string,
  server: string,
): void {
  const record = isObject(capabilities) ? capabilities : {}
  if (!record[provider])
    throw new Error(
      `Server '${server}' does not support ${method} (capability ${provider} is missing).`,
    )
}

export function textDocument(uri: string) {
  return { textDocument: { uri } }
}

export function positionParams(uri: string, at: Position0) {
  return { ...textDocument(uri), position: at }
}

export function referencesParams(uri: string, at: Position0, includeDeclaration: boolean) {
  return { ...positionParams(uri, at), context: { includeDeclaration } }
}

export function renameParams(uri: string, at: Position0, newName: string) {
  return { ...positionParams(uri, at), newName }
}

export function formattingParams(uri: string, options: { tabSize: number; insertSpaces: boolean }) {
  return { ...textDocument(uri), options }
}

export interface LeanGoalDigest {
  /** Verbatim $/lean/plainGoal rendered text; null means no goal at the position. */
  rendered: string | null
  /** Verbatim structured goal strings, never trimmed or paraphrased. */
  goals: string[]
}

/** Normalizes $/lean/plainGoal without rewriting its rendered text or goal names. */
export function leanGoalDigest(result: unknown): LeanGoalDigest {
  if (result === null || result === undefined) return { rendered: null, goals: [] }
  if (!isObject(result))
    throw new Error("Invalid $/lean/plainGoal response: expected an object or null")
  if (typeof result.rendered !== "string")
    throw new Error("Invalid $/lean/plainGoal response: missing rendered text")
  if (result.goals === undefined) return { rendered: result.rendered, goals: [] }
  if (!Array.isArray(result.goals) || result.goals.some((goal) => typeof goal !== "string"))
    throw new Error("Invalid $/lean/plainGoal response: goals must be a string array")
  return { rendered: result.rendered, goals: [...(result.goals as string[])] }
}

export interface LocationEntry {
  uri: string
  /** 0-based LSP range start; use locationText for display. */
  start: Position0
}

/** Accepts Location | LocationLink arrays (or a single item) and drops malformed entries. */
export function normalizeLocations(result: unknown): LocationEntry[] {
  const items = Array.isArray(result)
    ? result
    : result === null || result === undefined
      ? []
      : [result]
  const entries: LocationEntry[] = []
  for (const item of items) {
    if (!isObject(item)) continue
    const link = typeof item.targetUri === "string"
    const uri = link ? item.targetUri : typeof item.uri === "string" ? item.uri : undefined
    if (typeof uri !== "string") continue
    const raw = link
      ? (isObject(item.targetSelectionRange) && item.targetSelectionRange) ||
        (isObject(item.targetRange) && item.targetRange) ||
        undefined
      : isObject(item.range) && item.range
        ? item.range
        : undefined
    const start = isObject(raw) ? position(raw.start) : undefined
    if (!start) continue
    entries.push({ uri, start })
  }
  return entries
}

/** Flattens Hover contents (string | {value} | MarkedString[]) to trimmed text. */
export function hoverText(result: unknown): string {
  const source = isObject(result) ? result.contents : result
  const parts: string[] = []
  const push = (value: unknown) => {
    if (typeof value === "string") parts.push(value)
    else if (isObject(value) && typeof value.value === "string") parts.push(value.value)
  }
  if (Array.isArray(source)) for (const item of source) push(item)
  else push(source)
  return trimmed(parts.join("\n").trim(), caps.hover)
}

export interface SymbolEntry {
  kind: string
  name: string
  location: string
  container?: string
  children?: SymbolEntry[]
}

export interface SymbolRange {
  start: Position0
  end: Position0
}

export interface FlattenedSymbol {
  name: string
  kind: string
  symbolKind?: number
  range: SymbolRange
  anchor: Position0
  containers: string[]
  containerKinds: number[]
  depth: number
}

function range(value: unknown): SymbolRange | undefined {
  if (!isObject(value)) return undefined
  const start = position(value.start)
  const end = position(value.end)
  return start && end ? { start, end } : undefined
}

/** Flattens DocumentSymbol[] and SymbolInformation[] while retaining their scope chain. */
export function flattenDocumentSymbols(result: unknown): {
  symbols: FlattenedSymbol[]
} {
  const symbols: FlattenedSymbol[] = []
  const visit = (nodes: unknown[], parents: string[], parentKinds: number[], depth: number) => {
    for (const node of nodes) {
      if (!isObject(node)) continue
      const containingRange =
        range(node.range) ?? (isObject(node.location) ? range(node.location.range) : undefined)
      const anchor = isObject(node.selectionRange)
        ? position(node.selectionRange.start)
        : isObject(node.location) && isObject(node.location.range)
          ? position(node.location.range.start)
          : undefined
      const name = typeof node.name === "string" ? node.name : "<unnamed>"
      const ownContainers =
        typeof node.containerName === "string" && node.containerName.length > 0
          ? [node.containerName]
          : []
      const containers = [...parents, ...ownContainers]
      const containerKinds = [...parentKinds, ...ownContainers.map(() => 0)]
      if (containingRange && anchor) {
        symbols.push({
          name,
          kind: typeof node.kind === "number" ? kindName(node.kind) : "Unknown",
          ...(typeof node.kind === "number" ? { symbolKind: node.kind } : {}),
          range: containingRange,
          anchor,
          containers,
          containerKinds,
          depth,
        })
      }
      if (Array.isArray(node.children))
        visit(
          node.children,
          [...parents, name],
          [...parentKinds, typeof node.kind === "number" ? node.kind : 0],
          depth + 1,
        )
    }
  }
  visit(Array.isArray(result) ? result : [], [], [], 0)
  return { symbols }
}

const OUTLINE_SYMBOL_KINDS = new Set([2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 22, 23])
const OUTLINE_TYPE_CONTAINERS = new Set([5, 11, 23])
const OUTLINE_ROUTINE_KINDS = new Set([6, 9, 12])
const CALLBACK_NAME = /\(.+\)\s*callback$/i
const CALLBACK_LIKE_NAME = /callback|anonymous/i

/** Filters flattened symbols into a bounded, line-oriented navigation outline. */
export function compactSymbolOutline(
  symbols: FlattenedSymbol[],
  depth = 1,
  lineCap = caps.outlineLines,
  charsCap = caps.outlineChars,
): { outline: string[]; totalSymbols: number; truncated: boolean; depth: number } {
  const retained = symbols.filter((symbol) => {
    if (symbol.depth > depth || symbol.symbolKind === undefined) return false
    if (!OUTLINE_SYMBOL_KINDS.has(symbol.symbolKind)) return false
    if (symbol.name.length === 0 || symbol.name === "<unnamed>") return false
    if (CALLBACK_NAME.test(symbol.name)) return false
    if (symbol.name.includes("(") && CALLBACK_LIKE_NAME.test(symbol.name)) return false
    if (symbol.symbolKind === 7) {
      const lastKind = symbol.containerKinds.at(-1)
      if (!symbol.containerKinds.some((kind) => OUTLINE_TYPE_CONTAINERS.has(kind))) return false
      if (lastKind !== undefined && OUTLINE_ROUTINE_KINDS.has(lastKind)) return false
    }
    return true
  })
  const outline: string[] = []
  let bytes = 0
  let truncated = false
  for (let index = 0; index < retained.length; index++) {
    if (outline.length >= lineCap) {
      truncated = true
      break
    }
    const symbol = retained[index]
    if (!symbol) continue
    const endLine =
      symbol.range.end.character === 0 && symbol.range.end.line > symbol.range.start.line
        ? symbol.range.end.line
        : symbol.range.end.line + 1
    const line = `${symbol.anchor.line + 1}-${endLine}:${symbol.anchor.character + 1} ${symbol.kind.toLowerCase()} ${[
      ...symbol.containers,
      symbol.name,
    ].join("/")}`
    const lineBytes = Buffer.byteLength(line, "utf8")
    if (bytes + lineBytes > charsCap) {
      truncated = true
      continue
    }
    outline.push(line)
    bytes += lineBytes
  }
  return { outline, totalSymbols: retained.length, truncated, depth }
}

function comparePosition(left: Position0, right: Position0): number {
  return left.line - right.line || left.character - right.character
}

export function rangeContains(range: SymbolRange, at: Position0): boolean {
  return comparePosition(range.start, at) <= 0 && comparePosition(at, range.end) < 0
}

export function rangeWithin(inner: SymbolRange, outer: SymbolRange): boolean {
  return (
    comparePosition(outer.start, inner.start) <= 0 && comparePosition(inner.end, outer.end) <= 0
  )
}

export const PREFERRED_SYMBOL_KINDS = new Set([2, 5, 6, 9, 10, 11, 12, 23])

export function smallestEnclosing(
  symbols: FlattenedSymbol[],
  line: number,
  character: number,
  preferredKinds: ReadonlySet<number> = PREFERRED_SYMBOL_KINDS,
): FlattenedSymbol | undefined {
  const at = { line, character }
  let selected: FlattenedSymbol | undefined
  let preferred: FlattenedSymbol | undefined
  const smaller = (candidate: FlattenedSymbol, current: FlattenedSymbol | undefined) =>
    current === undefined ||
    (rangeWithin(candidate.range, current.range) &&
      (candidate.depth > current.depth || !rangeWithin(current.range, candidate.range)))
  for (const symbol of symbols) {
    if (!rangeContains(symbol.range, at)) continue
    if (smaller(symbol, selected)) selected = symbol
    if (
      symbol.symbolKind !== undefined &&
      preferredKinds.has(symbol.symbolKind) &&
      smaller(symbol, preferred)
    )
      preferred = symbol
  }
  return preferred ?? selected
}

export interface SymbolAnchor {
  address: string
  name: string
  kind: string
  file: string
  line: number
  character: number
}

/** One 1-based UTF-16 navigation anchor with the opaque scoped address contract. */
export function symbolAnchor(symbol: FlattenedSymbol, file: string): SymbolAnchor {
  const line = symbol.anchor.line + 1
  const character = symbol.anchor.character + 1
  const scope = [...symbol.containers, symbol.name].join("/")
  return {
    address: `${file}:${line}:${character}::${scope}`,
    name: symbol.name,
    kind: symbol.kind,
    file,
    line,
    character,
  }
}

export function enclosingSymbolAnchor(
  symbols: FlattenedSymbol[],
  line: number,
  character: number,
  file: string,
  preferredKinds: ReadonlySet<number> = PREFERRED_SYMBOL_KINDS,
): SymbolAnchor | undefined {
  const symbol = smallestEnclosing(symbols, line, character, preferredKinds)
  return symbol ? symbolAnchor(symbol, file) : undefined
}

export interface ReferenceGroup {
  caller: SymbolAnchor | null
  sites: string[]
}

export interface ReferenceGroupingSite {
  location: string
  caller: SymbolAnchor | null
}

/** Deterministically applies group-count and serialized-character caps to ordered sites. */
export function groupReferenceSites(
  sites: ReferenceGroupingSite[],
  groupCap = caps.referenceGroups,
  charsCap = caps.referenceGroupsChars,
): { groups: ReferenceGroup[]; groupsTotal: number; groupsTruncated: boolean } {
  const keyOf = (caller: SymbolAnchor | null) => caller?.address ?? "\0null"
  const groupsTotal = new Set(sites.map(({ caller }) => keyOf(caller))).size
  const groups: ReferenceGroup[] = []
  const positions = new Map<string, number>()
  let truncated = false
  for (const site of sites) {
    const key = keyOf(site.caller)
    const existing = positions.get(key)
    if (existing === undefined && groups.length >= groupCap) {
      truncated = true
      break
    }
    const next: ReferenceGroup[] = groups.map((group, index) => ({
      caller: group.caller,
      sites: index === existing ? [...group.sites, site.location] : [...group.sites],
    }))
    if (existing === undefined) {
      positions.set(key, groups.length)
      next.push({ caller: site.caller, sites: [site.location] })
    }
    if (JSON.stringify(next).length > charsCap) {
      truncated = true
      if (existing === undefined) positions.delete(key)
      break
    }
    groups.splice(0, groups.length, ...next)
  }
  return { groups, groupsTotal, groupsTruncated: truncated }
}

export type SymbolBodyBudget = { body: string; truncated: boolean } | { skipped: "payload-cap" }

/** Applies the per-symbol and remaining per-digest body-text budgets in UTF-16 units. */
export function boundSymbolBody(
  body: string,
  remaining: number,
  symbolCap = caps.symbolBodyChars,
): SymbolBodyBudget {
  if (remaining <= 0) return { skipped: "payload-cap" }
  const symbolSlice = body.slice(0, symbolCap)
  const fitted = symbolSlice.length > remaining ? symbolSlice.slice(0, remaining) : symbolSlice
  return { body: fitted, truncated: fitted.length < body.length }
}

function symbolFields(
  node: Record<string, unknown>,
  uri: string,
  displayOf: (uri: string) => string,
) {
  const anchor = isObject(node.selectionRange)
    ? position(node.selectionRange.start)
    : isObject(node.location) && isObject(node.location.range)
      ? position(node.location.range.start)
      : undefined
  if (!anchor) return undefined
  const located =
    isObject(node.location) && typeof node.location.uri === "string" ? node.location.uri : uri
  return {
    kind: typeof node.kind === "number" ? kindName(node.kind) : "Unknown",
    name: typeof node.name === "string" ? node.name : "<unnamed>",
    location: locationText(displayOf(located), anchor),
  }
}

/** Hierarchical DocumentSymbol[] | SymbolInformation[] digest with a global entry budget. */
export function symbolDigest(
  result: unknown,
  fallbackUri: string,
  displayOf: (uri: string) => string,
  cap = caps.symbols,
): { symbols: SymbolEntry[]; totalSymbols: number; truncated: boolean } {
  const items = Array.isArray(result) ? result : []
  let total = 0
  const count = (nodes: unknown[]) => {
    for (const node of nodes) {
      if (!isObject(node)) continue
      total += 1
      if (Array.isArray(node.children)) count(node.children)
    }
  }
  count(items)
  let budget = cap
  let built = 0
  const build = (nodes: unknown[]): SymbolEntry[] => {
    const entries: SymbolEntry[] = []
    for (const node of nodes) {
      if (budget <= 0) return entries
      if (!isObject(node)) continue
      const fields = symbolFields(node, fallbackUri, displayOf)
      if (!fields) continue
      budget -= 1
      built += 1
      const entry: SymbolEntry = fields
      if (typeof node.containerName === "string") entry.container = node.containerName
      if (Array.isArray(node.children) && node.children.length > 0) {
        const children = build(node.children)
        if (children.length > 0) entry.children = children
      }
      entries.push(entry)
    }
    return entries
  }
  const symbols = build(items)
  return { symbols, totalSymbols: total, truncated: total > built }
}

/** WorkspaceSymbol[] digest; entries may carry only a bare {uri}. */
export function workspaceSymbolDigest(
  result: unknown,
  displayOf: (uri: string) => string,
  cap = caps.workspaceSymbols,
): { symbols: SymbolEntry[]; totalSymbols: number; truncated: boolean } {
  const items = Array.isArray(result) ? result : []
  const total = items.length
  let built = 0
  const symbols: SymbolEntry[] = []
  for (const node of items) {
    if (symbols.length >= cap) break
    if (!isObject(node)) continue
    if (typeof node.location !== "object" || node.location === null) continue
    const location = node.location
    if (!isObject(location) || typeof location.uri !== "string") continue
    const at = isObject(location.range) ? position(location.range.start) : undefined
    const entry: SymbolEntry = {
      kind: typeof node.kind === "number" ? kindName(node.kind) : "Unknown",
      name: typeof node.name === "string" ? node.name : "<unnamed>",
      location: at ? locationText(displayOf(location.uri), at) : displayOf(location.uri),
    }
    if (typeof node.containerName === "string") entry.container = node.containerName
    symbols.push(entry)
    built += 1
  }
  return { symbols, totalSymbols: total, truncated: total > built }
}

export interface DiagnosticEntry {
  location: string
  severity: string
  message: string
  source?: string
  code?: string | number
}

/** Diagnostics list digest for one document. */
export function diagnosticsDigest(
  uri: string,
  result: unknown,
  displayOf: (uri: string) => string,
  cap = caps.diagnostics,
): { diagnostics: DiagnosticEntry[]; totalDiagnostics: number; truncated: boolean } {
  const items = Array.isArray(result) ? result : []
  const total = items.length
  const name = displayOf(uri)
  const diagnostics: DiagnosticEntry[] = []
  for (const item of items) {
    if (diagnostics.length >= cap) break
    if (!isObject(item)) continue
    const at = isObject(item.range) ? position(item.range.start) : undefined
    if (!at) continue
    const entry: DiagnosticEntry = {
      location: locationText(name, at),
      severity: typeof item.severity === "number" ? severityName(item.severity) : "Unknown",
      message: trimmed(typeof item.message === "string" ? item.message : "", caps.message),
    }
    if (typeof item.source === "string") entry.source = item.source
    if (typeof item.code === "string" || typeof item.code === "number") entry.code = item.code
    diagnostics.push(entry)
  }
  return { diagnostics, totalDiagnostics: total, truncated: total > diagnostics.length }
}
