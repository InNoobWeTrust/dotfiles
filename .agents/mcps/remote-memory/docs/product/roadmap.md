---
audience: Product owner and maintainers tracking remote-memory outcomes
purpose: Show each milestone's exit condition and the evidence for this revision
scope: Durable scope resolution, retrieval and repository scratchpads
---

# Remote memory: outcome roadmap

The milestones cover durable scope resolution, lexical retrieval, temporary handoffs and verification of formal context.

## Milestone overview

```mermaid
timeline
    M1 : Reopen durable memory
    M2 : Find current evidence
    M3 : Share temporary files
    M4 : Replay formal context
```

| Milestone | Observable exit condition | Delivery record |
| --- | --- | --- |
| M1. Reopen the right durable memory | All four scope types resolve with their required IDs; a mismatched `.scope.md` returns an error instead of another scope's data. | [Memory and search](capabilities/memory-and-search.md) — baseline |
| M2. Find current evidence without managing an index | A direct edit is visible on the next search; a subtree search excludes sibling material; an exact CSV filter returns matching rows without a text query. | [Memory and search](capabilities/memory-and-search.md) — baseline |
| M3. Hand temporary files between agents | Two independent clients using the same cache and ID obtain the same path and preserve a marker file. A different ID cannot retrieve that marker through its own scratchpad. Using scratch alone creates no durable memory. | [RM-01, revision 1](changes/repository-scratchpads.md) — verified locally |
| M4. Retrieve and verify a formal claim | Two readers can reproduce the result from the same scope, source revisions and inference mode. A changed boundary case produces the expected constraint witness. | [RM-02](changes/context-graphs.md) |

## Verification at this revision

On 2026-12-04 the existing [stdio end-to-end suite](../../tests/e2e.ts) passed on Linux with Bun 1.4.2 in a network-disabled container using cached dependencies. The suite used the package launcher.

- **M1:** All four scope types resolved; a metadata mismatch was rejected.
- **M2:** A direct edit appeared on the next search, a subtree search returned a subtree-relative hit, and exact CSV filters retrieved the expected rows. All five catalog checks passed. The subtree fixture no longer had a matching note outside that subtree when it ran the query, so this run did not demonstrate exclusion of an otherwise matching sibling.
- **M3:** The two-client handoff met the exit condition. Lookup without creation, cache fallback, and rejection of a managed symlink, unsafe permissions and a Git worktree also passed.

The [case-only ID scenario](../../tests/scratchpad.ts) chooses its expectation based on the filesystem. This run used a case-sensitive filesystem; it does not verify the case-insensitive branch. Verification describes this working tree, not a release or deployment.

[Delivery board](board.md) · [Settled decisions](decisions.md)
