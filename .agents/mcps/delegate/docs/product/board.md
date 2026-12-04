---
audience: Delegate product owner and maintainers
purpose: Show the status of the worker session-history change
---

# Delegate delivery board

```mermaid
kanban
  approved[Approved to build]
  building[In progress]
  review[In review]
  accepted[Accepted]
    del01[DEL-01 Keep worker runs out of manual history]
```

| Change | State | Acceptance and evidence |
| --- | --- | --- |
| [DEL-01 — Keep worker runs out of manual history](changes/worker-session-history.md) | Accepted | The owner closed both revisions on 2026-12-05 after the installed OpenCode 2.4.4 retest. All 80 unit tests passed. The full stub suite still has its documented shutdown failure. |

[Milestone exit criteria](roadmap.md) · [Acceptance evidence](../acceptance.md#worker-session-history--2026-12-05)
