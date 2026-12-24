# Task-Role Records

Canonical schema under `TASK_DIR=MEMORY_DIR` (never nest `tasks/<task-id>/`). Plain Markdown + YAML frontmatter, directly editable/auditable.

## Task record (`TASK_DIR/task.md`)

YAML: `kind: task`, `task_id` (immutable slug), `status` (`active | ready-for-acceptance`), `created` (ISO 8601), `accepted_by_user: false` (true **only** on recorded user acceptance event with source—never machine PASS or agent `TASK_COMPLETE`), `consolidated: false` (true only after approved Consolidate apply pass).

Body: **Outcome & authority** · **Session request refs** (if any) · **Permanent role roster** (role ID, responsibility, session binding, role path) · **Declared acceptance criteria** · **Evidence & lifecycle** · **Append-only event log**. Primary owns roster & event log; roles edit only their own role record.

## Role record (`TASK_DIR/roles/<role-id>.md`)

YAML: `kind: task-role`, `task_id` (immutable, matches parent), `role_id` (immutable slug from roster), `created`, `consolidated: false`.

Body: **Role contract** (owned scope + non-goals) and **Append-only checkpoints** (never rewrite prior bytes). `consolidated` flips `true` only during an approved Consolidate apply pass.

## Checkpoint format

```markdown
## <slice or event> (<ISO date>)
### Restored sources
- Role record / Task record & roster / Plan rev <N> unit <name>
### Decisions and outputs
- [Changed files, decisions, PASS / FAIL / UNVERIFIED]
### Blockers
- [Blockers or NONE]
### Next safe action
- [Next step or CHECKPOINT_PENDING]
```

If capture fails mid-slice, record `CHECKPOINT_PENDING` with exact payload + target path; do not resume or authorize replacement until confirmed. Keep observations, inferences, and unknowns distinct (source, revision, conditions; no hidden-reasoning dumps).

## Session-binding contract

Each session binds to exactly one `task_id` + `role_id`:
- **Same-pair only** with non-retired roster binding; **single active** actor per role; **no cross-task reuse**.
- **Stable job only** (distinct review/test/consolidation job needs new role + fresh session).
- **No retired reuse** and **no invented session IDs**. Plan changes require re-reading/revalidating before continuing.

## Replacement & retirement

1. Complete/stop outgoing actor; 2. Append retirement checkpoint; 3. Primary retires binding in roster with provenance; 4. Fresh actor loads mandatory rules + memory protocol, resolves originating session if supplied, then reads **in order**: (a) own role record → (b) task record & roster → (c) approved plan.
**Block fresh actor** on: identity mismatch, retired binding, conflicting missing/stale checkpoint, duplicate owner, or unproven outgoing quiescence.

See [Scopes](scopes.md) and [Hierarchy and storage](hierarchy-and-storage.md).
