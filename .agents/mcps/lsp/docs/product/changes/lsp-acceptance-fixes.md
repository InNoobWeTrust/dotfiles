---
audience: LSP MCP product owner and maintainers
purpose: Record the fixes for all ten acceptance-test caveats, their design contract and verification plan
---

# LSP-06 — Acceptance-test fixes for all ten caveats

Between 2026-12-22 and 2026-12-24 the owner approved LSP-03, LSP-04 and LSP-05. A separate read-only user acceptance tester then ran eight scenarios on the algotrap repository and returned **ACCEPT WITH CAVEATS** with ten ranked issues. On 2026-12-24 the owner instructed: "fix the issues found by acceptance tester, all of them". This note records the approved contract for all ten caveats (twelve contract sections below, because HIGH-2 has three parts and LOW-9 covers two clauses) and its verification plan; it does not implement them.

The stack is unchanged: Bun, TypeScript, zod, the MCP SDK, the ast-grep CLI and the existing LSP client. No new dependencies are approved. The existing layout stays: one file per tool under `src/protocol/tools/`, pure helpers in `src/language-service/protocol/semantics.ts` and `src/workspace/edits.ts`, plus the client-free cold-start helper described below.

Each replaced clause keeps its historical contract body unchanged and gains one labeled supersession pointer line in the older note.

## 1. HIGH-1 — Diagnostics freshness on every return branch

- Supersedes the LSP-04 D clause that `receivedAt` is set only on cached returns and absent on the push return (`docs/product/changes/lsp-usability-fixes.md:55,72`), marked by a labeled pointer line at `:53`.
- `DiagnosticsResult.receivedAt?: number` is set on every LSP return branch that knows a timestamp: pull return `src/language-service/sessions.ts:394` carrying the timestamp captured at `:393`, fresh-push cache return (`:403`), waited-push return (`:419`), immediate cache return (`:401`) and stale fallback (`:424`).
- The `diagnostics` tool renders ISO time in `data.receivedAt` whenever present; `evidence.source` and native CLI rows stay unchanged.
- Tests at `tests/e2e.ts:1625-1660` flip to assert `receivedAt` on pull/push/cache branches.

## 2. HIGH-2a — Bounded cold-start retries and backoff

- Supersedes the LSP-04 C "exactly two attempts" clause and the retry assertions at `tests/e2e.ts:1321,1334,1350,1416` (`docs/product/changes/lsp-usability-fixes.md:40,69`), plus the stale ~60.5 s worst-case statement at `:42`, marked by labeled pointer lines at `:36,49`.
- Each just-failed attempt is retried ONLY if it matches `COLD_START_ERROR` and is not a timeout. A timeout on ANY attempt is terminal, with no further retry. Delays are 500 ms then 1000 ms between eligible attempts, outside each attempt's timeout.
- Keep the same allowlist `RETRYABLE_READS`, the same predicate `/still being resolved|still resolving|indexing/i`, recheck shutdown/`transportClosed` before each retry, and keep the retry inside the per-server queue.
- Append the suffix-guarded hint exactly once to the final error whenever at least one retry was attempted, INCLUDING a terminal timeout or non-matching failure on attempt 2/3. The worst case is up to 3 timed attempts plus 1.5 s of backoff (about 91.5 s plus queue wait).
- Keep the existing retry-timeout case at 2 attempts plus one hint; add an attempt-2-fails/attempt-3-succeeds fixture and a stop-during-second-backoff assertion.

## 3. HIGH-2b — Raw `request` surfaces the cold-start hint

- Supersedes the non-retried half of LSP-04 C (`docs/product/changes/lsp-usability-fixes.md:46`), marked by a labeled pointer line at `:38`.
- Do NOT statically import `hintColdStart` from `client.ts` into `sessions.ts`: `tests/startup.ts:56-61,77-94` replaces `client.ts` with a throwing module. Put `COLD_START_ERROR`, `RETRY_HINT_SUFFIX` and pure `hintColdStart(cause)` in a new client-free helper module `src/language-service/protocol/cold-start.ts`; re-export `hintColdStart` from `client.ts`, and import only that helper in `sessions.ts` for the three `client.call` sites in `SessionManager.request` (`:445,449,454`).
- `hintColdStart` applies only when `COLD_START_ERROR` matches, preserves the original `Error`, and is suffix-idempotent; `src/protocol/tools/context.ts` stays unchanged.
- Raw `request` still never retries; it now surfaces the same one-time suffix hint. `tests/e2e.ts:1408-1413` keeps `attempts == 1` and additionally asserts the hint.

## 4. HIGH-2c — Concise recipe-failure error

- Supersedes only the verbose installed-list format at `src/language-service/sessions.ts:486`; no older note clause changes.
- Keep the full anchored prefix `No session is warm and no single server can be inferred` (`src/protocol/tools/context.ts:67-68`) and append the exact format `(15 installed: a, b, c; pass file or server)` with the installed count and 0-3 installed recipe IDs (omit the ID list when 0), never the full 15-ID dump. Leave `installedList` and `recipeById` unchanged.
- The `badArgumentError` regex and `tests/e2e.ts:1424-1426` keep passing.

## 5. MEDIUM-3 — `workspace_symbols` relevance ranking

- Supersedes the "query matching behavior is server-defined" wording in `src/protocol/tools/workspace-symbols.ts:21`, `README.md:72` and `docs/product/changes/lsp-usability-fixes.md:31`, marked by a labeled pointer line at `:26`.
- Define lowercased predicates against the lowercased server name and query: exact, prefix, substring, plus one case-insensitive subsequence tier (drop the separate acronym label). Malformed or non-string names go to rest. Stable sorting preserves server order within each tier.
- Apply stable rank FIRST, then final stable partition: with `include_external=true` the final order is in-root ranked, then external items with resolvable file URIs ranked, then malformed items, preserving server order within each tier. Default in-root filtering, caps (`workspaceSymbols=50`), totals and `truncated` semantics stay unchanged.
- Document the tool behavior as "server-matched, client-ranked"; add a mixed-case/CamelCase tier fixture.

## 6. MEDIUM-4 — `include_external` flood ordering and compact paths

- Supersedes LSP-04 B "pass all server items through unchanged" (`docs/product/changes/lsp-usability-fixes.md:29-32`) and the e2e ordering assertions at `tests/e2e.ts:1497-1499`, marked by a labeled pointer line at `:24`.
- With `include_external=true`, keep ALL server items and totals unchanged, apply rank first, then final stable partition: in-root items first, then external items with resolvable file URIs, then malformed items.
- Add `displayPathCompact(root: string, absolute: string, home: string): string` in `src/workspace/paths.ts`, where `home` is the canonical home directory. Deterministic branches: if `within(root, absolute)`, return workspace-relative `displayPath(root, absolute)`; otherwise if `within(home, absolute)` (boundary-safe containment, not literal `startsWith`), return `~/` + `relative(home, absolute)`; otherwise return `basename(absolute)`. For `workspace_symbols` display, a non-file URI (`absoluteFromUri` returns undefined) stays unchanged and only file URIs pass their absolute path to the helper. Wire it only in `workspace_symbols` display; leave shared `displayPath`, `displayUri` and `locationDigest` untouched.
- Add a small e2e fixture with external items inside the first 50 asserting partition order, compact location display and unchanged `definition`/`references` paths.

## 7. MEDIUM-5 — Caller anchor quality

- Refines shared anchor selection without breaking the LSP-05 shared-helper clauses at `docs/product/changes/lsp-05-enriched-navigation.md:77,85`; the shared-helper contract there remains true. Definition body selection supersedes the LSP-05 C clause at `:151`, marked by a labeled pointer line at `:149`.
- Add a parameterized kind-preference to the shared `enclosingSymbolAnchor`/`smallestEnclosing` path in `src/language-service/protocol/semantics.ts`: prefer the deepest enclosing symbol whose LSP SymbolKind is callable/container-like, using the authoritative codes from `semantics.ts:26-53`: Function=12, Method=6, Constructor=9, Class=5, Interface=11, Struct=23, Enum=10, Module=2; fall back to raw smallest-enclosing when no preferred-kind symbol contains the point. `FlattenedSymbol` retains numeric `symbolKind` or maps these corrected names explicitly.
- Apply it consistently to `ast_grep_search` symbol anchors, `resolve_symbols` reference groups and `definition.include_body` body selection. For definition bodies, a non-preferred target (`Property`, `Field`, `Variable`, `EnumMember`) selects the outer preferred-kind `Class`, `Function` or `Module` body via kind preference, with raw smallest-enclosing fallback.
- Add TS-local-kind fixtures (`Variable=13`, `Property=7`, `Field=8`; drop nonexistent `Parameter=7`) proving locals no longer win over the enclosing function, and a field/variable definition fixture with `include_body: true` asserting the outer preferred-kind body.

## 8. MEDIUM-6 — Line bases and payload duplication

> **Superseded pass-through match metadata:** [LSP-07](lsp-compact-navigation.md) replaces absolute match `file` with the workspace-relative display path and drops `charCount`, keeping `text`, `language`, `range` with 1-based lines and native 0-based columns, guarded nested line mapping, `metaVariables`, optional `symbol` and `symbolWarnings`; the historical contract remains unchanged.

- Supersedes LSP-04 A "nested payloads stay native / preserve all pass-through match fields" (`docs/product/changes/lsp-usability-fixes.md:16-19`), `tests/ast-grep.ts:312-317` and `tests/e2e.ts:740-747`, marked by a labeled pointer line at `:14`. Also supersedes the LSP-05 A payload/README line-basis text (`docs/product/changes/lsp-05-enriched-navigation.md:24`), marked by a labeled pointer line at `:18`.
- In `AstGrep.search` output, use an output-only guarded recursive walk over plain objects/arrays that deep-copies; for each plain `range` object independently increment each present integer numeric `start.line` and `end.line` by 1, leave missing/malformed/non-numeric fields and all other keys unchanged, and map only after the nonnegative parse.
- Drop the top-level `lines` array from CLI matches; keep `text` as canonical match text and `byteOffset` authoritative, and keep `charCount` and `metaVariables` text/ranges.
- Update expectations at `tests/e2e.ts:740,747` from 7 to 8 lines and `tests/ast-grep.ts:317` from 8 to 9 for a partial `metaVariables.range` with only `start` (only present integer lines increment; no `end` is synthesized).
- Add a `lines` array to the `tests/ast-grep.ts` mapped fixture and assert `lines` is absent from both `symbol_ids=false` and default/true results while `text`, `charCount`, `byteOffset`, columns and nested ranges are retained.
- Update the `ast_grep_search` description and `README.md:71` to state that all reported lines are 1-based and columns remain native 0-based ast-grep offsets.

## 9. LOW-7 — `include_body` indentation

- Supersedes the literal "exact slice between 0-based start and end offsets" wording at `docs/product/changes/lsp-05-enriched-navigation.md:153`, marked by a labeled pointer line at `:147`.
- In `sliceTextRange` in `src/workspace/edits.ts`, after `offsetAt` validation, walk `startOffset` backward while `startOffset > starts[range.start.line]` and `content[startOffset-1]` is a space or tab; stop at line start or any non-whitespace and never cross a newline.
- Any contiguous same-line spaces/tabs immediately before the symbol, including after earlier code on the same line, ARE included, so `body` begins at the first preceding non-whitespace or line start with its indentation intact. `endOffset` and the `startLine`/`endLine` formulas stay unchanged.
- Add indented and same-line-after-code fixtures (`range.start.character > 0`) to `tests/text.ts` and `tests/e2e.ts`.

## 10. LOW-8 — `resolve_symbols` echo redundancy

- Supersedes the LSP-03 data-shape sentence `providerResult(recipeId,{file,line,character,definition,references},"pull")` at `docs/product/changes/augmented-search.md:35`, marked by a labeled pointer line at `:28`.
- Remove `file`, `line` and `character` from successful `data`; keep `entry: {file, line, character}` on EVERY row (success and failure) as the sole row identity.
- On success, `data` is `{definition, references}`.
- Update `tests/e2e.ts:834-839,856`, both `tests/measure.ts:327-340` and `:356-395` resolve_symbols expected objects (off and on), and `README.md:73` to remove `file`, `line` and `character` from successful `data`.

## 11. LOW-9 — Whole-match anchors and unavailable-LSP warnings

- In `ast_grep_search` enrichment only, derive `match.start` and `match.end` from `range.byteOffset.start`/`range.byteOffset.end` via `positionAtByteOffset` and attach `symbol` only when `rangeWithin` confirms `match.start >= symbol.range.start && match.end <= symbol.range.end` (half-open containment; NOT two `rangeContains` calls, whose exclusive end would reject a match ending exactly at `symbol.range.end`). On failure leave the match plain with no per-match warning and no ancestor retry.
- Supersedes the "smallest symbol whose range contains the match position" sentence in `docs/product/changes/augmented-search.md:23` and the smallest-enclosing clause in `docs/product/changes/lsp-05-enriched-navigation.md:22`, marked by labeled pointer lines in both notes (`augmented-search.md:16`, `lsp-05-enriched-navigation.md:16`).
- `resolve_symbols` reference sites remain point containment (`rangeContains` at the start).
- Put the deterministic cross-boundary anchor/no-anchor fixture in `tests/e2e.ts` with fake ast-grep JSON and the fake LSP (or as a pure containment helper in `tests/text.ts`), NOT in the LSP-free `tests/ast-grep.ts`; any real-CLI ast-grep coordinate fixture remains in `tests/ast-grep.ts` and checks raw CLI semantics only, without enrichment.
- Record that LOW-9's `symbolWarnings` unavailable-LSP branch is already implemented and unit-tested (`tests/ast-grep.ts:163-169`, `tests/e2e.ts:793-796,818-820`); this was an acceptance coverage gap, not a defect.
- Add a short `README.md` sentence documenting that `symbolWarnings` reports unavailable LSP, and one single unserved `.zzz` / uninstalled-server e2e case asserting visible warning TEXT alongside plain matches.

## 12. LOW-10 — Bounded queue for parallel searches

- Supersedes the "one request at a time" description in `src/protocol/tools/ast-grep-search.ts:24` and `tests/ast-grep.ts:339-349`.
- Replace `exclusive()`'s hard "An ast-grep request is already active" throw with a bounded FIFO promise queue chained on the previous operation. Pending means waiting calls excluding the active one: one active request plus at most 4 pending callers; a 5th pending caller fails with a clear `ast-grep request queue full` error.
- Create a fresh tail link per call with a settled catch so a rejected call does not poison subsequent queued calls. `close()` rejects queued callers promptly and awaits the final tail; each request keeps the existing 30 s / 4 MiB / 64 KiB bounds.
- Rewrite the hang test to switch the fixture mode from `hang` to `normal` after the first request has spawned/hung but before its 30 s timeout, asserting queued success after the first request finishes. Add tests for the 5th pending caller's `ast-grep request queue full` error, FIFO order, recovery after rejection, and `close()` with queued callers.
- Update the `ast_grep_search` description and `README.md:71`.

## Verification plan

- After implementation, from the MCP package directory, `bun run test`, `bun run check`, `git diff --check` and `bun --no-env-file tests/measure.ts` all pass. No checks are run for this documentation unit.
- The static 12-tool surface stays unchanged in `tests/startup.ts`, `tests/ast-grep.ts` and `tests/e2e.ts`; the `tests/startup.ts:56-61,77-94` throwing-client isolation remains green.
- `tests/text.ts` covers `sliceTextRange` indentation plus same-line-after-code, the kind-preference helper, nested line normalization, the `rangeWithin` containment helper when placed there, and the compact path helper branches for in-root, canonical-home, outside-home and non-file URI.
- `tests/ast-grep.ts` covers nested 1-based lines, the partial `metaVariables.range` expectation at 9, a mapped fixture with a `lines` array asserting `lines` is absent from both `symbol_ids=false` and default/true results while text, `charCount`, `byteOffset`, columns and nested ranges are retained, no-LSP `symbolWarnings`, and queued parallel requests including the 5th pending caller, FIFO order, rejection recovery, `close()` and mode-switch hang success.
- `tests/e2e.ts` covers every contract section 1-12, including diagnostics `receivedAt` on all branches; 3-attempt retry/backoff with attempt-2-fail/attempt-3-succeed, stop-during-second-backoff, existing retry-timeout at 2 attempts plus one hint, and raw-request hint with `attempts == 1`; concise recipe error prefix and format; mixed-case/CamelCase relevance ranking and the external-items-inside-first-50 fixture asserting order, compact location and unchanged `definition`/`references` paths; caller-kind preference across Rust/TS-like fixtures with locals and a field/variable definition `include_body: true` outer body; indented and same-line-after-code `include_body`; `resolve_symbols` success data shape plus both `tests/measure.ts:327-340,356-395` expected-object updates; cross-boundary anchor/no-anchor fake fixture and the single unserved `.zzz` visible-warning-text case; and the measurement harness expected objects.
- Tool descriptions and `README.md:18,71-73` are synced with the new behavior, including all reported match lines 1-based, single case-insensitive subsequence tier, "server-matched, client-ranked", unavailable-LSP `symbolWarnings`, and the removed `resolve_symbols` success-data echo.
- The delivery board LSP-06 row was accepted by the owner on 2026-12-25.

## Design review

An independent read-only design challenge on 2026-12-24 returned `REQUEST_ONE_CORRECTION` with 7 blocking and 8 minor findings. This revision resolves all 15: authoritative SymbolKind codes and FlattenedSymbol kind handling; client-free `cold-start.ts` helper isolation; `tests/measure.ts` off/on expected-object updates; terminal-timeout and hint-timing precision with extra retry fixtures; guarded recursive range-line mapping and updated line expectations; exact same-line backward slice-start algorithm; `rangeWithin` half-open whole-match containment; non-preferred definition body selection and pointer; lowercased relevance tiers and rank-before-partition; exact `displayPathCompact` signature and branches; deterministic e2e cross-boundary fixture placement and `.zzz` warning-text check; mapped `lines` drop coverage; queue pending/fresh-tail/close/test details; exact recipe-error prefix and format; and post-pointer citations plus the remaining LSP-05 A/C pointers. No chat transcript is recorded here.

[Roadmap](../roadmap.md) · [Delivery board](../board.md)
