---
audience: LSP MCP product owner and maintainers
purpose: Record the approved augmented-search change, its design contract and its verification plan
---

# LSP-03 — Augmented search with symbol IDs and batch symbol resolution

On 2026-12-22 the owner requested research of the SWELSP paper (arXiv:2612.29124, "SWELSP: Symbol-Indexed Navigation for Efficient Coding Agents") and approved implementing two of its options in this MCP: Option A, opt-in symbol IDs on `ast_grep_search`, and Option D, a batch `resolve_symbols` tool. The owner approved this direction in a message on 2026-12-22.

The stack stays as it is: Bun, TypeScript, zod, the MCP SDK, the ast-grep CLI and the existing LSP client. No new dependencies are approved. The change follows the existing layout convention: one file per tool under `src/protocol/tools/`, and pure LSP semantics helpers in `src/language-service/protocol/semantics.ts`.

## A. `ast_grep_search` gains `symbol_ids`

> **Superseded default:** [LSP-05](lsp-05-enriched-navigation.md) makes `symbol_ids` default to true; explicit `symbol_ids: false` is the opt-out. The historical contract below is preserved unchanged.

> **Superseded anchor containment:** [LSP-06](lsp-acceptance-fixes.md) attaches `symbol` only when `rangeWithin` confirms `match.start >= symbol.range.start && match.end <= symbol.range.end` on the whole match range derived from `range.byteOffset`; non-contained matches stay plain with no warning or ancestor retry. The historical contract remains unchanged.

> **Superseded plain output and symbols shapes:** [LSP-07](lsp-compact-navigation.md) supersedes the plain-output clause at `docs/product/changes/augmented-search.md:22` ("With `symbol_ids=false`, output is exactly as today"): match `file` becomes the workspace-relative display path and `charCount` is dropped for both `symbol_ids` paths, while `symbols` defaults to a compact line-oriented outline (legacy full digest via `includeLocals: true`). The historical contract remains unchanged.

`ast_grep_search` gains one optional input, `symbol_ids?: boolean`, defaulting to false. It is spread over the existing `astGrepInput` in `src/protocol/tools/ast-grep-search.ts`. The ast-grep input stays pure: the flag is destructured out before `context.astGrep.search` is called.

- With `symbol_ids=false`, output is exactly as today, and `symbolWarnings` is absent.
- With `symbol_ids=true`, matches are grouped by file after the search. Grouping is internal: the output stays the flat, ordered `matches` array in the original order, and each match optionally carries a `symbol`. For each distinct file, capped by `caps.augmentFiles = 30`, the LSP session is acquired, the `documentSymbolProvider` capability is required, and `textDocument/documentSymbol` is called once per file, not once per match. Both hierarchical `DocumentSymbol[]` and flat `SymbolInformation[]` responses are flattened, capped by `caps.augmentSymbolsPerFile = 500` flattened symbols per file. That is a separate lookup cap, not a reuse of `caps.symbols`.
- For each match, the 0-based LSP position is derived from `range.byteOffset.start` by decoding the file bytes as UTF-8 up to that offset and splitting lines, counting the character in UTF-16 code units. The ast-grep `range.start.line`/`column` are not trusted, because their base and unit are unverified in this repository.
- Each augmented match carries `symbol: { address, name, kind, file, line, character }`. `file`, `line` and `character` are the 1-based UTF-16 selection anchor, directly usable as `positionShape` input for `definition` or `references`. The anchor is the symbol's `selectionRange` start, falling back to `location.range` for flat `SymbolInformation` entries that have no `selectionRange`, mirroring the existing helper convention. `address` is an opaque display ID, `<path>:<line>:<col>::<Scoped/Name>`: the container chain joined by `/`, then the name. No consumer parses it. The match maps to the smallest symbol whose range contains the match position; a match with no enclosing symbol stays plain.
- Degradation is non-fatal. No recipe, no installed server, a missing capability, or a per-file failure leaves that file's matches plain and adds one message to `symbolWarnings`. The existing `warnings` field, a single string from ast-grep stderr, is preserved unchanged. `symbolWarnings` is a new `string[]` field, present only when `symbol_ids=true` and capped by `caps.augmentWarnings = 20`; warnings beyond the cap are dropped. Files beyond `caps.augmentFiles` stay plain with one warning, and a file whose flattened symbols exceed `caps.augmentSymbolsPerFile` stays plain with one warning. Enrichment never fails the search itself.

## D. `resolve_symbols` tool

> **Superseded success data:** [LSP-06](lsp-acceptance-fixes.md) removes `file`, `line` and `character` from successful `data`; `entry: {file, line, character}` remains on every row as the sole row identity and successful `data` is `{definition, references}`, updating the off/on `tests/measure.ts` expected objects as well. The historical contract remains unchanged.

`resolve_symbols` is a new tool in `src/protocol/tools/resolve-symbols.ts`, registered in `src/protocol/tools/index.ts` for 12 tools total. It is registered with the existing `readOnly` annotation.

- Input is `entries`: an array of `{file, line, character}` following the existing `positionShape` conventions, with 1-based line and 1-based UTF-16 character, minimum 1 entry and maximum 10.
- All entries are validated before any provider work, including position bounds via `toLspPosition`. Any invalid entry fails the whole call with a call-level error naming the entry index. Path containment and read errors also remain call-level errors, per the existing convention.
- Each entry then acquires the session (cached per file within one call), requires the `definitionProvider` and `referencesProvider` capabilities, runs `textDocument/definition` and `textDocument/references` with `include_declaration=true`, normalizes the results, and digests them with the existing caps: `definition=10`, `references=100`.
- Output is one row per entry in input order, with no row dedupe. Every row, success or failure, carries `entry: {file, line, character}`. On success the row is `providerResult(recipeId, {file, line, character, definition: digest, references: digest}, "pull")`. When no server applies it is an `lspFailure` row; on a capability or provider error it is a `providerFailure` row. Failure rows keep the existing shapes plus the `entry` field. One entry's failure does not abort the batch.

## Verification plan

- `bun run test` passes. `package.json` wires all suites.
- `tests/text.ts` covers byteOffset-to-LSP-position conversion for a non-ASCII `é`, CRLF, and a surrogate pair.
- `tests/e2e.ts` holds the enrichment happy path, with an ast-grep fixture added there. The fake LSP `documentSymbol` response is configurable. Checks cover nested smallest-enclosing selection, `address` formatting, exactly one `documentSymbol` call per file via a call counter, flat versus hierarchical flattening, cap overflow for `caps.augmentFiles`, `caps.augmentSymbolsPerFile` and `caps.augmentWarnings`, and `symbol_ids=false` output identical to today.
- `tests/ast-grep.ts` keeps the CLI and coordinate cases and the no-LSP degradation case (LSP-free `PATH`), which leaves plain matches plus `symbolWarnings`.
- Behavioral `resolve_symbols` tests cover a 2-entry batch, one file served by the fake LSP and one without any server, asserting ordered rows with `entry` echoes and mixed statuses, plus capped digests.
- The e2e call helper is extended because it assumes one provider row for semantic tools.
- `tests/startup.ts`, `tests/ast-grep.ts` and `tests/e2e.ts` update the static tool lists for `resolve_symbols`.
- One real-CLI ast-grep test documents `range.start` semantics on a line containing `é`. It is verification only; the code derives positions from `byteOffset`.
- The `ast_grep_search` description is updated in this change: LSP is used only when `symbol_ids=true`. `README.md` updates the `ast_grep_search` and tool-surface text when the change is implemented; that README update landed in the implementation unit; this note records the contract only.

## Design review

An independent read-only design challenge on 2026-12-22 requested one correction round (`REQUEST_ONE_CORRECTION`). This revision applies that round: the `symbolWarnings` field and named caps, the anchor fallback, the per-match `symbol` fields, the flat output ordering, `resolve_symbols` row identity, pre-validation, and the verification additions. The corrections resolve the challenge's findings. No chat transcript is recorded here.

[Roadmap](../roadmap.md) · [Delivery board](../board.md)
