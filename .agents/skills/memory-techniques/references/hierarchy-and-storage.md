# Hierarchy and Storage — Capture and Recall

Every read/write starts here. Templates and frontmatter resilience tables live in [Storage templates](storage-templates.md).

## Resolve scope and `MEMORY_DIR`

Apply [scope resolution](scopes.md#resolve-then-manage-files-directly), print the selected scope + absolute `MEMORY_DIR`, and stop affected persistence if unavailable. Create only the needed subtree (`TASK_DIR=MEMORY_DIR`; never nest `tasks/<task-id>/`). Markdown + YAML frontmatter holds scope, provenance, and review metadata; native files/named blocks own formal assertions. Indexes are disposable. Never scan another reachable scope; start at the root's entry point.

## Short-term & long-term rules

- **Short-term** (`short-term/<created-stamp>--<branch-slug>--<topic-slug>.md`): unbounded, append-only during a session. Board projections may refresh from events without rewriting history/checkpoints. Fail open on missing fields (see [Storage templates](storage-templates.md#frontmatter-resilience-fail-open-toward-inclusion)); **stop** on `schema_version` mismatch (current: `1`).
- **Long-term** (`long-term/{project,environment,corrections}.md`, `topics/<topic>.md`, `INDEX.md`): size-limited, grows **only** via approved Consolidate. `corrections.md` is append-only (no silent rewrites).
- **Content quality gate:** terse bullets, invariants first, durable/generalizable only. Promote only **stable, non-obvious** facts whose absence forces complex rediscovery. Exclude quick-read facts, generic tool knowledge, one-off notes, volatile line details, and fast-changing behavior.
- **Rename/delete hygiene:** update active pointers inside the selected scope's `long-term/` and indexes in the same change; scan and remove stale rows after deletion.

## Agent coordination (`MEMORY_DIR/`)

Store internal plans (`plans/<feature>/plan.md`), slice phase specs (`plans/<feature>/phases/<##>-<slice>.md`), and consensus boards (`consensus/<topic>.md`) in `MEMORY_DIR`—**never `docs/`**. Owning project/subproject `docs/` holds shared glossary, ontology, fact links, and guardrails.

## Session request continuity

Resolve the **originating** harness-session root and bind `SESSION_DIR` (never guess IDs or duplicate stores). Maintain `SESSION_DIR/board.md`:

1. YAML: `kind: session-board`, `memory_scope: session`, actual `harness`, `session_id`, designated `owner`.
2. `## Kanban` — mutable Mermaid projection of recorded events ([example](storage-templates.md#kanban-diagram-example)).
3. `## Request and task/team links` — request ID, owning board, task scope identities, resolved paths (incl. team ID/root/board).
4. `## Requests and history` — append-only source and event log (kept at end).

- **Ingest before acting:** assign stable session-local IDs (`R001`, `R002`, ...); never reuse/renumber. Append source/quote, constraints, linked tasks, evidence/blocker, and next action. Preserve compatible prior requirements; append only source-supported corrections/cancellations/supersessions naming affected IDs.
- **Route, do not relocate:** one owning board per request. Resolve linked task roots in their own scopes; links are navigation, never ACLs. Optional team boards live in `teams/<team-id>/` (not a new scope); session views of team status are read-only derived projections.
- **Update & close:** append lifecycle evidence *before* refreshing Kanban/status (`Inbox`, `Active`, `Blocked`, `Review`, `Closed`). Machine completion → `Review`. Close only when **all** linked tasks close by explicit acceptance, cancellation, or supersession (never set `accepted_by_user: true` on cancel/supersede). Closure ≠ archival or consolidation.
- **One writer:** one owner per board file; record writer transfer + quiescence before replacement writes.
- **Restore & reconcile:** read session entry → relevant history → linked task (own role → task/roster → approved plan). Reconcile all request IDs (incl. closed) with owning boards before handoff. Missing identity/source, conflicting metadata, inaccessible storage, duplicate owner, or failed capture blocks only affected continuation; keep payload in conversation and report.

## Capture mode

Use on explicit save/checkpoint/plan requests or required workflow continuity.

1. Resolve scope, `MEMORY_BACKEND`, `MEMORY_DIR` (`TASK_DIR=MEMORY_DIR` for tasks).
2. Pick smallest destination: session requests → `SESSION_DIR/board.md`; working state → `scratchpad.md` or `short-term/<stamp>--<branch>--<topic>.md`; task records → `TASK_DIR/{task,request,plan}.md` or `roles/<role-id>.md` ([task-role records](task-role-records.md)); phases/consensus → `TASK_DIR/{phases,consensus}/`; standalone private plans → private scope `plans/<slug>/plan.md`. New durable candidates go to short-term/role first (never straight to `knowledge/` or `long-term/`).
3. Create only needed dirs, append entry with frontmatter + scope identity, add scope-local pointer if needed (no raw task/private pointers in project index).
4. Print scope, paths, sections touched, and consolidation-pending status. Do not flip `accepted`/`consolidated` markers.

For formal claims, record assertion/rule, evidence, revision, review status, native file/block, graph, and inference setting ([formal capture](formal-capture.md)). Never treat Capture as a Consolidate trigger.

## Recall mode

1. Resolve scope/identities; missing scope = no memory there (never widen automatically).
2. Session work: read `SESSION_DIR/board.md` + history, then linked tasks. Otherwise read `core.md`, `README.md`, or `long-term/INDEX.md`. Tasks: own role → task/roster → approved plan first.
3. Search only selected scope (optional scoped BM25; glob/grep fine). Similar traces → [compaction and step recall](compaction-and-step-recall.md).
4. Verify matching Markdown sources & provenance (ranking ≠ truth). Report `NONE FOUND` explicitly. Ask only when unresolved intent spans distinct tasks/topics. Return minimal summaries.
5. Files in the resolved scope are authoritative over vendor indexes or recollection. For relationship-dependent claims, replay the recorded check ([formal capture](formal-capture.md)).

## Archiving short-term

Set `status: done` when finished. Move to `short-term/archive/` **only with explicit archive approval** (keep full filename; suffix `--2` on collision). Never delete short-term files.

## Stop conditions

- `MEMORY_DIR` missing/unwritable → stop and report.
- Atomic plans/phases/consensus aimed at `docs/` → redirect to `MEMORY_DIR`.
- Multiple active short-term matches in Recall without disambiguation → stop and list.
- Capture would overwrite a `status: done` file → stop; require reopen or new topic.
