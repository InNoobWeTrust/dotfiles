---
audience: Maintainers extending or wiring the remote-memory MCP
purpose: Resolve scoped sources, search notes and check formal graph claims
scope: External memory, project scratchpads, lexical search and graph operations
---

# remote-memory MCP

[Project glossary, ontology, facts and guardrails](docs/GLOSSARY.md)

Resolve scoped memory, search notes, query RDF facts and validate SHACL constraints. `resolve_root` returns the absolute path of one
external memory scope so the agent can edit its notes and formal sources directly; this server
never edits memory documents. `create:true` may create directories and `.scope.md` metadata only. Project formal sources stay in their owning scope’s `docs/`. Reusable project working knowledge can live in `<git-root>/.agents/memories`. A project that keeps its specs in external memory uses the existing
`repository` scope. Task plans and checkpoints use the `task` scope.
Use `resolve_scratchpad` for disposable files that agents working on the same repository can reuse.

```text
agent → resolve_root(scope, identities) → absolute path (+ .scope.md on create)
agent → resolve_scratchpad(repo_id, create?) → absolute path in the user cache
agent → index/search(target) → in-process MiniSearch BM25+ ranking + csv-parse CSV parsing
     ← counts/skips/paths or BM25 results ← fresh in-memory corpus every call; no persistent index
```

## Product documents

- Current specifications: [Durable memory and search](docs/product/capabilities/memory-and-search.md) · [Project scratchpads](docs/product/capabilities/project-scratchpads.md)
- [Formal retrieval and validation (RM-02)](docs/product/changes/context-graphs.md)
- [Settled decisions](docs/product/decisions.md) · [Scratchpad change (RM-01)](docs/product/changes/repository-scratchpads.md)
- [Outcome roadmap and verification](docs/product/roadmap.md) · [Delivery board](docs/product/board.md)

## Run and verify

`bin/mcp-remote-memory` starts with Bun. Scope resolution and lexical search run in-process. Graph calls use the [shared offline uv runtime](../README.md#rdf-runtime) with RDFLib, OWL-RL and pySHACL. Bun resolves the pinned libraries directly from versioned imports
into the launcher's private cache (see [startup coordination](../README.md#startup-coordination));
there is no subproject installation step or local dependency tree:

```sh
bun run test                         # stdio tests for the public tools
bunx --bun --package @biomejs/biome@2.5.15 biome check .
```

Bun resolves `minisearch@7.2.0`, `csv-parse@7.0.3/sync`, SDK@1 and Zod@4 at
runtime; `--no-install` is deliberately absent so Bun can resolve versioned imports.
A first run needs network access if the libraries are not yet
in Bun's cache; subsequent cached runs can be offline. No `bun install` is required. Strict typechecking
needs the available Node declarations and versioned-import mappings appropriate to the environment.
The E2E suite launches `bin/mcp-remote-memory` directly and forwards `BUN_INSTALL_CACHE_DIR`, which
the launcher respects, so a writable scratch cache can be used without changing the checkout. It also
searches the five real skill CSV catalogs.
For a genuinely cold server check, set `REMOTE_MEMORY_E2E_SERVER_CACHE_DIR` to a different empty
writable cache directory; otherwise the client's imports may have warmed the server's dependencies.
Reuse both cache directories for a subsequent offline run.

## Tools

`resolve_root({scope, ...identities, create?})` — scopes and required identity fields:
`harness`→`harness`, `repository`→`repo_id`, `task`→`repo_id,task_id`, `session`→`harness,session_id`.
IDs match `[A-Za-z0-9][A-Za-z0-9._-]{0,127}`. Irrelevant identity fields are rejected. Returns
`structuredContent {path, scope, identities…, schema_version:1}`; the migration client relies on
`structuredContent.path`. Only `create:true` creates the default base and scope subtree (0700) and writes
`.scope.md` (flat YAML: `schema_version`, `scope`, exactly the identity fields). Metadata is verified on
each time a tool resolves a memory target and mismatches fail closed; nonempty directories without metadata are
never adopted.

`resolve_scratchpad({repo_id, create?})` returns `{path, repo_id}` in both JSON text and
`structuredContent`. Use the same caller-selected repository ID as for memory. For example, call
`resolve_scratchpad({"repo_id":"dotfiles","create":true})`, then write temporary files directly in
`structuredContent.path`. Omit `create` for lookup. A missing directory produces a tool error.
Repeated creation preserves existing contents. Agents sharing the exact repository ID share the directory.
On a case-insensitive filesystem, a request for `project` fails if `Project` already owns the directory.
The cache may be cleared at any time. Store material needed for recovery in durable memory.

The path is `$XDG_CACHE_HOME/agent-scratch/repos/<repo_id>`. An unset, empty or relative
`XDG_CACHE_HOME` uses `$HOME/.cache`, which requires an absolute `HOME`. The cache directory
is canonicalized, must belong to the process user, and must exclude group and other write access.
Each directory below it on the scratchpad path must be an owned directory with mode 0700.
Resolution rejects symlinks in these components and locations in Git worktrees. Only `create:true`
creates missing directories. Scratchpad resolution uses its own cache namespace independently of
`MEMORY_ROOT` and `XDG_DATA_HOME`.

The stdio suite exercises discovery, lookup without creation, concurrent creation, content reuse
and separation between IDs and durable memory. It verifies that lookup never returns another
ID's directory, including for case-only variants. It checks the HOME fallback and rejects invalid inputs, unsafe permissions,
symlinks and worktree locations.

`index({target})` / `search({target, query?, limit?10, fields?, filters?})` — targets are exactly:
`{kind:"memory", scope, ...identities, subdirectory?:"."}` (verified scope, Markdown only, `.scope.md`
excluded) or `{kind:"directory", path:absolute, files?:relativePaths[]}` (canonicalized root; exact
relative files, not patterns). Directory mode deliberately bypasses scope metadata and is not an
authorization boundary. `query` (≤512 chars, 1..32 Unicode word tokens, OR-joined) is required unless
nonempty `filters` retrieve CSV rows deterministically with score 0. `fields` selects CSV searchable
columns (not output projection); `filters` are case-sensitive exact equality ANDed before ranking; both
error on non-CSV candidates. Text hits carry path, 1-based line range and a bounded snippet (4096 UTF-8 bytes,
`truncated` flag); CSV hits carry full relative path, 1-based record number, optional `id`, bounded row
data (4096 serialized UTF-8 bytes; trailing columns omitted when necessary) and `truncated`. Ranking is
MiniSearch's BM25+ at library defaults (`k` 1.2, `b` 0.7, `d` 0.5), terms OR-combined with no prefix or
fuzzy expansion; library scores are negated only to keep the lower-is-better wire order, then deterministic
score/path/locator tie-break is applied before `limit`. `index` returns counts, bytes, skip
reasons and indexed relative paths.

### Verify or retrieve a graph

Use `sparql_query` to retrieve or infer facts. Use `shacl_validate` to check whether named data meets a SHACL Core constraint. Both take one `target`, one query or shapes `file`, a nonempty list of Turtle `dataFiles` and an explicit `inference` mode (`none`, `rdfs`, `owlrl`, or `both`). Operations read the current sources. Missing inputs, an unavailable runtime and processing failures produce tool errors.

For the two calls below, set `path` to the absolute path of this package's `docs/` directory. Retrieve the graph tools declared in the package's own knowledge base by passing these arguments to `sparql_query`.

```json
{"target":{"kind":"directory","path":"/project/remote-memory/docs"},"file":"GLOSSARY.md#graph-tools","dataFiles":["facts.ttl"],"inference":"none"}
```

The expected rows name `shacl_validate` and `sparql_query`. To check the same facts with `shacl_validate`, use the package’s standalone shapes.

```json
{"target":{"kind":"directory","path":"/project/remote-memory/docs"},"file":"guardrails.shapes.ttl","dataFiles":["facts.ttl"],"inference":"none"}
```

Within a private scope, replace `target` with the selected memory identity, for example `{"kind":"memory","scope":"task","repo_id":"shop","task_id":"refunds"}`. A locator such as `review.md#refund-limit` selects one `turtle` or `sparql` fence whose first content line is `# id: refund-limit`. Give each selected block a stable ID. The containing document is the base for relative IRIs. Prose and unselected examples stay outside the computation. Inspect the focus node, path and constraint in a nonconforming report, and check target coverage even when the report conforms. Up to 100 rows, triples or violations are returned. [Full graph contract](docs/product/changes/context-graphs.md)

### Example calls

#### Session-first request tracking

Resolve the actual originating harness/session pair before organizing requests or opening linked task memory. Example identities below must be replaced with the real handoff/runtime identities:

```json
{"scope":"session","harness":"opencode","session_id":"session-example","create":true}
```

Bind the returned path as `SESSION_DIR`; read/manage `board.md` there with ordinary file tools. `create:true` is intentional authorized creation, not a read-only lookup; omit it when resolving an existing scope. The board contains Mermaid Kanban, task/team links and append-only request/history entries; projections are refreshed from those records, not independent status authority.

Resolve each linked task separately using its recorded `repo_id`/`task_id`, as below, and retain its canonical root. Store those identities and the resolved path beneath the session Kanban; no relocation is needed. Links do not grant access and neither resolver nor search follows them automatically. Optional `teams/<team-id>/board.md` directories beneath the session root, or links to existing authorized team roots, need no new scope/API. Each board has one writer; session displays of team progress derive from the owning team boards.

#### Task and search examples

Resolve a task directory, then read/edit Markdown directly at the returned absolute path:

```json
{"scope":"task","repo_id":"dotfiles","task_id":"release-notes","create":true}
```

Search only that task's `decisions` subtree (which must already exist):

```json
{"target":{"kind":"memory","scope":"task","repo_id":"dotfiles","task_id":"release-notes","subdirectory":"decisions"},"query":"deployment rollback","limit":3}
```

For a skill catalog, call `search` with an absolute directory and an exact file, not a glob.
Replace `/home/agent/.agents` with your actual shared skill location:

```json
{"target":{"kind":"directory","path":"/home/agent/.agents/skills/working-principles","files":["assets/catalog.csv"]},"query":"surgical","fields":["id","use_when","perspective"],"limit":3}
```

The matching `implementation` row includes its record number and full row (including `reference`);
`fields` changes what is searched, not which columns are returned. To retrieve that exact row without
ranking, omit `query` and pass `"filters":{"id":"implementation"}` instead. Resolve catalog reference
paths relative to the selected skill directory. Existing specialized CLI searches remain available;
their scores, aliases and shortcuts are not reproduced here.

## Environment and safety

Base: `MEMORY_ROOT` (absolute, must already exist — a missing custom mount is never recreated or
replaced) else `${XDG_DATA_HOME:-$HOME/.local/share}/agent-memory`. The base is canonicalized once per
process, must stay present, and is refused inside a Git worktree. Paths:
`harnesses/<h>/global`, `repos/<repo>/private`, `repos/<repo>/tasks/<task>`, `harnesses/<h>/sessions/<s>`.
Scope conventions are not filesystem ACLs; host-local paths need the same filesystem namespace or a
user-supplied mount, and normal filesystem permissions still apply.

Encounters: memory walks fail closed on symlinks below the root, non-UTF-8 Markdown and unreadable or
changed files. Custom recursive walks skip and count hidden entries, the documented build/dependency
names (`.git`, `node_modules`, `__pycache__`, `.venv`, `venv`, `dist`, `build`, `target`), symlinks,
binary/non-UTF-8 and unreadable/changed files; explicit custom files allow hidden text but reject
`.git` internals, symlinks, escapes and unreadable files (binary content is skipped and counted). Hard
bounds: 2000 files, 10000 entries, depth 16, 1 MiB/file, 32 MiB total, 20000 chunks/rows; violations
error without partial success. Each index/search builds one ephemeral in-process corpus under those same
bounds; in-process search is synchronous and therefore has **no hard preemptive timeout** — the former
30-second subprocess deadline and 8 MiB stdout / 64 KiB stderr caps were process-specific semantics of the
deleted child process and are not replaced by a fake timer around synchronous work.

## Boundaries

No consolidation, hooks, reminders, sync, auth, cloud adapters, glob/grep, file management or persistent
database. No score/boost/alias/shortcut parity with the older CLI catalog scripts; those scripts remain
for specialized operations, and skills may prefer generic CSV search.

For path resolution, see [Durable memory and project scratchpads](src/scopes/README.md).
For tool registration, wire schemas and target selection, see [MCP tool interface](src/protocol/README.md).

`src/retrieval/corpus/corpus.ts` owns the bounded FS walk, change detection, chunking and
strict CSV parsing. `src/retrieval/engine.ts` owns ephemeral MiniSearch BM25+ ranking and response
validation. `src/server.ts` handles startup and server lifetime.
Startup loads the SDK before dynamically importing the engine;
the [shared startup guard](../README.md#startup-coordination) also prevents competing MCP dependency
loads from racing over Bun's cold cache.
Extend by documented schema/engine behavior with an
advertised or rejected test branch; do not add generic RPC or arbitrary executable arguments.
