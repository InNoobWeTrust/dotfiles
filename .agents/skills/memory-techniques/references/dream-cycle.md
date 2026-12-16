# Dream Cycle — Consolidation

The dream cycle is the only path from short-term memory to long-term memory. It runs on **explicit user request only**. It never runs silently — not on every message, not on commits, not on context thresholds.

The cycle has four phases. Phases run in order; do not skip.

Resolve the authorized source scope through [Scopes](scopes.md) first; “all entries” below always means that selected scope, never all external namespaces. A task root already contains `roles/` directly. Name any proposed destination scope separately: moving task/private fragments into versioned project knowledge requires an explicit privacy classification and human approval of the exact publication, not just a relevance score. Do not copy private account, request or session context into Git as part of consolidation.

---

## Triggers

Trigger the cycle when any of these fire:

- User says "consolidate memory", "dream cycle", "run consolidation", "review my notes".

**"checkpoint" and "save handoff" trigger Capture only** — not consolidation. Consolidation requires an explicit consolidation request as above.

Do **not** trigger on:

- Every Capture.
- Individual short-term captures that add a single line to an existing entry.
- Session start.
- A git commit event — commit does not auto-trigger the dream cycle.
- Context length thresholds or session startup.
- `long-term/INDEX.md` age (a stale `last_dream_cycle` timestamp is informational; do not auto-run).

### Accepted-task standing consolidation

When a task's `accepted_by_user` is recorded as `true`, a dedicated fresh consolidator for that task may be recruited:

- **Trigger**: recorded user acceptance event on the specific task + an explicit consolidation request. Not machine PASS, not agent TASK_COMPLETE, not automatic.
- **Scope**: that task's role captures (`TASK_DIR/roles/<role-id>.md`) and its request/plan context. No global memory scan; no cross-task loading.
- **Default: report-only.** The consolidator reads role captures, extracts and scores candidates, and returns a report. It does not write to long-term, flip `consolidated` markers, archive, evict, or touch Git.
- **Apply/markers/archive/eviction**: each requires a subsequent explicit human approval after the report, following the normal approval gates in §Phase 3 and §Phase 4 of this document.
- **Replacement consolidators** restore their own role checkpoint first before running.
- If subagent delegation is unavailable, apply §Fallback if subagent is unavailable; do not silently replace the dedicated consolidator with the main agent.

---

## Subagent consolidation (recommended path)

To avoid main-agent context bloat, the main agent should **Capture** the current work and then **delegate consolidation to a subagent**. The subagent does not need the prior conversation transcript — it only needs the capture note and access to the memory directories.

### When to use

- The user explicitly requests consolidation and the main agent is in the middle of a task.
- The short-term entry is long or mixes multiple workstreams.
- The main agent wants to avoid loading the full `dream-cycle.md`, `eviction-scoring.md`, and `compaction-and-step-recall.md` workflow.

### What the main agent does

1. Resolve `MEMORY_DIR`.
2. Run **Capture** mode: write a self-contained short-term entry for the current work (goal, key decisions, files, next steps, blockers, open questions). Set `consolidated: false`.
3. Launch a subagent with this exact scope:
   - Read the capture note at `<path>`.
   - Read all `short-term/*.md` entries with `consolidated: false` (or missing the field — treat as false).
   - Read `long-term/INDEX.md` and all bucket files.
   - Run the analytical portions of the Consolidate procedure below: Gather, Extract, Score, and prepare an Eviction Proposal if needed.
   - Return a report: candidates, scores, proposed long-term writes, any short-term files that would be flipped to `consolidated: true`, and any eviction proposal.
   - **Do not write to `long-term/*`, do not archive anything, and do not mutate short-term frontmatter during this report-only pass.**
4. Surface the subagent report to the user and ask for approval before writing long-term or archiving.
5. After approval, apply the proposed long-term writes and flip the approved short-term entries to `consolidated: true`. This apply step may be performed by the main agent or by a resumed consolidator, but only after approval.

### Subagent prompt template

```markdown
You are a memory-consolidation subagent. You have no prior conversation context.
Read this capture note: <path>
Resolve MEMORY_DIR = <path>
Run the report-only form of this skill's Consolidate mode on all unconsolidated short-term entries.
Do not write anything to long-term, do not archive anything, and do not flip any short-term file to `consolidated: true` before returning a full report first.
Return:
- Summary of each short-term entry
- Candidate table (key, bucket, type, summary)
- Score for each candidate (with input vector)
- Proposed long-term writes (exact writes that should happen after approval)
- Proposed short-term files to flip to `consolidated: true` after approval
- Eviction proposal if any soft limit is exceeded
```

### Fallback if subagent is unavailable

Report the limitation to the user (e.g. "subagent delegation is unavailable for consolidation"). Ask whether to proceed with in-agent consolidation or defer to a later session. Do not automatically switch to in-agent Consolidate.

---

## Phase 1 — Gather

1. Resolve `MEMORY_DIR` (see `hierarchy-and-storage.md`).
2. List all short-term entries with `consolidated: false`, **including entries where the field is missing entirely** — apply the fallback table in `hierarchy-and-storage.md` §Frontmatter resilience rather than skipping them. Include archive if the user asked to "reconsolidate everything".
3. Read `long-term/INDEX.md` and every bucket file.
4. If any entry is long, repetitive, or mixes multiple failed branches, compact it first using `references/compaction-and-step-recall.md` before extracting durable candidates.
5. Print a one-line summary per short-term entry: file, topic, decisions count, blockers count. Flag any entry where a fallback was applied.

Stop if there is nothing to consolidate.

---

## Phase 2 — Extract candidates

For each short-term entry, extract candidate long-term rows:

| From short-term section | Goes to bucket | Type |
|---|---|---|
| Key Decision marked `(finalised)` | `project.md` §Decisions | `project_decision` |
| Constraint the team must respect | `project.md` §Constraints | `project_constraint` |
| Stable fact about the codebase | `project.md` §Facts | `project_fact` |
| Command / path / tool discovery | `environment.md` | `environment_*` |
| Explicit user correction ("no, don't...", "actually X") | `corrections.md` | `correction` |
| Deep topic detail worth its own file | `topics/<topic>.md` | `topic_note` |
| Open question the user still owes | `project.md` §Open Questions | `open_question` |

Do not extract:

- Decisions marked `(fluid)`.
- Blockers — they belong in the short-term entry only.
- Next Steps — same.
- Raw diffs, transcripts, or tool output.

Before promoting any candidate, apply the add/update threshold from `hierarchy-and-storage.md` §Content quality: promote only stable, non-obvious conventions whose absence would force complex rediscovery. Quick-read facts, generic knowledge, one-off notes, volatile line details, and behavior likely to change soon do not belong in long-term.

Each candidate gets a **stable key** in `snake_case`. Reuse an existing key when the candidate refines the same fact; otherwise mint a new one.

Print the candidate table before writing anything.

---

## Phase 3 — Score and prepare/apply long-term writes

Score each candidate using `eviction-scoring.md` §Scoring function. Same function is used to score existing long-term entries in Phase 4.

This phase has two execution forms:

- **Report-only form (subagent default)**: compute scores, prepare exact write proposals, and return them. Do **not** write to `long-term/*` and do **not** flip any short-term file to `consolidated: true`.
- **Apply form (after human approval)**: perform the approved long-term writes, regenerate indexes, and flip the approved short-term files to `consolidated: true`.

Write rules:

1. **Merge over duplicate**: if a candidate's key already exists in long-term, present a diff. Prefer replace when the new entry is a refinement; prefer append when both variants remain relevant.
2. **Never touch `corrections.md` without a Correction candidate**. Corrections are user-owned. Adds only; no rewrites.
3. **Topic files split** at 8 KB soft / 16 KB hard. When splitting, keep the shared key prefix and append `-part-2` etc.
4. After approved writes, regenerate `long-term/INDEX.md` from the buckets. Every long-term row must appear in INDEX.
5. After approved writes, bump `last_dream_cycle` in INDEX frontmatter.
6. After approved writes, set `consolidated: true` and `consolidated_at: <now>` in each approved source short-term file. Do not delete short-term files here — archiving is a separate step in `hierarchy-and-storage.md`.

**Single source of truth**: `long-term/INDEX.md` and its buckets are canonical. Do not fan out writes to any external environment-managed memory store — that couples memory to a specific vendor and breaks portability.

---

## Phase 4 — Score existing long-term, propose evictions

1. Re-score every existing long-term row using the same scoring function.
2. Check size limits from INDEX frontmatter (see `SKILL.md` §Size limits table).
3. If any soft limit is passed, list the lowest-scored rows with their scores and the size reduction each eviction would achieve.
4. Present the eviction proposal:

```
DREAM CYCLE — EVICTION PROPOSAL
==============================
Limits: index_entries_soft=40 (current 43), total_kb=132 (soft 128)
Ranked candidates (low score first):
1. env_old_docker_flag         score=0.12  bucket=environment.md  Save ~90 B
2. legacy_api_shape             score=0.18  bucket=topics/api.md    Save ~1.4 KB
3. deprecated_deploy_playbook   score=0.22  bucket=topics/deploy.md Save ~2.1 KB
Action requested: approve to move to archive/<bucket>/<key>.md
```

5. Wait for human approval. Do not move, archive, or delete anything before the user approves — regardless of AFK status or autonomy settings.
6. On approval, follow `eviction-scoring.md` §Archive-then-delete protocol.

Never evict from `corrections.md` without an explicit user request naming the correction key.

---

## Optional: Pre-commit memory checkpoint (explicit only)

This section applies only when the user explicitly requests a pre-commit memory checkpoint (e.g., "checkpoint before committing", "save memory before commit"). It is **not** an automatic trigger — commits do not invoke this workflow unless the user asks.

When the user explicitly requests a pre-commit checkpoint:

1. Coverage check: if no active short-term entry covers the commit's workstream, run a Capture (`hierarchy-and-storage.md` §Capture mode) before running the cycle — there is nothing to consolidate from a conversation that was never recorded. Capture procedure: look for an active (non-`done`) short-term entry for the current branch/workstream; if absent or stale, run `SKILL.md` Capture mode and write a self-contained short-term entry (goal, status, decisions, next steps, blockers).
2. **Default to subagent consolidation**: delegate to a subagent using §Subagent consolidation above. The subagent runs the report-only form of Phases 1–4 and returns a report.
3. If subagent delegation is unavailable, report the limitation and ask whether to proceed in-agent or defer. Do not silently substitute the main agent.
4. After using the requested subagent path or receiving explicit approval for in-agent fallback, run the report-only form of Phases 1–4 and return the report for user approval before any writes. Approval-gated apply work may happen immediately after approval or in a follow-up apply pass.
5. Show the eviction proposal from Phase 4 but do **not** block the commit on eviction. Eviction can defer to the next dream cycle.
6. If any long-term files were changed during an approved apply pass, include them in the commit **only if the user asked to include memory changes**. Do not silently stage `.agents/memories/**`.

---

## Stop conditions

- Nothing to consolidate → stop after Phase 1 with a one-line report.
- Correction extraction is ambiguous (was the user disagreeing or brainstorming?) → stop and ask.
- Conflicting keys in short-term entries → stop and present both to the user; do not auto-merge.
- Phase 4 would evict from `corrections.md` → stop; require an explicit correction-key argument.

---

## Deliverable

- [ ] Trigger named (explicit user request — user's exact phrase quoted).
- [ ] Subagent path noted if used; subagent report surfaced to user before long-term writes.
- [ ] Candidate table printed before writing (Phase 2).
- [ ] Report-only pass lists proposed long-term writes with keys, buckets, and score.
- [ ] Apply pass regenerates `long-term/INDEX.md` and bumps `last_dream_cycle`.
- [ ] Apply pass flips approved short-term entries to `consolidated: true`.
- [ ] Eviction proposal presented (Phase 4); no moves, archives, or deletions without explicit user approval.
