# Progress-Based Loop Breaker and Revert Interview

Standalone stop-and-reconcile contract for review, simplification, and post-lock loops.

## Progress-Based Loop Breaker

Track rounds per unresolved outcome (preserve across compaction). Pause when any trigger fires:
- **3 consecutive attempts** without measurable progress (same failure, no new evidence, no reduced complexity).
- **5 total rounds** on the same unresolved outcome.
- **Reopened blocker or rejected design** without new authorized facts.

On trip:
1. Zero-base test the assumption: starting from scratch today with current facts, would you keep this path?
2. Reconcile observed evidence against the acceptance contract.
3. Run at most **one** discriminating check to resolve the blocking hypothesis.
4. If no authorized recovery exists, stop with `STOP_OSCILLATION` and run the revert interview below.

## Revert Interview

Mandatory on complete failure or loop-breaker exhaustion with no authorized recovery. The primary/owner runs it; an independent reviewer or assessor never negotiates requirement changes itself.

Present to the owner:
1. **Requirement restated** — original wording and cumulative constraints.
2. **Evidence shown** — verified revision, observed failures, checks run/skipped/unavailable, and attempts exhausted.
3. **Options, one decision at a time** — e.g., revert slice to last passing revision, revise the design, narrow scope, or change acceptance criteria. Record any design revisit as an explicit outcome before resuming.
