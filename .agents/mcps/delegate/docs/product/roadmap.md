---
audience: Delegate product owner and maintainers
purpose: Track the outcomes for manual and worker session history
---

# Delegate session-history roadmap

```mermaid
timeline
    M1 : Store Pi worker sessions separately
    M2 : Keep Claude, Codex and AGY runs out of manual history
    M3 : Keep OpenCode workers out of the interactive picker and inbox
```

| Milestone | Observable exit condition | Status |
| --- | --- | --- |
| M1 — Pi session storage | A Pi worker saves its session under the selected Delegate directory and can use the existing Pi configuration. | Existing capability. See [session storage](../../README.md#session-storage). |
| M2 — Manual history for Claude, Codex and AGY | Delegated Claude and Codex runs leave no resumable worker session in manual history. An AGY operator can list worker conversations separately and use the signed-in worker profile for discovery and dispatch. | Accepted 2026-12-05 with [DEL-01](changes/worker-session-history.md). [Verification](../acceptance.md#worker-session-history--2026-12-05) records what was observed for each CLI. |
| M3 — OpenCode worker history | The operator keeps the existing sign-in. New worker sessions are archived on creation, stay out of the interactive picker and inbox, and remain accessible in the CLI list and by ID. | Accepted 2026-12-05 after the OpenCode 2.4.4 retest. See [DEL-01 revision 2](changes/worker-session-history.md) and [verification](../acceptance.md#worker-session-history--2026-12-05) for the 2.4.3 limitation. |

[Delivery board](board.md)
