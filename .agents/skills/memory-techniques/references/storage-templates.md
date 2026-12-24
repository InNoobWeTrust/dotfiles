# Storage Templates & Resilience

Companion templates for [Hierarchy and storage](hierarchy-and-storage.md). Load when creating new entries, checking schema drift, or scaffolding plans/phases/consensus boards.

## Short-term entry template

Filename: `<created-stamp>--<branch-slug>--<topic-slug>.md` (`YYYYMMDDTHHmmZ`, `/` → `-` or `nogit`, kebab-case). Set `created-stamp` once; lookup keys off `branch-slug` + `topic-slug`.

```yaml
---
kind: short-term
branch: feature/auth
topic: login flow
status: in-progress            # in-progress | paused | blocked | done
created: 2026-07-14T09:12:00+07:00
updated: 2026-07-14T09:12:00+07:00
agent: <optional>
consolidated: false
consolidated_at: null
tags: [session, decision, blocker]
---
```

Body sections (self-contained to resume without transcript):
1. **Goal** (1 paragraph)
2. **Current Status** (done / in-progress / remaining)
3. **Key Decisions** — mark `(finalised)` or `(fluid)`; only finalised consolidate
4. **Blockers** · 5. **Next Steps** (numbered) · 6. **Open Questions**
7. **Files & Git Context** (paths, commands, discoveries)
8. **Quality & Compliance** (only if regulated/sensitive data or entity mutation: gates, security checks, exceptions, audit-log needs, gaps)
- *Optional 4-line Thinking Journal:* `Facts observed | Prediction + % | Basis | Actual outcome` for consequential forecasts.

## Frontmatter resilience (fail open toward inclusion)

| Missing / malformed | Treat as |
|---|---|
| `consolidated` absent | `false` |
| `consolidated_at` absent w/ `consolidated: true` | `null` |
| `updated` absent/unparseable | Oldest timestamp (sorts stale) |
| `status` absent | `in-progress` |
| `created` absent | Filename stamp, else oldest |
| Legacy filename (no stamp) | Valid on read; rename on next write (earliest known time; `git mv` if tracked) |
| Unknown extra fields | Ignore |

Self-heal on next write and report fallback in output (1 line). Do not batch-rename unrelated files. Structural `schema_version` mismatch **stops** instead of guessing (current `schema_version: 1`).

## Long-term bucket templates

Order records `updated` descending.

- `long-term/project.md`: sections `## Facts`, `## Decisions`, `## Constraints`, `## Open Questions` (`- <key> :: <one-line>`)
- `long-term/environment.md`: `## Commands`, `## Paths`, `## Tooling`
- `long-term/corrections.md`: `## Corrections` — **append-only; silent rewrites forbidden**
- `long-term/topics/<topic>.md`: one topic per file; split at 8 KB soft / 16 KB hard.

`long-term/INDEX.md` frontmatter + row contract (`Summary`: `<what it covers> — read <bucket> when <condition>`):

```yaml
---
schema_version: 1
limits:
  index_entries_soft: 40
  index_entries_hard: 60
  topic_kb_soft: 8
  topic_kb_hard: 16
  total_kb_soft: 128
  total_kb_hard: 256
last_dream_cycle: 2026-07-14T09:12:00+07:00
---
```
Row: `| Key | Bucket | Type | Score | Updated | Summary |`

## Coordination templates (`MEMORY_DIR/`)

Never store these in `docs/`.

- **Atomic feature plan** (`plans/<feature-slug>/plan.md`): YAML `kind: plan`, `feature`, `status` (`in-progress | completed | abandoned`), `created`, `updated`. Body: Executive Summary & Scope Boundary, Scoped Target File Tree (`[CREATE]/[MODIFY]/[DELETE]/[CLEANUP]`), Locked Interface Contracts, Phase Execution Index (`phases/01-<slice>.md`).
- **Slice phase spec** (`plans/<feature-slug>/phases/<##>-<slice>.md`): YAML `kind: phase`, `feature`, `phase`, `slice`, `status` (`in-progress | completed`), `updated`. Body: Slice Objective & File Delta, Locked Phase Contracts, TDD Steps (RED → GREEN → REFACTOR), Verification Command & Exit Criteria.
- **Consensus board** (`consensus/<topic-slug>.md`): YAML `kind: consensus`, `topic`, `status` (`active | deliberating | resolved`), `updated`. Body: Topic & Context, Positions & Critique, Consensus / Locked Decisions, Action Items.

## Kanban diagram example

```mermaid
kanban
  inbox[Inbox]
    R002[Follow-up request]
  active[Active]
    R001[Original request]
  blocked[Blocked]
  review[Review]
  closed[Closed]
```
Syntax ref: [Mermaid Kanban](https://mermaid.ai/open-source/syntax/kanban.html). Validate with an available parser or note manual review separately.
