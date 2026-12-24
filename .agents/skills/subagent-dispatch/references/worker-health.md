# Worker Health Supervision

Applies to owned workers (never arbitrary sessions or user processes). Discover the harness's actual retry hooks, status API, cancellation semantics, and notification delivery before relying on them.

## Before launch

- Record worker identity, role, owning parent, route (actual upstream provider), bounded duration, progress evidence, and stop authority in the task record.
- Prefer background execution with verified parent notification when independent work exists; synchronous calls need an enforced deadline/guard.
- Separate health policy from whole-job deadline. Starting bounds (not platform defaults): ≤**3** provider retry decisions or **60s** cumulative proposed retry wait per failing request (whichever comes first). Reject delays exhausting remaining wait budget.
- External CLI delegates use bounded wall time and termination receipt (never claim a background flag or checkpoint file is a wake-up). Budget the whole turn (startup, round trips, coordination, synthesis); match caller deadline to enforced deadline.
- Periodic inspection → [Periodic Progress Checks](periodic-checks.md).

## Long-run and persistent harnesses

- Budget whole-session wall time and spend caps (ceiling, not expectation).
- Log effectful call IDs durably; keep external actions idempotent (retries can replay steps).
- **Liveness ≠ progress:** check artifacts, checkpoints, or diffs—not status text or token counters.
- **One writer per file/worktree:** reconcile partial edits before replacing.
- Review locally (diff + test) before accepting.

## Detect evidence, not noise

| Observation | Action |
|---|---|
| Provider retries hit count or wait budget | Veto further retries via runtime hook; return terminal failure evidence. |
| Same tool + equivalent args + same error **3×** without meaningful progress | Suspected doom-loop: inspect exact calls; stop unchanged approach. |
| Quiet worker, long tool exec, queued job, permission prompt | Inspect state; never auto-cancel on quiet time alone. Surface blockers. |
| Deliberate polling | Exact target, interval, deadline; never disable retry/job bounds. |
| Status/notification access fails | Mark `UNKNOWN`, preserve deadline, report gap. |

Log bounded counts, hashes, session IDs, route, and sanitized categories (no raw prompts/outputs). Record availability failures separately from solution quality via [Assignment outcomes](assignment-outcomes.md) (quota/overload ≠ reasoning failure).

## Stop, reconcile, then recover

1. Verify exact owned target and stop authority; interrupt only that worker (no session deletion, no killing parent/user processes).
2. Preserve stop result; establish quiescence before overlapping replacement work (else block replacement and report why).
3. Capture completed/partial outputs and inspect owned edits; keep valid work (no worktree reset). Append role checkpoint and retire old binding before fresh replacement.
4. Cool down only the failed model/quota pool for this task (never assume effort variants are independent pools). Inspect partial outputs before replacing.
5. Default **1** suitable fallback for the same unchanged failure; if it also fails, return blocker or change approach with new evidence.
6. Notify parent with worker ID, sanitized reason, retry/loop evidence, stop outcome, partial-work location, and next safe action.

## Progress at handoff boundaries

Track per-outcome `approach | attempt count | recurring blocker | verified progress | next discriminating check` in the task record (include self-revisions and prior workers). One attempt = substantive correction + evaluation (or unevaluated substantive design revision, without double-counting). Progress = outcome-linked evidence (working behavior, resolved blocker, eliminated hypothesis)—never patches/prose/agreement/fresh sessions alone.

Pause at **3** consecutive no-progress attempts, **5** correction/review rounds on the same unresolved outcome, or a reopened blocker / rejected-state reversal. Reconcile requirements and failures; resume only with recorded evidence, falsifiable explanation, discriminating check, authorized correction/revised approach, and bounded next attempt. No supported path → `STOP_OSCILLATION`. Preserve history across replacement/compaction (unknown ≠ zero).
