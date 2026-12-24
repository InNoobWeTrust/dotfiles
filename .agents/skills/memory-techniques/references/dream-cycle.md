# Dream Cycle — Consolidation

The **only** path from short-term to long-term memory. Runs on **explicit user request only**—never on Capture, commits, session start, context thresholds, or `last_dream_cycle` age. Phases 1–4 run in order.

Resolve authorized source scope via [Scopes](scopes.md) first. "All entries" means only that scope. Moving task/private items into versioned project knowledge requires explicit privacy classification + human approval of the exact publication.

## Triggers & accepted-task consolidation

- **Triggers:** "consolidate memory", "dream cycle", "run consolidation", "review my notes". ("checkpoint" / "save handoff" = Capture only.)
- **Accepted-task standing consolidation:** when `accepted_by_user: true` is recorded **and** user explicitly requests consolidation, recruit a fresh task-only consolidator scoped to `TASK_DIR/roles/<role-id>.md` + request/plan (no global scan). **Default: report-only.** Apply, marker flips, archive, and eviction each need later explicit human approval. Replacement consolidators restore their own role checkpoint first.
- **Subagent path (recommended):** main agent runs Capture (`consolidated: false`), then dispatches a fresh subagent with only the capture path + `MEMORY_DIR` to run report-only Phases 1–4 (gather, extract, score, propose writes + evictions). **No writes to `long-term/*`, no archive, no flipping `consolidated: true` during report-only.** Surface report to user; apply only after approval.
- **If subagent unavailable:** report and ask whether to proceed in-agent or defer. Never silently substitute.

## Phase 1 — Gather

1. Resolve `MEMORY_DIR` (`hierarchy-and-storage.md`).
2. List `short-term/*.md` with `consolidated: false` **or missing `consolidated`** (fail open per [Storage templates](storage-templates.md)). Include archive only if asked to reconsolidate everything.
3. Read `long-term/INDEX.md` and every bucket file. Compact noisy entries first via [compaction-and-step-recall.md](compaction-and-step-recall.md).
4. Print 1-line summary per entry (file, topic, decisions/blockers count, any fallback used). Stop if nothing to consolidate.

## Phase 2 — Extract candidates

| Short-term section | Bucket | Type |
|---|---|---|
| Key Decision `(finalised)` | `project.md` §Decisions | `project_decision` |
| Constraint | `project.md` §Constraints | `project_constraint` |
| Stable codebase fact | `project.md` §Facts | `project_fact` |
| Command / path / tool discovery | `environment.md` | `environment_*` |
| Explicit user correction | `corrections.md` | `correction` |
| Deep topic detail | `topics/<topic>.md` | `topic_note` |
| Open question owed by user | `project.md` §Open Questions | `open_question` |

Exclude: `(fluid)` decisions, blockers, next steps, raw diffs/transcripts/tool output. Apply the durable/non-obvious content quality gate (`hierarchy-and-storage.md`). Assign stable `snake_case` keys (reuse when refining). Print candidate table before writing.

## Phase 3 — Score & propose/apply writes

Score via [eviction-scoring.md](eviction-scoring.md).
- **Report-only (default):** return scored candidates, exact proposed writes, and short-term files to flip. Mutate nothing.
- **Apply (after human approval):**
  1. Merge over duplicate (existing key → show diff; replace for refinement, append if both hold).
  2. `corrections.md` is user-owned: adds only, no rewrites.
  3. Split topic files at 8 KB soft / 16 KB hard (`-part-2`, etc.).
  4. Regenerate `long-term/INDEX.md` from buckets (single source of truth; no vendor memory fan-out) and bump `last_dream_cycle`.
  5. Set `consolidated: true` and `consolidated_at: <now>` on approved source short-term files. Do not delete here.

## Phase 4 — Propose evictions

1. Re-score all existing long-term rows and check `INDEX.md` limits (`SKILL.md` §Size limits).
2. If any soft limit is exceeded, present ranked lowest-score candidates with byte savings and ask approval to move to `archive/<bucket>/<key>.md`.
3. **Wait for explicit human approval** before moving/archiving/deleting (even when AFK). On approval, follow [eviction-scoring.md](eviction-scoring.md). Never evict from `corrections.md` without an explicit request naming its key.

## Optional: explicit pre-commit checkpoint

Only when user explicitly asks ("checkpoint before committing"). Never automatic on commits:
1. Ensure active short-term Capture covers the commit's workstream.
2. Dispatch report-only subagent consolidation (or ask if unavailable).
3. Surface report for approval; don't block the commit on Phase 4 eviction.
4. Stage `.agents/memories/**` **only** if user explicitly asks to commit memory changes.

## Stop conditions

- Nothing to consolidate → stop after Phase 1.
- Ambiguous correction extraction (disagreement vs. brainstorm) → stop and ask.
- Conflicting keys → show both; do not auto-merge.
- Eviction would touch `corrections.md` → require explicit key name.

## Deliverable

Trigger phrase quoted · subagent path noted · candidate table printed · report-only proposed writes (key/bucket/score) · approved apply updates `INDEX.md`, `last_dream_cycle`, and `consolidated: true` · eviction proposal gated on human approval.
