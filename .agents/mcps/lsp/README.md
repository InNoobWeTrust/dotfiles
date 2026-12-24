---
audience: Coding agents and MCP maintainers
purpose: Navigate code and check changes with installed language servers and native linters
scope: Read-only queries and diagnostics; explicit single-server rename and format
---

# LSP MCP

[Project glossary, ontology, facts and guardrails](docs/GLOSSARY.md)

**Pass a file. No setup calls.** The bridge reads current files from disk, selects installed tools, and manages language-server sessions for you.

## Start here

| Need | Call |
|---|---|
| Understand a file without reading all of it | `symbols({file})` — compact `startLine-endLine:column lowercase-kind scoped/name` outline with 1-based UTF-16 anchors and inclusive range ends; default `depth: 1` (`0..3`), while `includeLocals: true` returns the legacy hierarchical digest |
| Follow an outline | Pass a `symbols` anchor as the 1-based `line`/`character` to `definition({..., include_body: true})` for a bounded verbatim enclosing-symbol body; or use `definition`, `references`, or `hover` directly |
| Resolve several anchors at once | `resolve_symbols({entries})` — ordered definition/reference rows for up to 10 positions |
| Check a change | `diagnostics({file})` — language-server checks **and native lint** |
| Find a symbol across the project | `workspace_symbols({query, file})` — server-matched, client-ranked workspace symbols; `include_external: true` adds dependencies and malformed server items after in-root matches |
| Inspect a Lean 4 proof state | `lean_goal({file, line, character})` — verbatim `$/lean/plainGoal` text and goals |
| Apply a deliberate edit | `rename` or `format` — these **write files** |

Paths are workspace-relative, or absolute inside the workspace. Positions are **1-based UTF-16** line/character coordinates. Files synchronize automatically; do not send `didOpen` or manage sessions yourself.

```json
{"file":"src/app.py"}
```

Use that input with `diagnostics`. It returns an **array**, for example a language-server result followed by Ruff's lint result. Language-server lookups return arrays even when only one provider answers.

**Read each provider's status:**

| Status | Meaning |
|---|---|
| `ok` | Check completed; inspect its findings, not just the status |
| `unavailable` | Required executable was not found |
| `not-applicable` | No applicable server or required project configuration is missing |
| `error` | Check failed, timed out, or produced invalid output |

Language-server digests are in `data`; native lint findings are in `diagnostics`. Results identify the provider and evidence source. `totalDiagnostics`, `truncated`, and `caps` disclose limits; an unavailable or failed checker is **not a clean check**.

## Native quality checks

`diagnostics` uses the project's own rules. It does not enable every optional rule or replace project configuration.

| Files | Complementary checker |
|---|---|
| Python | Ruff |
| JavaScript / TypeScript | ESLint; requires project configuration and any needed parsers/plugins |
| Bash / sh | ShellCheck — **not zsh** |
| YAML | yamllint; GitHub Actions workflows also use actionlint |
| Markdown | markdownlint-cli2, using read-only stdin input |
| Turtle (`.ttl`, including `.shapes.ttl`) and SPARQL queries (`.rq`, `.sparql`) | RDFLib syntax diagnostics using the shared `uv` runtime |
| CSS and related stylesheets | Stylelint; requires project configuration |
| Go | Staticcheck, from the containing module |
| Rust | Cargo Clippy, from the containing crate |

Go/Rust analysis is project-scoped; results identify findings outside the requested file. Clippy may compile code and write build artifacts. Linters and language servers execute installed code and may load project plugins: use **trusted workspaces**, just as you would with the tools directly.

Markdown uses stdin and disables configured glob expansion so `fix: true` cannot rewrite source files. This applies workspace-root Markdownlint configuration; subdirectory overrides are not applied, and each result reports that limitation.

Normally, pass only `file`. For a focused check, `diagnostics` also accepts `server` (language-server recipe), `tools` (native checker IDs), and `timeoutMs` (positive execution-time override). Defaults are 30 seconds per file-scoped checker and 120 seconds per project-scoped checker; the effective bound is returned, and a timeout is an error rather than a pass. Override it for a larger project instead of repeatedly retrying at the same bound.

Magic-number rules are useful warnings, **not proof that a limit belongs in the design**. Ruff's `PLR2004`, for example, does not catch every arithmetic threshold and must be enabled in project configuration.

## Edits and advanced calls

- **`rename` / `format`:** One preference-ordered default language server performs the edit. They apply edits to disk, including supported file operations; disk-drift validation and best-effort rollback protect against stale or failed writes. A server lacking the capability returns an error; linters are not edit fallbacks.
- **`ast_grep_search`:** Compact structural pattern search with authoritative native byte offsets, metavariables, and optional replacement previews. It never applies edits. Match `file` values are workspace-relative (and match `symbol.address`); `charCount` is omitted. All reported match and nested range lines are **1-based**; columns remain native 0-based ast-grep offsets. The duplicate top-level `lines` array is omitted, while `text`, language, ranges, metadata, replacement fields, and custom passthrough keys remain. A bounded FIFO queue allows one active request plus four pending requests under the same 30s/4MiB stdout/64KiB stderr process caps. By default it performs one LSP document-symbol lookup per matched file and attaches a navigation-ready **1-based UTF-16** symbol anchor only when the preferred enclosing symbol contains the whole match. Set `symbol_ids: false` for plain output with no LSP. `symbolWarnings` reports non-fatal unavailable-LSP or lookup-cap failures; matches remain plain when enrichment is unavailable.
- **`workspace_symbols`:** Matching is server-matched, client-ranked by lowercased exact, prefix, substring, case-insensitive subsequence, then rest, with stable server order within tiers. Default results exclude items whose reported URI does not resolve inside the canonical workspace root, so totals and truncation reflect the filtered set. Set `include_external: true` to retain all server items and totals, ordered as in-root ranked items, resolvable external file URIs ranked, then malformed items; external workspace-symbol paths are displayed compactly as `~/...` inside the canonical home or by basename outside it.
- **`resolve_symbols`:** Batch definition and reference digests for 1-10 1-based UTF-16 anchors. It validates the full batch before provider work and returns one ordered row per input, including per-entry failures. Every row retains `entry` as its sole request-identity echo; successful `data` contains only `definition` and `references`. References carry grouped references when all required document-symbol lookups succeed within caps; otherwise only flat locations are returned (including empty locations, over-30 files, over-500 symbols per file, acquire/read failure, and `documentSymbol` failure), with flat `locations` always primary.
- **`definition`:** Omitted/`false` preserves `{location, preview?}` rows byte-for-byte with no bodies and no document-symbol lookup. `include_body: true` strips previews from each `{location}` row and appends index-aligned bodies: `{anchor, startLine, endLine, body, truncated}` or exactly `{skipped}` for non-fatal enrichment failure; the opaque anchor matches `ast_grep_search`/`resolve_symbols`. Bodies keep the 8,000-character per-symbol and 16,000-character total caps; an empty definition keeps `bodies: []` and its note.
- **`request`:** Advanced, single-server raw LSP call. Managed synchronization and lifecycle methods are refused. It is not the normal navigation/checking path.

### Paired local measurement

Run `bun --no-env-file tests/measure.ts` for the LSP-05 paired off/on scenarios. The harness reports local MCP tool calls and serialized UTF-8 payload bytes through the fake LSP, plus `tokenProxy = payloadBytes / 4`; correctness uses fixed assertions. It is **not** an LLM token count, agent-cost benchmark, or task-success benchmark. `wallMs` is advisory local timing and is intentionally noisy; it is not asserted for equality. The same runner is imported into `tests/e2e.ts` so the report schema and deterministic correctness path run with `bun run test` without changing `package.json`.

Code navigation uses the first installed matching language-server recipe.

| Files | Servers in preference order |
|---|---|
| JavaScript / TypeScript | TypeScript 7's native server (`tsgo --lsp --stdio`), then `typescript-language-server` with a compatible tsserver |
| Rust | `rust-glancer lsp`, then `rust-analyzer` |
| Markdown | `marksman server` |
| Python | `ty`, `pyrefly`, `pyright`, then `basedpyright` |
| Lean 4 | `lake serve`, then `lean --server` |

Other recipes cover TOML (Tombi), Go, Bash, Dockerfile, Typst, Makefile, YAML, JSON, HTML, CSS, Vue, and Tailwind. See [recipes](src/language-service/discovery/recipes.ts) for commands and limitations.

## Lean 4 goals

`lean_goal` reads the Lean 4 proof state at a 1-based UTF-16 position in a `.lean` file through the active language-server session. It sends `$/lean/plainGoal` and returns the usual one-element provider array with `data.rendered` and `data.goals` copied **verbatim** — no trimming, truncation or renamed goals. Set `term_goal: true` to also send `$/lean/plainTermGoal` and receive its raw result as `termGoal`.

When the position has no goal, `data` is `{"rendered": null, "goals": [], "note": "No goal at this position."}` (or preserves an empty `rendered` string from the server). A missing Lean toolchain reports `unavailable`; a server failure reports `error` with the server message.

The Lean recipe lists `lake serve` before `lean --server` as a preference order for discovery: it selects the first installed recipe and does not retry `lean --server` at runtime if a `lake` process starts and then fails. The project root is the nearest ancestor of the file containing `lakefile.toml`, `lakefile.lean`, or `lean-toolchain`, and the server launches there. The MCP never installs Lean; a toolchain must already be installed and on `PATH`.

## Check RDF syntax

Pass a `.ttl`, `.shapes.ttl`, `.rq` or `.sparql` file to `diagnostics` and inspect the `rdflib` provider. When the Turtle parser supplies no location, the finding points to the beginning of the file. Use the remote-memory MCP to evaluate a query or apply a set of shapes to named facts. [Graph calls and examples](../remote-memory/README.md#verify-or-retrieve-a-graph)

## Install and verify

The dotfiles [Pixi manifest](../../../.pixi/manifests/pixi-global.toml) owns the `lsp` environment. From the dotfiles root, `./bootstrap.sh --full` copies that manifest and installs/updates optional environments, **along with its other bootstrap effects**. For an already synchronized live manifest, `pixi global update lsp` updates only this environment. The MCP itself never installs tools.

For RDF syntax diagnostics, set up the [shared uv runtime](../README.md#rdf-runtime). For an ontology replay, use the [worked SPARQL and SHACL checks](../../skills/project-foundation/references/domain-ontology.md#check-an-inference).

Run `bin/mcp-lsp` with the intended project as its working directory, or use the existing harness configuration. Bun and the installed executables must be on PATH. Lean 4 support uses an already installed Lean toolchain (`lake` or `lean`); the MCP never installs it. Sessions expire automatically and close with the MCP process; no discover/start/stop ceremony is needed.

`mcp-lsp` runs from source and loads that source when the MCP process starts. After editing LSP MCP source, restart the harness MCP service (for example, `opencode service restart`) before expecting agents to observe the new behavior.

Pixi's shared `lsp` environment exposes the TypeScript 7 compiler as `tsgo` and installs Marksman. On x86-64 Linux, `./bootstrap.sh --full` also installs Rust Glancer from the `trim21-pkgs` channel into `lsp-x86_64`. With a synchronized live manifest, `pixi global update lsp-x86_64` updates that environment alone. Put Pixi's bin directory before any other Rust Glancer installation on the harness PATH. On other platforms the MCP can use a separately installed Rust Glancer or rust-analyzer.

To verify a fresh MCP process, call `definition` on a TypeScript function call and a Rust function call, and `symbols` on a Markdown file with a heading. Check the returned declaration locations, heading, and provider IDs (`typescript-native`, `rust-glancer`, and `markdown`). Eligible read-only LSP methods make at most three total attempts with 500 ms then 1000 ms backoff when a server reports that work is still resolving or indexing; any attempt timeout is terminal. The final error retains one hint after retries. Raw `request` calls never retry but cold-start errors receive the same hint. With only rust-analyzer installed, the same Rust lookup should resolve through `rust`.

From this package, `bun run test` runs the regression/E2E checks and `bun run check` runs Biome without fixes. Coverage of a real tool is distinct from the existing protocol fixtures; missing optional tools must be reported, not presented as verified integration.

Maintainers: [tools](src/protocol/tools/) adapt MCP calls, [language-service](src/language-service/) owns LSP discovery/sessions, [quality](src/quality/) runs native checks, and [workspace](src/workspace/) owns paths and edits. The [shared startup guard](../README.md#startup-coordination) and the existing executable launch path are unchanged.

The [delivery board](docs/product/board.md) tracks package changes. See [LSP-01](docs/product/changes/agent-code-navigation.md) for navigation and [LSP-02](docs/product/changes/rdf-checks.md) for RDF diagnostics and the graph tool handoff.
