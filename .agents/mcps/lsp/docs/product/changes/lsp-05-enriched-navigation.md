---
audience: LSP MCP product owner and maintainers
purpose: Record the approved LSP-05 enriched-navigation change, its design contract and its verification plan
---

# LSP-05 — Enriched navigation, symbol bodies and paired measurement

On 2026-12-24 the owner approved the four items below, including the "worth scoping" and "worth adding" suggestions from the SpannerCG/SWELSP comparative research report. This note records the approved contract and its verification plan; it does not implement it.

Google released SpannerCG on 19 December 2026 (`cloudspannerecosystem/spannercg`), a static CI-built code graph with one aggregate `spannercg_explore` tool and a conditional rules file. It is not derived from SWELSP (arXiv:2612.29124); its README credits CodeGraph by Colby McHenry. The published claim of up to 50% fewer tokens and 65% fewer tool calls comes from undisclosed internal A/B tests. An outside 72-run test found tool calls down in 5/6 tasks but total tokens down in only 1/6, new-input tokens up 71–206%, a first-request tax of about 2,200 tokens, and large aggregate payloads that stay in context and are re-billed. SWELSP's ablation reports that navigation tools alone hurt Pass@1 (−5.0/−4.7 percentage points), while enrichment of search output is the load-bearing mechanism. This MCP is a live-LSP, disk-backed bridge over the fresh working tree: it already has LSP-first guidance in AGENTS.md across five harnesses with grep disabled in OpenCode and Pi, registers 12 tools in `src/protocol/tools/index.ts:17-30`, has opt-in `symbol_ids` on `ast_grep_search` (`src/protocol/tools/ast-grep-search.ts:33-39`), batch `resolve_symbols` (`src/protocol/tools/resolve-symbols.ts:38-143`), caps in `src/language-service/protocol/semantics.ts:8-20`, cold-start retry in the LSP client, workspace-scoped `workspace_symbols`, diagnostics `receivedAt`, and 1-based ast-grep match lines.

The stack stays unchanged: Bun, TypeScript, `zod@4`, `@modelcontextprotocol/sdk@1`, the ast-grep CLI and the existing LSP client. No new dependencies are approved. The existing layout stays: one file per tool under `src/protocol/tools/` and pure helpers in `src/language-service/protocol/semantics.ts`. All four items preserve the existing 12-tool surface; no 13th tool is added.

## A. Symbol enrichment defaults on (`ast_grep_search`)

> **Superseded whole-match anchor:** [LSP-06](lsp-acceptance-fixes.md) attaches `symbol` only when `rangeWithin` confirms `match.start >= symbol.range.start && match.end <= symbol.range.end` for the whole match range, with no warning or ancestor retry on failure; `resolve_symbols` reference sites remain point containment. The historical contract remains unchanged.

> **Superseded line-basis and payload:** [LSP-06](lsp-acceptance-fixes.md) maps every reported match line, including nested ranges, to 1-based `cat -n` lines, drops the duplicate top-level `lines` array, and updates README line/column basis text instead of keeping the old basis. The historical contract remains unchanged.

> **Superseded match metadata and README basis:** [LSP-07](lsp-compact-navigation.md) replaces absolute match `file` with the workspace-relative display path (including `symbol.address` paths) and drops `charCount`, keeping 1-based lines and native 0-based columns; this supersedes the payload, line-basis and README wording at `docs/product/changes/lsp-05-enriched-navigation.md:18,22,24`. The historical contract remains unchanged.

- In `src/protocol/tools/ast-grep-search.ts:35-38`, the `symbol_ids` schema default changes from `false` to `true`: `z.boolean().default(true)`. The handler stays structurally the same: the early `if (!symbol_ids) return result(found)` at `src/protocol/tools/ast-grep-search.ts:45` remains the opt-out path.
- Explicit `symbol_ids: false` returns exactly today's plain result: no `symbol`, no `symbolWarnings` key, and no LSP session is acquired. The plain output equality is the existing `result(found)` behavior.
- With `symbol_ids` omitted or explicitly `true`, behavior is exactly today's `symbol_ids: true` behavior (`src/protocol/tools/ast-grep-search.ts:47-107`): `matches` stays a flat, ordered array with the optional per-match `symbol: { address, name, kind, file, line, character }` (smallest-enclosing symbol, 1-based UTF-16 selection anchor, opaque `<path>:<line>:<col>::<Scoped/Name>` address), and the response includes `symbolWarnings: string[]` (empty when no warnings).
- All LSP-03 caps and degradation stay unchanged: `caps.augmentFiles = 30`, `caps.augmentSymbolsPerFile = 500`, `caps.augmentWarnings = 20` (`src/language-service/protocol/semantics.ts:17-19`), one `textDocument/documentSymbol` call per distinct file, non-fatal per-file degradation with `symbolWarnings`, files over cap or over the flat symbol cap stay plain, and the ast-grep `warnings` field is unchanged.
- The `ast_grep_search` description at `src/protocol/tools/ast-grep-search.ts:32`, the server instructions at `src/server.ts:8` (default-on enrichment with `symbol_ids: false` opt-out) and `README.md:71` are updated to state the new default and opt-out, with README keeping the existing line/column basis text.
- Tests that exercise pure CLI behavior without enrichment pass `symbol_ids: false` explicitly. `tests/ast-grep.ts` asserts default-on no-LSP degradation and explicit-false plain output only; default-on enrichment and omitted-versus-explicit-`true` parity are asserted in `tests/e2e.ts`.

### Supersession of LSP-03

This supersedes the historical default-false clause ("defaulting to false") of LSP-03 at `docs/product/changes/augmented-search.md:16` (line 14 there is the supersession pointer). That note gets one clearly labeled blockquote pointer line after its `## A. ast_grep_search gains symbol_ids` heading, preserving every historical contract sentence unchanged:

> **Superseded default:** [LSP-05](lsp-05-enriched-navigation.md) makes `symbol_ids` default to true; explicit `symbol_ids: false` is the opt-out. The historical contract below is preserved unchanged.

All other LSP-03 contract text, including the explicit-false output and caps, remains in force.

## B. Grouped references in `resolve_symbols`

For each successful `resolve_symbols` entry's `references` digest, keep the existing `{ locations, totalLocations, truncated }` fields unchanged and primary (`src/protocol/tools/context.ts:118-142`, called from `src/protocol/tools/resolve-symbols.ts:118-122`). Add a bounded grouped view derived from the same returned `locations` slice (the first `caps.references = 100` normalized reference locations, in the same order).

### Field names and shape

When grouping succeeds for a non-empty references digest, `references` also carries:

```json
{
  "locations": [{"location": "src/caller.ts:7:10", "preview": "return target()"}],
  "totalLocations": 2,
  "truncated": false,
  "groups": [
    {
      "caller": {
        "address": "src/target.ts:2:10::target",
        "name": "target",
        "kind": "Function",
        "file": "src/target.ts",
        "line": 2,
        "character": 10
      },
      "sites": ["src/target.ts:2:10"]
    },
    {
      "caller": {
        "address": "src/caller.ts:2:10::caller",
        "name": "caller",
        "kind": "Function",
        "file": "src/caller.ts",
        "line": 2,
        "character": 10
      },
      "sites": ["src/caller.ts:7:10"]
    }
  ],
  "groupsTotal": 2,
  "groupsTruncated": false
}
```

- `groups[i].caller` is the enclosing-symbol anchor for that group, using the same fields and semantics as the `ast_grep_search` `symbol` object: `{ address, name, kind, file, line, character }`, 1-based UTF-16 selection anchor, `address = <display>:<line>:<character>::<containers/name>` (`src/protocol/tools/ast-grep-search.ts:89-99`). `caller` is `null` for locations with no enclosing symbol, including locations whose URI is not a file URI or lies outside the workspace.
- `groups[i].sites` is an ordered `string[]` of call-site location lines (`path:line:character`, identical to the matching `locations[j].location` strings). Previews are not duplicated in `groups`; consumers read them from `locations`.
- Groups appear in first-seen order of their first location in `locations`; sites inside a group keep `locations` order. The key is the caller address plus the `null` key.
- `groupsTotal` is the number of distinct caller keys (including the `null` key when present) among all returned reference locations. `groupsTruncated` is `true` exactly when at least one returned location is absent from `groups` because of the caps below.
- The existing ordered flat `locations` array remains the primary compatibility field and is never reordered or removed.

### Lookup and shared helpers

- Lookups use a batch-scoped `textDocument/documentSymbol` cache for one `resolve_symbols` call, keyed by canonical file URI. The cache stores both settled successes and settled failures, so a file is looked up at most once per batch call even when multiple entries reference it. For each distinct in-workspace file among an entry's returned reference locations, a cache miss triggers the lookup: acquire the session, require `documentSymbolProvider` (`semantics.requireCapability`), call `textDocument/documentSymbol`, flatten with `flattenDocumentSymbols` (`src/language-service/protocol/semantics.ts:230-265`), and map each location start with `smallestEnclosing` (`src/language-service/protocol/semantics.ts:281-298`). `caps.augmentFiles = 30` applies per entry: a 10-entry batch touches at most 300 distinct lookup files/calls, with no more than one call per canonical URI. The smallest-enclosing and anchor-address logic is extracted into a shared pure helper in `semantics.ts` and used by both `ast_grep_search` enrichment and reference grouping; no duplicated selection rule.
- The digest is computed for every successful row; definition digests are unchanged. Validation, pre-fetch of all entries, row ordering, `entry` echoes and failure rows stay as in `src/protocol/tools/resolve-symbols.ts:49-141`.

### Caps and payload bound

Add to `caps` in `src/language-service/protocol/semantics.ts:8-20`:

- `referenceGroups: 20` — maximum groups in `groups`.
- `referenceGroupsChars: 6000` — maximum `JSON.stringify(groups).length` in UTF-16 code units.

Grouping uses the existing lookup caps `caps.augmentFiles = 30` distinct lookup files and `caps.augmentSymbolsPerFile = 500` flattened symbols per file. Build `groups` by walking the returned `locations` in order; stop adding when the next group would exceed 20 groups or the next group/site would make `JSON.stringify(groups).length` exceed 6000, then set `groupsTruncated: true`. This gives a deterministic prefix, leaves `locations` complete, and bounds the added payload per entry to at most 6000 characters of serialized `groups` plus the fixed `groupsTotal`/`groupsTruncated` fields.

### Non-fatal degradation

Degradation keeps only the flat digest `{ locations, totalLocations, truncated }`: omit `groups`, `groupsTotal` and `groupsTruncated` entirely (no grouped field, no extra warning field). Omit the grouped fields when:

- the returned `locations` array is empty; or
- any required lookup fails for that entry: a referenced file's session lacks `documentSymbolProvider`, session acquire or read fails, `textDocument/documentSymbol` fails, more than `caps.augmentFiles = 30` distinct in-workspace reference files in that entry's returned locations need lookup, or a file's flattened symbols exceed `caps.augmentSymbolsPerFile = 500`.

Degradation never changes the row's `ok` status, flat `locations`, `totalLocations` or `truncated`. Shared batch-scoped file-lookup results (settled successes and settled failures) are reused by every row; only per-entry cap/truncation and grouped-key omission decisions are isolated per entry. Reference locations outside the workspace or with non-file URIs are not lookup failures; they map to the `caller: null` group when grouping succeeds. The `resolve_symbols` description (`src/protocol/tools/resolve-symbols.ts:42-43`) and `README.md:73` state that references carry grouped references when all required document-symbol lookups succeed within caps; otherwise only flat locations are returned (covering empty locations, over-30 files, over-500 symbols per file, acquire/read failure, and `documentSymbol` failure), with flat `locations` always primary.

## C. Bounded symbol bodies in `definition`

`definition` (`src/protocol/tools/definition.ts`) gains one input property alongside `positionShape`: `include_body?: boolean`, `z.boolean().default(false)` (`positionShape` is defined at `src/protocol/tools/context.ts:111-115`). No new tool is registered; `src/protocol/tools/index.ts:17-30` stays at 12 tools.

- With `include_body` omitted or `false`, the output and provider behavior are exactly today's: `locationDigest` at `src/protocol/tools/definition.ts:59` and the row shape at lines 60-68 are unchanged, no `bodies` key is added, and no `textDocument/documentSymbol` call is made.
- With `include_body: true`, the same definition digest gains a `bodies` array aligned element-for-element and index-for-index with `locations` (same length, at most `caps.definition = 10`; empty definition results get `bodies: []` while keeping the existing `note`).

### Output shape

> **Superseded definition body shape:** [LSP-08](lsp-compact-affordances.md) removes `preview` from `locations` rows when `include_body: true`, removes `location` from every `bodies` entry, replaces the six-field `symbol` object with one `anchor` address string, and leaves skipped entries only `{ skipped }`; `bodies` alignment, skip reasons, body bounds and `include_body` false/omitted legacy output stay unchanged. The historical shape below is preserved unchanged.

Each `bodies[i]` is either a body entry or a skipped entry:

```json
{
  "location": "src/target.ts:2:10",
  "symbol": {
    "address": "src/target.ts:2:10::target",
    "name": "target",
    "kind": "Function",
    "file": "src/target.ts",
    "line": 2,
    "character": 10
  },
  "startLine": 2,
  "endLine": 5,
  "body": "function target() {\n  return 1\n}\n",
  "truncated": false
}
```

or

```json
{ "location": "src/target.ts:2:10", "skipped": "malformed-range" }
```

- `location` equals the matching `locations[i].location`.
- Body entries carry `symbol` with the same anchor fields and address rule as `ast_grep_search`/grouped references, `startLine`/`endLine` (both 1-based and inclusive), verbatim `body`, and `truncated`.
- Skipped entries carry only `location` and `skipped`, with one of: `"outside-workspace"`, `"no-provider"`, `"lookup-failed"`, `"no-enclosing-symbol"`, `"malformed-range"`, or `"payload-cap"`. Target classification follows an ordered rule with no double mapping: first, a non-file URI, a path outside the canonical workspace root, or an in-workspace target that does not exist or is not a regular file maps to `"outside-workspace"`; only after confirming a readable regular workspace target, any session acquire/recipe/sync/read error, `textDocument/documentSymbol` error, or flattened-symbol cap overflow (`caps.augmentSymbolsPerFile = 500`) maps to `"lookup-failed"`. A readable workspace target whose session lacks `documentSymbolProvider` maps to `"no-provider"`.

### Range, text and caps

> **Superseded body-slice start:** [LSP-06](lsp-acceptance-fixes.md) makes `sliceTextRange` walk `startOffset` backward while it is past the line start and `content[startOffset-1]` is a space or tab, never crossing a newline or passing non-whitespace; any contiguous same-line spaces/tabs immediately before the symbol (including after earlier code) are included, while `endOffset` and `startLine`/`endLine` formulas stay unchanged. The historical contract remains unchanged.

> **Superseded definition body selection:** [LSP-06](lsp-acceptance-fixes.md) uses the kind-preferred anchor path for definition bodies, so a non-preferred target (`Property`, `Field`, `Variable`, `EnumMember`) selects the outer preferred-kind `Class`, `Function` or `Module` body, with raw smallest-enclosing fallback. The historical contract remains unchanged.

- For each target definition location, acquire and sync the target file's session (cache per distinct target file within the call), require `documentSymbolProvider`, call `textDocument/documentSymbol` once per distinct target file, flatten (`semantics.ts:230-265`) and select `smallestEnclosing(symbols, target.start.line, target.start.character)` (`semantics.ts:281-298`) using the definition location's normalized 0-based start (`src/language-service/protocol/semantics.ts:161-183`). The body range is the enclosing symbol's full `range` (the document/containing range, not `selectionRange`).
- `startLine = range.start.line + 1`. `endLine = range.end.character === 0 && range.end.line > range.start.line ? range.end.line : range.end.line + 1` (1-based inclusive line of the last character in the range; an exclusive end at column 0 of the next line does not count that next line).
- `body` is the exact slice of the synced/disk content between the 0-based LSP start and end offsets, computed through an exported body-slice/offset helper in `src/workspace/edits.ts` that reuses the existing `lineStarts`/`lineEnd`/offset line math and terminator rules (`\r\n`, `\n`, `\r`) rather than duplicating those rules in `semantics.ts`. This respects the existing import direction (`src/workspace/edits.ts` imports `Position0` from `semantics.ts`, never the reverse). It preserves original line endings and any trailing newline inside the range; it never trims, normalizes, or injects line numbers or ellipsis markers, so the text can be used directly in an edit. Offsets require integer non-negative positions, a valid line and character within that line's UTF-16 length, and an end offset strictly greater than start; otherwise the entry is `skipped: "malformed-range"`.
- Add to `caps` in `src/language-service/protocol/semantics.ts:8-20`: `symbolBodyChars: 8000` (per-symbol limit) and `symbolBodiesChars: 16000` (total body-text limit across one definition digest). Process `bodies` in `locations` order. If a body exceeds `symbolBodyChars`, keep its first 8000 UTF-16 code units verbatim and set `truncated: true`. Maintain the remaining total budget of 16000; if the remaining budget is zero, emit `{ location, skipped: "payload-cap" }`; if the body (after the per-symbol cut) exceeds the remaining budget, keep the prefix fitting the remaining budget and set `truncated: true`. The sum of all `body` string lengths in a digest never exceeds 16000; payload is bounded by that body text plus fixed metadata for at most 10 entries.
- Degradation is non-fatal: skip reasons replace only that entry's body, other locations and the definition provider row remain `ok`, and no provider failure row is produced for body lookup problems. The definition description (`src/protocol/tools/definition.ts:27-28`) and `README.md` (`Start here` at line 18 and the advanced-calls section) document `include_body` and its default-off behavior.

## D. Dirty-tree freshness regression and paired measurement

### D1. Dirty-tree freshness regression

Fixture: a temporary workspace with a `.git` directory and no commits. `tests/fake-lsp.ts` gains a synced-document map updated on `didOpen` and `didChange` (`tests/fake-lsp.ts:111-118`) and a configurable `dirtyFile` mode (enabled for `dirty.rs`) whose `textDocument/definition`, `textDocument/references` and `textDocument/documentSymbol` responses are computed from the last document content the server received, not from static literals (`tests/fake-lsp.ts:150-184`). The mode computes: `target` declaration at the line containing `function target`, selection anchor at the `target` identifier; `target` documentSymbol range from the declaration line start to the line after the closing `}` at column 0; `caller` symbol similarly for `function caller`. Its references result is the declaration location once, followed by each distinct non-declaration line containing `target()` (the call inside `caller`), deduplicated by `path:line:character` and preserving line order, so the initial result is exactly `dirty.rs:1:10` then `dirty.rs:5:10`; the declaration line `function target() {` must not produce a duplicate or extra site. The fake LSP gains a configurable `syncLogFile` option (path passed through launcher environment): each `didOpen`/`didChange` appends one deterministic line `open:<version>` or `change:<version>`, and `dirtyTreeCheck` reads that file directly rather than relying on an incidental hover response.

Test `dirtyTreeCheck` in `tests/e2e.ts`:

1. Write uncommitted `dirty.rs`:
   `function target() {\n  return 1\n}\nfunction caller() {\n  return target()\n}\n`
2. Warm the `rust` fake LSP and assert initial behavior: `definition` at the call site (`line 5, character 10`) returns location `dirty.rs:1:10`; `references` returns exactly `dirty.rs:1:10` then `dirty.rs:5:10` (declaration line not duplicated); `resolve_symbols` for that call site returns flat `references.locations` containing both locations and `references.groups` with the `caller` `caller` group (`address` `dirty.rs:4:10::caller`, `sites` `["dirty.rs:5:10"]`) and the `target` declaration group (`address` `dirty.rs:1:10::target`, `sites` `["dirty.rs:1:10"]`); default `ast_grep_search` (no `symbol_ids`) at the call-site byte offset returns `symbol.address` `dirty.rs:4:10::caller` and `symbolWarnings: []`, while explicit `symbol_ids: false` returns plain output without `symbolWarnings`; `syncLogFile` contains exactly `open:1`.
3. Overwrite `dirty.rs` on disk without committing and without restarting the MCP or language server:
   `// dirty edit\nfunction target() {\n  const changed = 2\n  return changed\n}\nfunction caller() {\n  return target()\n}\n`
4. Assert after the edit: `syncLogFile` contains exactly `open:1` then `change:2`; `definition` at the moved call site (`line 7, character 10`) returns `dirty.rs:2:10`; `references` returns exactly `dirty.rs:2:10` then `dirty.rs:7:10`; `resolve_symbols` returns those new flat locations and groups `caller.address` `dirty.rs:6:10::caller` (`sites ["dirty.rs:7:10"]`) and `target.address` `dirty.rs:2:10::target` (`sites ["dirty.rs:2:10"]`); default `ast_grep_search` at the new call-site byte offset returns `symbol.address` `dirty.rs:6:10::caller`, `symbol.line` 6, `symbol.character` 10 and `symbolWarnings: []`; `definition` with `include_body: true` at the call site returns the new declaration body `function target() {\n  const changed = 2\n  return changed\n}\n` with `startLine: 2`, `endLine: 5`; the on-disk file content is unchanged by these read tools.

### D2. Paired measurement harness

Place a local deterministic harness at `tests/measure.ts` (no external LLM, no paid API, no new dependencies). `package.json:8` wires suites as an explicit file list (`tests/text.ts`, `tests/ast-grep.ts`, `tests/e2e.ts`, `tests/startup.ts`, `tests/native-quality.ts`, `tests/rdf.ts`), so a new file cannot join `bun run test` without a package.json change. Instead, `tests/e2e.ts` imports and awaits the harness's exported runner, keeping `bun run test` wiring unchanged; `bun --no-env-file tests/measure.ts` also runs it standalone as a documented script.

The harness runs scripted navigation tasks through the MCP tool handlers over the existing fake LSP and ast-grep fixtures, with each feature on/off:

- `ast_grep_search`: off = `symbol_ids: false`; on = `symbol_ids` omitted (default true).
- `resolve_symbols`: off = fake LSP without `documentSymbolProvider` (flat locations only); on = fake LSP with `documentSymbolProvider` (flat plus `groups`). Off is the documented degradation path.
- `definition`: off = `include_body: false` (or omitted); on = `include_body: true`.

For each scenario it measures MCP tool-call count (`toolCalls`), serialized payload bytes (`payloadBytes`, sum of UTF-8 byte lengths of each tool result's `content[0].text`), an explicitly labeled token proxy `tokenProxy = payloadBytes / 4` (bytes/4, not an LLM token count), wall time `wallMs` (monotonic local elapsed milliseconds), and correctness assertions (`correct: boolean`, `failures: string[]`). `toolCalls`, `payloadBytes`, `tokenProxy` and correctness (`correct`, `failures`) are deterministic for the fixed fixtures and scripted inputs; `wallMs` is advisory and noisy, is not asserted for equality, and does not gate correctness. Correctness checks assert the exact expected fields for each mode (plain versus symbol-enriched output, flat versus grouped references, definition without versus with verbatim bodies) and require each paired run to execute the same number of scripted tool calls.

Exact stdout output is one JSON object:

```json
{
  "harness": "lsp-05-paired-measurement",
  "note": "Local deterministic measurement through MCP tool handlers against the fake LSP. Token proxy = serialized UTF-8 payload bytes / 4. Not an LLM token count, not an agent-cost or task-success benchmark; correctness and payload metrics are deterministic for fixed fixtures, while wallMs is advisory local time and noisy.",
  "tokenProxyFormula": "payloadBytes / 4",
  "scenarios": [
    {
      "name": "ast_grep_search",
      "mode": "off",
      "toolCalls": 1,
      "payloadBytes": 0,
      "tokenProxy": 0,
      "wallMs": 0,
      "correct": true,
      "failures": []
    }
  ],
  "pairs": [
    {
      "name": "ast_grep_search",
      "offToolCalls": 1,
      "onToolCalls": 1,
      "toolCallDelta": 0,
      "offPayloadBytes": 0,
      "onPayloadBytes": 0,
      "payloadBytesDelta": 0,
      "offTokenProxy": 0,
      "onTokenProxy": 0,
      "tokenProxyDelta": 0,
      "offWallMs": 0,
      "onWallMs": 0,
      "wallMsDelta": 0,
      "bothCorrect": true
    }
  ]
}
```

`scenarios` has exactly the six entries (`ast_grep_search`, `resolve_symbols`, `definition` × `off`, `on`) in that order; `pairs` has the three corresponding pairs in the same feature order. Deterministic fields are `toolCalls`, `payloadBytes`, `tokenProxy`, `correct` and `failures` (and their pair deltas/`bothCorrect`); `wallMs` and its deltas are advisory noisy observations only, never deterministic output and never asserted for equality. The process exits non-zero when any `correct` or `bothCorrect` is `false`, or when a reported deterministic measurement is not a finite non-negative number. The limitation is stated prominently in the JSON `note`, in this note, and in the harness documentation in `README.md`: it measures local serialized tool payloads and calls, not agent token cost or task success. `tests/e2e.ts` invokes the runner and asserts the report fields and correctness booleans; the standalone script prints the JSON report.

## Verification plan

- From the LSP package directory, `bun run test`, `bun run check` and `git diff --check` pass after implementation. No checks are run for this documentation unit.
- Static tool list stays exactly the same 12 tools in `tests/e2e.ts:35-48`, `tests/ast-grep.ts` and `tests/startup.ts`: `ast_grep_search`, `definition`, `diagnostics`, `format`, `hover`, `lean_goal`, `references`, `rename`, `request`, `resolve_symbols`, `symbols`, `workspace_symbols`; no 13th tool. `tests/startup.ts` and the e2e surface checks still assert the same list.
- `tests/text.ts` adds pure-helper cases for the exported body-slice/offset helper in `src/workspace/edits.ts` (1-based `startLine`/`endLine`, exclusive end at column 0 of the next line, CRLF preserved verbatim, UTF-16 surrogate/code-unit positions, no injected line numbers, malformed/out-of-bounds/empty range rejection), per-symbol 8000 and total 16000 character caps with `truncated`/`payload-cap`, and `semantics.ts` grouped-reference anchor/address/site/ordering/cap helper behavior including the 20-group and 6000-character caps.
- `tests/ast-grep.ts` has no LSP fixture and keeps only `default-on degrades with symbolWarnings without an LSP` (the existing no-LSP PATH case uses the default) and explicit `symbol_ids: false` plain-output assertions (no `symbolWarnings`, no `symbol`), updating plain CLI cases to pass `symbol_ids: false`; the `mapped` mode case asserts explicit `symbol_ids: false` plain output and default-on degradation. Default-on enrichment and omitted-versus-explicit-`true` parity belong to `tests/e2e.ts`.
- `tests/e2e.ts` extends the fake LSP fixtures (`tests/fake-lsp.ts`) and adds:
  - default-on enrichment parity: omitted `symbol_ids` output equals explicit `true`, explicit `false` equals the pre-change plain output and makes zero `documentSymbol` calls;
  - grouped references: `references.locations` unchanged; `groups` caller anchors and site strings; first-seen order; `caller: null`; batch-scoped lookup cache keyed by canonical URI caching settled successes and failures, so there is at most one `documentSymbol` call per distinct reference file per batch call (call counter) with shared results reused across rows while per-entry caps/truncation/key omission stay isolated; per-entry 30-file cap; all six degradation/omission cases (grouped keys absent, row still `ok`) including empty locations, over-30 files, over-500 symbols, acquire/read failure, and `documentSymbol` failure; 20-group cap and 6000-character serialized cap set `groupsTruncated: true` while `locations` stays complete;
  - definition bodies: `include_body` omitted/false returns exactly today's output and makes zero `documentSymbol` calls; true returns aligned `bodies` with symbol anchor, verbatim body, 1-based inclusive line span, per-file `documentSymbol` dedupe, each skip reason (`outside-workspace`, `no-provider`, `lookup-failed`, `no-enclosing-symbol`, `malformed-range`, `payload-cap`) including a missing-target fixture that maps to `outside-workspace` (not `lookup-failed`) and no double mapping, empty-definition `note` plus `bodies: []`, and 8000/16000 character truncation flags;
  - `dirtyTreeCheck` exactly as specified in D1 (uncommitted edit, deterministic `syncLogFile` lines `open:1` then `change:2` read directly, deduplicated references, updated definition/references/resolve_symbols/default-on ast_grep_search/include_body results, read tools do not mutate disk);
  - paired-measurement check asserting the D2 JSON schema, six scenario records, three pairs, labeled token proxy, deterministic fields versus advisory noisy `wallMs`, configurable correctness failures, and `bothCorrect` for all pairs.
- Tool descriptions in `src/protocol/tools/ast-grep-search.ts:32`, `src/protocol/tools/resolve-symbols.ts:42-43` and `src/protocol/tools/definition.ts:27-28` are updated for default-on `symbol_ids`/false opt-out, grouped references, and `include_body`; `src/server.ts:8` instructions state default-on enrichment with `symbol_ids: false` opt-out; `README.md:18`, `:71`, `:73` and the advanced-calls/measurement text are updated to match.
- `docs/product/changes/augmented-search.md` carries only the single labeled supersession pointer line above; `docs/product/board.md` adds the LSP-05 kanban node and table row with the owner-approval and contract-recorded basis while LSP-03 and LSP-04 remain In progress unchanged.

## Design review

An independent read-only design challenge on 2026-12-24 returned `REQUEST_ONE_CORRECTION` with four blocking and six minor findings, all resolved in this revision: batch-scoped lookup cache with per-entry file caps and row-isolated omission decisions; ordered target classification for definition bodies; deduplicated dirty-tree reference rule and deterministic `syncLogFile`; the LSP-free `tests/ast-grep.ts` boundary; `edits.ts` body-slice helper ownership; `src/server.ts` instruction updates; corrected supersession citation; precise grouped-reference degradation wording; explicit separation of deterministic payload/correctness metrics from advisory `wallMs`; and the missing-target test coverage. No chat transcript is recorded here.

[Roadmap](../roadmap.md) · [Delivery board](../board.md)
