---
name: memory-techniques
description: "Capture or recall scoped memory, manage preferences and role checkpoints, or run requested consolidation and eviction."
metadata:
  prototype-scope-revised: "2026-10-16"
  review-task: "Inspect the next 1–2 cross-harness uses."
---

# Memory Techniques

Working memory, execution tracking, consensus, and project knowledge.

## Hard rules

1. Short-term sources/checkpoints are unbounded and append-only; boards, status/owner, and link indexes are rebuildable projections (record events first). Long-term grows **only** via approved consolidation.
2. Consolidation, eviction, archive, and long-term writes are proposals until explicitly approved. Capture, completion, context pressure, age, or size never trigger a dream cycle.
3. Agent plans/coordination belong in the scoped memory root, never `docs/`. Git-tracked reusable knowledge → `<git-root>/.agents/memories/`. Sensitive repo and raw task/session context stay outside Git.
4. Markdown + YAML frontmatter owns scope, source, and review status; formal assertions have one editable source. Indexes are disposable.

Load [Hierarchy](references/hierarchy-and-storage.md) and [Scopes](references/scopes.md) before any read/write; never fall back to another dir. For formal claims, record meaning + check and replay on handoff ([Formal capture](references/formal-capture.md)).

## Modes

Name mode and print scope + `MEMORY_DIR` before file ops.

| Intent | Mode | Load |
|---|---|---|
| Save/checkpoint prefs, lessons, plans, consensus | Capture | Hierarchy §Capture; [scoped context](references/scoped-context.md) |
| Resume/restore prior work | Recall | Hierarchy §Recall; [compaction](references/compaction-and-step-recall.md) |
| Explicitly consolidate / dream cycle | Consolidate (fresh subagent) | [Dream cycle](references/dream-cycle.md) (report-only) |
| Explicitly prune / evict | Evict | [Eviction scoring](references/eviction-scoring.md) |
| Explicitly reorganize / migrate | Structure | Scopes §Migration (check refs first) |

Consolidation: Capture handoff first, pass a fresh consolidator only scope + source paths (if unavailable, report & ask). Accepted task (`accepted_by_user: true`) + explicit request → task-only report-only consolidator (no global scan/apply/flips/archive). Corrections are adds-only; never evict without naming the key.

## Scope routing & limits

`docs/` (taxonomy/ontology/KG/guardrails) · `.agents/memories/` (Git reusable) · external `shared/global/` or `harnesses/<h>/global/` · `repos/<repo_id>/private/` · `TASK_DIR=MEMORY_DIR` (`roles/` directly beneath) · `SESSION_DIR/board.md`. Never use `~/.agents/memories/` as a global fallback; ordinary file tools suffice.

Long-term limits (report overruns; never auto-run): INDEX `40/60` · topic `8/16 KB` · total `128/256 KB`.

## Stops & output

Stop affected persistence on: unresolved scope/ID or unwritable root; opaque authority or plans in `docs/`; unapproved consolidation/eviction/archive or correction rewrite; moves touching imported sources; ambiguous Recall across scopes. Return mode, scope, paths, sections, matches or `NONE FOUND`, and gaps. Update `INDEX.md` last after approved writes.

## References

[Hierarchy](references/hierarchy-and-storage.md) · [Templates](references/storage-templates.md) · [Scopes](references/scopes.md) · [Task-role](references/task-role-records.md) · [Dream cycle](references/dream-cycle.md) · [Scoped context](references/scoped-context.md) · [Compaction](references/compaction-and-step-recall.md) · [Eviction](references/eviction-scoring.md) · [Disclosure](references/progressive-disclosure-pattern.md) · [Code pattern](references/pattern-code.md) · [Source maps](references/source-maps.md)
