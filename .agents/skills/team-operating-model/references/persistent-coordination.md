# Persistent Team Coordination

Apply whenever this skill is active (real team = primary + ≥1 separate worker; no solo/simulated exception), when a bound role is resumed/replaced, or for accepted-task consolidation.

## Session request continuity

Resolve the originating session's external root **first** (`SESSION_DIR`; never guess identities or silently switch stores). Start with `SESSION_DIR/board.md` (YAML: scope, harness/session, single designated owner), a Mermaid `kanban` projection, request/task/team link index, and append-only **Requests and history** section.

- Before acting on each substantive request, append faithful quotation, constraints, and stable session-local ID (`R001`; never reuse IDs). Preserve compatible earlier requests; append source-backed corrections/cancellations/supersessions naming affected IDs.
- Link each request to **one** owning board and all affected canonical task roots (resolve before access; links ≠ permissions; never move/duplicate task records).
- Add team boards only for independent streams (`SESSION_DIR/teams/<team-id>/`). Team boards own their lifecycle history; session status views are derived/read-only.
- Source/history entries and role checkpoints are append-only; projections (columns, status, diagram, index) are mutable only after appending supporting events.
- Columns: `Inbox → Active/Blocked → Review → Closed`. Machine completion = `Review`. Close only on explicit acceptance, cancellation, or supersession **and** closure of all linked tasks. Cancellation/supersession never sets `accepted_by_user: true` or authorizes consolidation.
- One writer per board/history; record writer transfer and outgoing quiescence before replacement writes.
- Restoration: session entry/history → task/team links → own role → task/roster → approved plan. Reconcile all request IDs (including closed) before handoff. Missing identity/source, conflicting metadata, inaccessible storage, duplicate ownership, or failed capture blocks only affected continuation (retain unsaved payload in conversation; never fabricate capture or silent fallback store).

## Roles and session binding

Two orthogonal identities: **runtime capability** (main vs. worker) and **permanent job role** (stable scope within a task). Every dispatched session binds one immutable `task_id` + `role_id`:

| Guard | Rule |
|---|---|
| Same-pair only | Exact task-role match + non-retired roster binding. |
| Single active | At most one in-flight/assigned actor per role. |
| Stable job only | Distinct review/test/consolidation jobs require a new role + fresh session. |
| No cross-task | Session bound to task A cannot take a role in task B. |
| No retired reuse | Retired session IDs never reused; replacements are always fresh. |
| No invented IDs | Reserve pending slots without fabricating harness IDs. |

## Onboarding and replacement

Load mandatory guidance/safety rules and memory protocol first; resolve originating session entry before `TASK_DIR` (`TASK_DIR=MEMORY_DIR`). Fresh replacement reads in order: (1) `roles/<role-id>.md`, (2) task record and role roster, (3) current approved plan. Validate identity and restore knowledge before acting. Block on identity mismatch, retired binding, missing/stale checkpoint, unapproved/stale scope, duplicate ownership, or unproven quiescence. Retirement: stop/complete outgoing work first, preserve checkpoint with retirement provenance, update roster.

## Role checkpoints (append-only)

After each completed or interrupted slice, append (never rewrite prior bytes):
- Approved plan revision + unit; restored sources confirmed.
- Changed outputs with `PASS`/`FAIL`/`UNVERIFIED` evidence.
- Blockers and next safe action.

Failed capture → `CHECKPOINT_PENDING`; no substantive continuation until authorized recovery. Read-only reviewers write only explicitly permitted own-role memory.

## Periodic monitoring

Assign one owner; record target, interval, endpoint, last observation, timer ID, and next check due in the existing task checkpoint. Arm the native wait/background timer **before** returning to other work, consume each result, and rearm while in scope. Keep waiting in a command (not an LLM timer worker); never claim monitoring continues after losing its wake-up.

## Shared proportionate plans

Plans are jointly crafted and versioned by primary. Execution pins approved revision and unit; revalidate new approved scope before continuing. Cast size follows actual uncertainty above the minimum (primary + ≥1 real worker).

## Accepted-task consolidation

Triggered **only** by recorded user acceptance (never machine `PASS` or `TASK_COMPLETE`). Recruit a fresh, dedicated, **report-only** consolidator returning scored candidates (no long-term writes, `consolidated` flips, archive, eviction, Git, or external effects). Applying proposals requires subsequent explicit human approval. Never silently replace the consolidator with main.

## Responsibility split

- Launch/replacement & bounded handoff → dispatch capability + worker contract (or main skill §2; never solo/simulated fallback).
- Record schema & checkpoints → scoped memory + this file's task-role schema.
- Delivery loop & release gate → [Delivery](delivery.md).
- Joint plan deliberation & design challenge → [Deliberation](deliberation.md) / [Design acceptance](design-acceptance.md).
