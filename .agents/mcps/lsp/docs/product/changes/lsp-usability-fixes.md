---
audience: LSP MCP product owner and maintainers
purpose: Record the approved LSP usability fixes, their design contract and the stack decision
---

# LSP-04 — Usability fixes from the Rust workspace audit

An acceptance audit had an agent use the LSP MCP against a Rust workspace. It found frictions in `ast_grep_search` line indexing, `workspace_symbols` workspace scoping, cold-start resilience and diagnostics cache freshness. The owner reviewed the findings and instructed on 2026-12-22: "fix all, for the line indexing you must follow the convention of unix tools such as 'cat -n' that prints line number with defined indexing". This note records the approved contract and its verification plan; it does not implement it.

The stack stays as it is: Bun, TypeScript, zod, the MCP SDK, the ast-grep CLI and the existing LSP client. No new dependencies are approved. The change keeps the existing layout: one file per tool under `src/protocol/tools/`, pure helpers in `src/language-service/protocol/semantics.ts`, and the ast-grep adapter with its parse schema in `src/syntax-search/ast-grep.ts`.

## A. `ast_grep_search` line indexing

> **Superseded line mapping and payload:** [LSP-06](lsp-acceptance-fixes.md) uses an output-only guarded recursive walk to map every present integer numeric `range` start/end line, including nested `metaVariables` ranges, to 1-based `cat -n` lines, drops the top-level `lines` array, and leaves malformed fields unchanged; columns remain native 0-based ast-grep offsets and the nonnegative parse schema stays as written. The historical contract remains unchanged.

> **Superseded pass-through match fields:** [LSP-07](lsp-compact-navigation.md) supersedes the §A clause that match output "must preserve all pass-through match fields": each match's absolute `file` is replaced with the workspace-relative display path and `charCount` is dropped, while the remaining passthrough fields stay intact. The historical contract remains unchanged.

- Only the top-level `match.range.start.line` and `match.range.end.line` are mapped +1, in the `AstGrep.search` adapter output in `src/syntax-search/ast-grep.ts`, following `cat -n` and `grep -n`. The mapping applies to both `symbol_ids` paths and must preserve all pass-through match fields.
- Nested pass-through payloads (for example `metaVariables.*.range`) stay native as the CLI emits them. `range.byteOffset` remains the exact-position authority.
- Column stays ast-grep's native 0-based value and is not an LSP UTF-16 character. The `symbol_ids` anchors produced in `src/protocol/tools/ast-grep-search.ts` are the navigation-ready 1-based UTF-16 positions.
- The zod parse schema stays nonnegative (`z.number().int().nonnegative()` for both line and column) because the CLI emits 0-based values. The mapping happens on output only, never in the parse schema.
- The line basis is documented in the `ast_grep_search` tool description and in `README.md`. That documentation update lands with the implementation.

## B. `workspace_symbols` workspace scoping

> **Superseded external ordering:** [LSP-06](lsp-acceptance-fixes.md) keeps every server item and total when `include_external=true` but stable-ranks first, then final stable-partitions in-root items, external items with resolvable file URIs, then malformed items, and compacts outside-root display paths via `displayPathCompact` without changing the shared `displayPath` used by `locationDigest`. The historical contract remains unchanged.

> **Superseded relevance wording:** [LSP-06](lsp-acceptance-fixes.md) lowercases names and query for exact, prefix and substring tiers plus one case-insensitive subsequence tier, sends malformed or non-string names to rest, stable-ranks before final stable partitioning and documents the tool as "server-matched, client-ranked"; caps, totals, truncation and default in-root filtering stay unchanged. The historical contract remains unchanged.

- `workspace_symbols` in `src/protocol/tools/workspace-symbols.ts` gains an optional input `include_external?: boolean`, default false.
- Default mode excludes items whose URI cannot resolve to a file inside the canonical workspace root: `absoluteFromUri` returns undefined or the path is outside, checked with the existing `absoluteFromUri` and `within` helpers from `src/workspace/paths.ts`. With `include_external=true`, all server items pass through unchanged, preserving existing behavior, including malformed items counted in `totalSymbols`. Root-failure behavior is unchanged.
- The digest operates on the filtered set, so `workspaceSymbolDigest`'s `totalSymbols` and `truncated` reflect the filtered items, not the raw server response.
- The tool description and `README.md` state that query matching behavior is server-defined, often substring or fuzzy, so results vary by language server.
- `include_external` is retained deliberately: default filtering implements the owner's noise fix while preserving pre-change access to dependency symbols. It is an escape hatch, not a new product direction. The caveat is that the canonical workspace root is compared against server-reported URIs; a server that reports a symlinked, differently encoded or otherwise non-canonical URI can have an in-workspace file excluded, and `include_external=true` is the escape hatch.

## C. Cold-start resilience

> **Superseded retry budget:** [LSP-06](lsp-acceptance-fixes.md) uses up to 3 attempts total (initial + 2 retries) with 500 ms then 1000 ms delays between eligible attempts; a just-failed attempt is retried only if it matches `COLD_START_ERROR` and is not a timeout, a timeout on any attempt is terminal, and the suffix-guarded hint is appended once after exhaustion whenever at least one retry was attempted, including terminal timeouts and non-matching failures on attempt 2 or 3. The historical contract remains unchanged.

> **Superseded raw-request hint:** [LSP-06](lsp-acceptance-fixes.md) places `COLD_START_ERROR`, `RETRY_HINT_SUFFIX` and pure `hintColdStart(cause)` in client-free `src/language-service/protocol/cold-start.ts`, re-exports `hintColdStart` from `client.ts`, and imports only that helper in `sessions.ts` for the three `SessionManager.request` `client.call` sites when the cause matches `COLD_START_ERROR`; raw `request` still never retries. The historical contract remains unchanged.

- In `LspClient.call` in `src/language-service/protocol/client.ts`, an eligible read makes one initial attempt plus at most one retry: two attempts total. Each attempt is bounded by the existing per-request timeout (30 s default).
- A retry happens only when the server rejects with a message matching `/still being resolved|still resolving|indexing/i`, never on timeout.
- The 500 ms delay sits between the attempts, outside the timeout. The worst case is therefore about 60.5 s plus queue wait.
- Eligibility is a read-only method allowlist (`textDocument/documentSymbol`, `textDocument/definition`, `textDocument/references`, `textDocument/hover`, diagnostic pull and `workspace/symbol`) AND the caller opt-out not being set.
- The raw `request` escape hatch passes `retry: false` regardless of method name, so `request({method: "textDocument/hover"})` never retries. Mutating methods are never retried: rename, formatting and the arbitrary request escape hatch.
- Before the second attempt, the client re-checks `stopping`, `stopped` and `transportClosed` and aborts if shutdown has begun.
- After retry exhaustion for an eligible read, the client appends the retry hint once to the surfaced error message, with a suffix check so it cannot double-append. `providerFailure` and `src/protocol/tools/context.ts` stay unchanged. The hint is method-scoped: it cannot appear on non-retried or CLI failures, and it automatically covers `ast_grep_search` `symbolWarnings` that relay a cause text.
- The retry stays inside the queued operation, so per-server serialization is preserved and no second request interleaves with the first.

> **Superseded worst-case timing:** [LSP-06](lsp-acceptance-fixes.md) replaces the ~60.5 s worst case with up to 3 timed attempts plus 500 ms and 1000 ms backoffs (about 91.5 s plus queue wait). The historical contract remains unchanged.

## D. Diagnostics cache freshness

> **Superseded freshness scope:** [LSP-06](lsp-acceptance-fixes.md) sets `DiagnosticsResult.receivedAt` on every LSP return branch that knows a timestamp — pull cache write, fresh-push cache return, waited-push return, immediate cache return and stale fallback — and asserts all branches; `evidence.source` and native CLI rows stay unchanged. The historical contract remains unchanged.

- `DiagnosticsResult` gains `receivedAt?: number`, threaded from the session diagnostics cache in `src/language-service/sessions.ts`. It is set only when cached items are actually returned: the immediate cache return and the stale fallback. It is absent on the push return.
- The `diagnostics` tool's LSP row data in `src/protocol/tools/diagnostics.ts` exposes `receivedAt` as an ISO string only when present. Evidence is unchanged, and native CLI rows are untouched.
- Tests must create a real cached entry, because the current `diag.go` fixture yields `cached` undefined: a repeat call after a push, and a content change for the stale fallback. Assertions cover both present and absent.

## E. Retained deliberately

These behaviors were reviewed and kept; they are not changed by this contract.

- `resolve_symbols` keeps the `entry` echo on every row so mixed-status rows stay identifiable.
- Native-tool coverage per language is unchanged and already documented in `README.md`.

## Verification plan

- `bun run test` and `bun run check` pass.
- Retry: a first failure that matches then succeeds, asserting exactly two attempts; exhausted retries yield exactly one hint; a non-eligible or mutating method with a matching error is not retried; a raw `request` with an eligible method name is not retried; stop during the delay aborts the retry; a timeout is not retried.
- Line mapping: the real-CLI ast-grep oracle is updated for the 1-based output line, and a fixture with non-zero start/end lines asserts columns unchanged, pass-through fields retained, and both `symbol_ids` paths.
- Workspace: a `workspace_symbols` fixture with mixed in-workspace and outside URIs plus a malformed URI covers default exclusion and `include_external=true` inclusion, filtered `totalSymbols`/`truncated`, and the existing truncation case unchanged.
- Diagnostics: cached `receivedAt` is asserted present on both cache branches and absent otherwise, with the `DiagnosticsResult` interface updated.
- No change is made to the internal 0-based math of `positionAtByteOffset` in `src/language-service/protocol/semantics.ts`.

[Roadmap](../roadmap.md) · [Delivery board](../board.md)
