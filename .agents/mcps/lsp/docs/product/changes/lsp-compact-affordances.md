---
audience: LSP MCP product owner and maintainers
purpose: Record the LSP-08 compact-affordances scope, contract, receipts and verification plan
---

# LSP-08 — Compact navigation affordances and deduplicated bodies

## Receipts

- **Owner receipt (2026-12-25):** The localized single-file comparison was closed as explicitly not a product win gate after correctness/no-spill passed and turn-count/payload failed; that failure records a measured plain-text baseline advantage. Multi-file / cross-file semantic navigation is the win criterion. The retained LSP-08 scope is the anchor-to-body affordance, deduplicated definition bodies, and compact advertising.
- **Stack receipt:** The stack stays unchanged: Bun, TypeScript, zod, the MCP SDK (`@modelcontextprotocol/sdk@1`), the ast-grep CLI and the existing LSP client. No new dependencies are approved. The existing layout stays: one file per tool under `src/protocol/tools/`, pure helpers in `src/language-service/protocol/semantics.ts`, edit/text helpers in `src/workspace/edits.ts`, and the ast-grep adapter in `src/syntax-search/ast-grep.ts`. The static 12-tool surface is unchanged; no 13th tool is added.

LSP-03 through LSP-07 contracts stay in force except the labeled supersession pointers below.

## A. Anchor-to-body affordance (`symbols` outline line spans)

- Extend only the compact `symbols` outline line format emitted by `compactSymbolOutline` in `src/language-service/protocol/semantics.ts` to `<startLine>-<endLine>:<column> <lowercase-kind> <Container/Chain/name>`, for example `122-146:3 method AstGrep/enqueue`. `startLine` is the existing 1-based selection-anchor line (`anchor.line + 1`), `<column>` is the existing 1-based UTF-16 selection-anchor character (`anchor.character + 1`), and `<endLine>` is the inclusive last line computed with the same rule as definition bodies: `range.end.character === 0 && range.end.line > range.start.line ? range.end.line : range.end.line + 1`.
- Keep all LSP-07 §A kind/name/property filtering, scoped-name and lowercase-kind formatting, `totalSymbols`, `truncated`, `depth` behavior (`depth` default 1, allowed 0..3), `caps.outlineLines = 80`, and the `caps.outlineChars = 1800` raw UTF-8 outline-text budget. Admit whole lines in order; omit a line that exceeds the remaining text budget and set `truncated=true`; stop at 80 lines and mark truncation when more retained symbols remain. No MCP inline-byte envelope guarantee is required.
- `includeLocals: true` stays untouched: it ignores `depth`, retains `caps.symbols = 200`, and returns the legacy `symbolDigest` shape byte-identically.
- Add concise guidance to the `symbols` tool description and `src/server.ts` instructions: read a symbol's line span and 1-based UTF-16 anchor from `symbols`, then call `definition({..., include_body: true})` for a bounded verbatim body.
- Supersedes only the LSP-07 outline line-format clause, marked by the labeled pointer in `docs/product/changes/lsp-compact-navigation.md`; all other LSP-07 §A clauses stay unchanged.

## B. Deduplicated `definition(include_body: true)` payload

- With `include_body` omitted or `false`, behavior and serialized output stay byte-identical to the legacy contract (`src/protocol/tools/definition.ts` with `locationDigest` in `src/protocol/tools/context.ts`): `locations` rows retain `{ location, preview? }`, no `bodies` key is added, and no `textDocument/documentSymbol` call is made.
- With `include_body: true`, every `locations` row keeps only `{ "location": "<path>:<line>:<column>" }` (no `preview`), while `bodies` stays aligned index-for-index with `locations` (same length, at most `caps.definition = 10`; an empty definition keeps `bodies: []` and the existing `note`).
- A body entry is exactly `{ "anchor": "<displayPath>:<line>:<column>::<Container/Chain/name>", "startLine": <number>, "endLine": <number>, "body": "...", "truncated": <boolean> }`. The opaque `anchor` is the `SymbolAnchor.address` value used by `ast_grep_search` and `resolve_symbols`; body entries omit `location` and the six-field `symbol` object.
- A skipped entry is exactly `{ "skipped": "<reason>" }`, with no `location` or other fields. The six reasons remain `outside-workspace`, `no-provider`, `lookup-failed`, `no-enclosing-symbol`, `malformed-range`, and `payload-cap`.
- Keep `startLine`, `endLine`, verbatim `body`, `truncated`, `caps.symbolBodyChars = 8000`, `caps.symbolBodiesChars = 16000`, ordered target classification, kind-preferred selection, body slicing (LSP-06 indentation included), degradation rules and index alignment unchanged from LSP-05/06. Only the enabled field shape and preview omission change; `references` and `resolve_symbols` digests keep previews.
- Supersedes the LSP-05 §C `Output shape` contract, marked by the labeled pointer in `docs/product/changes/lsp-05-enriched-navigation.md`; all other LSP-05 §C clauses stay in force.

## C. Trim advertising without distorting scope

- Keep `src/server.ts` instructions compact and portable, carrying only cross-cutting routing, coordinates and framing. Prioritize LSP for multi-file/cross-file semantic navigation, search and edits; for localized single-file work, choose LSP or scoped text reads by practical evidence. Use text search for literals, comments, configs, prose or unsupported languages; retain workspace-relative paths, 1-based UTF-16 positions, automatic sync/no setup, one-provider compact digests, anchor-to-body workflow, default-on `symbol_ids`, RDF/remote-memory framing, readOnly/mutating distinctions, and untrusted-data framing.
- Keep per-tool facts in their tool descriptions: `symbols` depth/`includeLocals`, grouped/flat degradation, Lean verbatim goals, workspace ranking, diagnostics/native/RDF behavior, and raw-request method rejection. Tighten descriptions without losing facts, but treat compactness as guidance rather than a single-file byte-limit gate.
- Schemas, parameter names/defaults, annotations and the static 12-tool surface stay unchanged. Sync `README.md` Start here and advanced calls.

## Verification plan

- From `.agents/mcps/lsp`, `bun run test`, `bun run check`, `git diff --check` and `bun --no-env-file tests/measure.ts` pass.
- The static 12-tool surface is unchanged, and readOnly/mutating annotations are unchanged.
- `tests/text.ts` covers span formatting and inclusive-end cases, hierarchical/flat symbols, filtering/depth rules, the 80-line cap, raw 1,800-byte whole-line omission, long/escaped/Unicode names, and legacy behavior.
- `tests/e2e.ts` covers spans on `digest.rs`/`compact.rs` and line/text caps on compact fixtures plus `includeLocals` parity. It covers deduplicated definition locations, aligned body entries, all six `{skipped}` reasons, empty bodies, caps, byte-identical omitted/false parity, zero document-symbol calls, and updated field/variable/dirty-tree anchors.
- `tests/measure.ts` keeps the legacy definition-off expectation and the compact definition-on `{location}` plus `{anchor,...}` shape.
- `README.md` and tool descriptions stay synchronized with outline spans and deduplicated bodies; path validation continues to preserve original containment, `.git`, symlink, absolute-miss and plain missing-path errors.
- `docs/product/board.md` records both LSP-07 and LSP-08 as In progress with consolidated multi-file focus.

## Acceptance

Owner accepted all LSP MCP tasks on 2026-12-25. The 2026-12-25 decision closes the localized single-file gate and adopts multi-file / cross-file semantic navigation as the win criterion.

## Design review

The original independent review's retained findings cover span/body shape correctness and focused advertising. Serialized-response envelope accounting, description-size exceptions and the localized single-file win gate were removed during scope consolidation. Field/variable anchor assertions and location-free skipped entries remain explicit regressions.

[Roadmap](../roadmap.md) · [Delivery board](../board.md)
