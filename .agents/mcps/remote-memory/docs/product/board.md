---
audience: Product owner and maintainers tracking delivery
purpose: Show which change reached which delivery state and why
scope: Approved working-tree changes; not release or deployment history
---

# Remote memory: delivery board

```mermaid
kanban
  proposed[Proposed]
  approved[Approved]
  building[In progress]
  checking[In review]
  verified[Verified]
    rm02[RM-02 Scoped graph retrieval and validation]
    rm01[RM-01 Shared repository scratchpad]
  accepted[Accepted]
```

| Change | Current state | What moved it here |
| --- | --- | --- |
| [RM-02 — Scoped graph retrieval and validation](changes/context-graphs.md) | Verified | Replay over stdio matched standalone and embedded data and validated all six package knowledge bases. Awaiting owner review. |
| [RM-01 — Shared repository scratchpad](changes/repository-scratchpads.md) | Verified | Revision 1 is approved and present in the working tree. The local stdio suite met the [M3 exit conditions](roadmap.md). |

Approval records a product decision. Verification requires observed behavior against the milestone; it is not release acceptance or deployment.
