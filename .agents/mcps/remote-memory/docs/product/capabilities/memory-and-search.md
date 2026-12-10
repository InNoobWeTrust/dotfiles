---
audience: Product owner, MCP consumers, maintainers
purpose: Current contract for durable-memory resolution and retrieval
scope: External-memory roots and read-only retrieval; excludes disposable cache
---

# Durable memory and search

Use `resolve_root` to find durable memory, and `index` or `search` to read one explicit target. Callers manage the notes themselves. Use [project scratchpads](project-scratchpads.md) for disposable files instead.

### Requirement: Resolve an exact identity-bound scope

Scope-to-key pairs are `harness`→`harness`, `repository`→`repo_id`, `task`→`repo_id, task_id`, and `session`→`harness, session_id`. IDs match `[A-Za-z0-9][A-Za-z0-9._-]{0,127}`; missing or extra identity fields are rejected. Roots map respectively to `harnesses/<h>/global`, `repos/<r>/private`, `repos/<r>/tasks/<t>`, and `harnesses/<h>/sessions/<s>`. Success returns the absolute `path`, `scope`, `schema_version: 1` and the scope's identity fields, both as JSON text and in `structuredContent`.

Omit `create` or pass `false` for lookup. Nothing is created; a missing scope or missing metadata returns an error. With `create: true`, `resolve_root` may create the default base and scope directories; a custom `MEMORY_ROOT` must already exist. A new or empty unmarked scope gets a `.scope.md` containing `schema_version: 1`, the scope and its identity fields. Existing metadata is checked, not rewritten. Mismatches and nonempty unmarked roots are refused.

#### Scenario: An incomplete identity is not reinterpreted

**WHEN** a caller resolves `task` with `repo_id` but no `task_id` **THEN** validation rejects the request rather than falling back to repository scope.

### Requirement: Keep note contents caller-owned

`.scope.md` is the only **file** the resolver writes. Callers read and write their own notes at the returned path. Neither `index` nor `search` creates directories or writes files.

#### Scenario: Caller edits durable content

**WHEN** a caller edits an in-scope Markdown note **THEN** the next retrieval reads it; the server never edits it.

### Requirement: Retrieve from one explicit, bounded target

A target is a memory scope with exact identity and optional existing relative `subdirectory`, or an absolute directory with optional exact relative `files` (not patterns). Lexical indexing and search in a memory scope verify metadata, read Markdown only, and exclude `.scope.md`; paths stay contained. Directory roots are canonicalized, but are not an authorization boundary. Each call rebuilds the corpus: at most 2,000 files, 10,000 entries, 1 MiB/file, 32 MiB total and 20,000 chunks/CSV rows. Recursive walks are limited to depth 16; the depth limit does not apply to an exact `files` list.

A recursive directory scan skips and counts hidden/build entries, symlinks, binary or non-UTF-8 content, and unreadable or changed files. An exact file list skips binary or non-UTF-8 content but errors on symlinks and unreadable or changed files. A memory walk errors on symlinks or on unreadable, changed or non-UTF-8 Markdown.

Both retrieval tools return JSON text. `index` returns counts, bytes, skips and relative paths. `search` adds `kind`-tagged text hits (path, line range, snippet) or CSV hits (path, record, optional `id`, row); hits include score and truncation. Snippets and serialized rows cap at 4,096 bytes. `limit` defaults to 10 (range 1–50).

#### Scenario: Search a subtree without returning sibling notes

- **WHEN** a caller searches an existing task scope with `subdirectory: "decisions"`,
- **THEN** only notes inside `decisions` can match; a note elsewhere in that task is not returned.

To replay a formal claim, use the [graph contract](../changes/context-graphs.md). Its explicit operands select native RDF files or named Markdown blocks in the same scope.

### Requirement: Apply query and CSV filters consistently

Queries allow at most 512 characters and 1–32 Unicode word tokens. Terms are OR-combined. The service negates BM25+ scores so lower wire scores rank first. Ties sort by path then locator; prefix and fuzzy matching are off. CSV `fields` selects searchable columns, not output projection; case-sensitive exact filters are ANDed before ranking. Nonempty filters alone retrieve CSV rows at score 0. Nonempty `fields` or `filters` require a directory target whose candidate files are all CSV; memory targets and any non-CSV candidate are rejected.

#### Scenario: Invalid input produces no partial search

- **WHEN** a caller filters a directory target containing a CSV file and a Markdown note,
- **THEN** the call returns an error, not just the rows from the CSV. A missing query without nonempty filters or a hard-limit violation also fails the request; it does not yield partial results.

## Usage and evidence locators

[Usage examples](../../../README.md#tools) · [wire contracts](../../../src/protocol/contracts.ts) · [tool behavior](../../../src/protocol/tools.ts) · [target selection](../../../src/protocol/targets.ts) · [scope rules](../../../src/scopes/scope.ts) · [ranking and response shape](../../../src/retrieval/engine.ts) · [walk and corpus bounds](../../../src/retrieval/corpus/corpus.ts) · [E2E scenarios](../../../tests/e2e.ts)
