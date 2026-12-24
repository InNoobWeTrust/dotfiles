---
audience: LSP MCP product owner and maintainers
purpose: Record the approved LSP-07 compact navigation change, its measured context baseline, design contract and verification plan
---

# LSP-07 — Compact navigation for lower context cost

On 2026-12-24 the owner ran `opencode service restart` and requested a repeat context-efficiency implementation/review loop. The compact navigation and relative-match capabilities are implemented and verified; the owner closed all LSP MCP tasks on 2026-12-25.

The stack is unchanged: Bun, TypeScript, zod, the MCP SDK, the ast-grep CLI and the existing LSP client. No new dependencies are approved. The 12-tool surface is unchanged. The existing layout stays: one tool per file under `src/protocol/tools/`, pure helpers in `src/language-service/protocol/semantics.ts`, and the ast-grep adapter in `src/syntax-search/ast-grep.ts`.

## Measured baseline

Evidence was measured from the live MCP server for one focused question on the bounded queue in `src/syntax-search/ast-grep.ts` (268 lines pre-change):

| Call | Live result | Plain-text comparison |
| --- | --- | --- |
| `symbols` | 14,372 bytes, 111 symbols, `truncated: false`, dominated by anonymous callbacks (`"wait.then() callback"`), locals (`"key"`, `"running"`, `"child"`) and Zod properties; spilled to disk as one minified JSON line in AGY Gemini | `rg -n "class AstGrep\|enqueue\|close"` = 434 bytes (33× smaller) |
| `definition` | 257 bytes | `rg -n "enqueue"` = 110 bytes |
| `references` | 413 bytes | `rg -n "enqueue"` = 110 bytes |
| `ast_grep_search` | 485 bytes plain / 712 bytes with `symbol_ids: true`; every match included an absolute host `file`, `charCount`, and previously `lines` | `rg -n "accepted >= 5"` = 143 bytes |
| `resolve_symbols` | 809 bytes | `sed -n '100,150p'` = 1,827 bytes (1,018 bytes smaller) |
| `hover` | 183 bytes | — |
| `diagnostics` | 3,666 bytes / 13 diagnostics with environment noise | — |

Two independent blind critics (OpenCode `opencode-go-deepseek-flash` and AGY `gemini-4-hydrogen-high`, neither told to use `lsp`) both concluded that plain `rg` plus windowed reads beat the MCP for a focused single-file question. Both independently named the same top fix: a compact, top-level-only, line-oriented `symbols` outline that stays under the MCP inline cap. All baseline line numbers refer to the pre-change file; section B shifts them and the acceptance anchors are recomputed post-change.

## A. `symbols` compact outline by default

> **Superseded outline line format:** [LSP-08](lsp-compact-affordances.md) extends each compact `symbols` outline line from `line:column` to `startLine-endLine:column` (1-based start and inclusive end line). Defaults, depth, filtering, the text cap and legacy `includeLocals=true` shape remain unchanged. The historical format below is preserved.

`src/protocol/tools/symbols.ts` plus a pure helper in `src/language-service/protocol/semantics.ts`.

- `FlattenedSymbol` in `semantics.ts` gains `containerKinds: number[]` parallel to `containers`. Thread parent numeric kinds through `visit(..., parentKinds, depth)` and use sentinel `0` (unknown) for `containerName`-only flat `SymbolInformation[]` entries. Flat entries are depth 0. No LSP-03/04/05/06 consumer constructs `FlattenedSymbol` literals, so the new field is additive.
- The input extends `fileShape` with `depth?: z.number().int().min(0).max(3).default(1)` and `includeLocals?: z.boolean().default(false)`.
- `includeLocals=true` returns today's full `symbolDigest` shape unchanged as the legacy escape hatch. It ignores `depth` and preserves `caps.symbols=200` and the exact `symbolDigest` output. `includeLocals=false` (default) returns a compact outline derived from `flattenDocumentSymbols` (`semantics.ts`), reusing the existing `symbolKind`, `anchor`, `containers`, `containerKinds` and `depth` fields.
- Retain only named symbols of preferred kinds: Module=2, Namespace=3, Class=5, Method=6, Property=7, Field=8, Constructor=9, Enum=10, Interface=11, Function=12, Struct=23, EnumMember=22. Exclude Variable=13, Constant=14, TypeParameter=26, File=1, the literal `"<unnamed>"` (a symbol must have a real name), and callback-like names. Exclude names matching `/\(.+\)\s*callback$/` or containing `(` only when the name also contains `callback` or `anonymous` (case-insensitive); do not exclude legitimate names such as C++ `operator()`.
- Property=7 is retained only when its `containerKinds` chain contains Class/Interface/Struct (SymbolKind 5/11/23) and the last kind is not Function/Method/Constructor (12/6/9), so function-local Zod property literals are dropped while class fields are kept. Flat `SymbolInformation[]` Property entries have unknown parent kind (sentinel `0`), so they are dropped when the parent kind is unknown.
- Depth semantics: flattenDocumentSymbols `depth` 0 = top-level node, 1 = direct child, etc.; the `depth` input is the maximum retained node depth (default 1).
- The output keeps the `providerResult` wrapper; `data` is `{ outline: string[], totalSymbols: number, truncated: boolean, depth: number }`. Each line is `"<line>:<col> <lowercase-kind> <Container/Chain/name>"` using the symbol's 1-based selection anchor and container chain joined by `/` (the same scoped-name convention as the existing `symbol.address`); there is no absolute path repetition.
- `totalSymbols` is the retained count after kind, name, property-parent and depth filtering and before line/character caps, unlike `symbolDigest` which counts raw nodes. `truncated` is true solely from cap overflow.
- Caps: `caps.outlineLines = 80` and `caps.outlineChars = 1800` UTF-8 bytes of raw outline text. Admit whole lines in order while their cumulative byte count fits; omit a line that exceeds the remaining budget and set `truncated=true`. Stop at 80 lines and set `truncated=true` if more retained symbols remain.
- Update the `symbols` description and `README.md` Start here/tool list to explain the compact default, `depth`, `includeLocals=true` legacy full outline, and the line-oriented format.

## B. `ast_grep_search` compact match metadata

`src/syntax-search/ast-grep.ts` and `src/protocol/tools/ast-grep-search.ts`.

- Root plumbing: capture the canonical root from `resolveWorkspacePath(this.cwd, entry, {directory: true})` in `ast-grep.ts`, and apply `displayPath(root, absoluteFile)` to each parsed match in `AstGrep.search`. Handle already-relative fixture paths explicitly (for example `"sample.js"`) without relying on `process.cwd()`. Keep `normalizeAstGrepMatch` root-free and keep `ast-grep.ts` LSP-free (`workspace/paths.ts` is LSP-free).
- Replace the absolute `file` with the workspace-relative display path via the existing `displayPath` helper; keep `byteOffset` authoritative and keep `symbol.address` using the same relative path. Drop `charCount` from each match.
- Keep the complete field list: `text`, `language`, `range` (byteOffset plus 1-based start/end lines and native 0-based ast-grep columns), the guarded recursive nested line mapping from LSP-06, passthrough `metaVariables`, optional `symbol`, and `symbolWarnings` when `symbol_ids=true`. Preserve `replacement`, `replacementOffsets`, arbitrary passthrough keys (`custom`, `marker`), top-level `warnings`, `totalMatches` and `truncated`. Only `file` is transformed and `charCount` is removed.
- No change to `caps`, the default-on `symbol_ids` behavior, whole-match containment, or the bounded FIFO queue. Update the `ast_grep_search` description and `README.md:71`.

## C. Operational documentation

`README.md` gets a short note that `mcp-lsp` runs from source and loads at MCP process start, so after editing LSP MCP source the harness MCP service must be restarted (for example `opencode service restart`) for agents to see new behavior.

## Verification plan

- After implementation, from the LSP package directory, `bun run test`, `bun run check`, `git diff --check` and `bun --no-env-file tests/measure.ts` pass. No checks are run for this documentation unit.
- The static 12-tool list stays unchanged.
- `tests/text.ts` adds pure cases for the compact outline filter, depth/property-parent/depth rules, caps 80/1800, whole-line prefix truncation (including omitting a single line that exceeds the remaining budget), and formatting, plus hierarchical and flat `SymbolInformation[]` `containerKinds`/Property-parent cases (sentinel `0` drops flat Property entries; flat entries are depth 0).
- `tests/text.ts:200-280` existing flatten assertions are unaffected; the new `containerKinds` behavior is additive.
- `tests/ast-grep.ts` covers relative `file` paths (`tree/.hidden.js` and `tree/visible.js` at `:210-215`), relative fixture paths such as `sample.js`, and dropped `charCount` with `"charCount" in entry === false` for both `symbol_ids` paths (`:274` fixture raw input retained, `:337` assertion updated), plus the retained nested 1-based line mapping.
- `tests/e2e.ts:1659-1675` `digestCheck` updates the old `.symbols` shape to compact `{ outline, totalSymbols, truncated, depth }` and adds an explicit `includeLocals: true` legacy-parity assertion.
- `tests/measure.ts:258,287` expected `file` values become the workspace-relative `"nav.rs"`.
- Add relative-file assertions to `tests/e2e.ts:786-801` and `:1312-1327`.
- `tests/e2e.ts` also covers compact `symbols` filtering, depth 0/1/2, the 80-line and 1,800-byte raw-text caps, long/escaped names, and `includeLocals=true` legacy parity, plus compact `ast_grep_search` matches.
- Tool descriptions and the `README.md` Start here/tool list/operational notes at the cited lines are synced with the new behavior.

## Acceptance

Freshness **PASS**: the live compact `symbols` result after the MCP reload returned 14 outline entries, `totalSymbols:14`, `truncated:false`, and `depth:1`, measured at 597 B serialized versus 15,605 B for the pre-change legacy digest.

**Owner closure (2026-12-25):** The localized single-file win gate is explicitly not a product win gate. Correctness and no-spill passed, while turn count and payload failed; that is recorded as a measured plain-text baseline advantage. The win criterion is multi-file / cross-file semantic navigation.

## Design review

An independent read-only design challenge on 2026-12-24 returned `REQUEST_ONE_CORRECTION`; resolved findings cover additive `containerKinds`/flat Property/depth rules, the 1,800-byte raw outline cap with whole-line truncation, corrected supersession pointers, targeted verification, root plumbing and match metadata, and compact-outline count/callback/`includeLocals` semantics. No chat transcript is recorded.

Acceptance results: the independent review returned `REQUEST_ONE_CORRECTION` for documentation evidence only, and this correction resolved it.

[Roadmap](../roadmap.md) · [Delivery board](../board.md)
