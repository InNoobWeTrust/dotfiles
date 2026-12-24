# Controller patterns

Controller **pseudocode** (not a runnable shell loop). Build an adapter for the actual harness; see [Procedure](procedure.md) for verifier/state semantics and containment.

## Progress-based loop breaker

Track the **same unresolved outcome** across delegated exchanges and self-revisions in the task checkpoint:
`outcome | approach | attempt count | recurring blocker | verified progress | next discriminating check`.

Track both consecutive no-progress attempts and cumulative correction/review rounds. One attempt = substantive correction followed by evaluation (or an unevaluated substantive design revision, without double-counting its later evaluation).

**Progress means evidence:** required behavior works, blocking finding resolved without reopening another, or check eliminates a relevant hypothesis. Patches, prose, wording, reviewer agreement, and fresh sessions alone are **not** progress.

**Interrupt the approach when:**
- **3** consecutive attempts produce no verified progress on that outcome.
- A correction reintroduces a resolved blocker or alternates between rejected states (A→B→A).
- **5** substantive correction/review rounds accumulate on the same unresolved outcome.

Initial reassessment heuristics, not total task caps or architecture verdicts. Distinct outcomes are not one stalled loop.

**At interruption:**
1. Pause patches/redispatches for the affected outcome; preserve valid work.
2. Reconcile original requirement, attempted approaches, and observed failures (architecture, conflicting requirements, faulty evaluator, missing evidence, environment).
3. Identify a falsifiable explanation and smallest discriminating check. ("Try harder" / another reviewer / another patch is not a changed approach.)
4. Resume only with recorded evidence, authorized correction/revised approach, and bounded next attempt with expected observable result. Else emit `STOP_OSCILLATION`.

Never reset history across worker replacement, compaction, renamed findings, or cosmetic redesigns. Unknown history is unknown—not zero.

## Simplification loop accounting

A simplification pass is one bounded outcome under this breaker. `REQUEST_ONE_CORRECTION` = 1 substantive round. `ACCEPT_LOCAL_MINIMUM` closes the outcome when requirements/checks pass and no material cut remains (zero-finding all-KEEP initial pass counts). `ESCALATE_AMBIGUITY` stops pending owner; `STOP_BLOCKED` uses the stop mapping below.

## Unlimited aggregate iterations, bounded jobs

```text
load TASK, PROMPT, persisted state; revalidate authority, ownership, contract, controls
limits = configured caps else null

while useful safe work remains:
    enforce explicit caps, resource/permission bounds, and progress-based loop breaker
    select one bounded job (watchdog, cancellation, scope, cleanup) via authorized tools
    on cancellation/containment loss: cancel owned jobs, observe cleanup, checkpoint, stop

    validate current evaluator receipt (run + contract + artifact identity)
    if broken/missing/stale: pause optimizer; diagnose verifier
    if UNVERIFIED: obtain predeclared independent evidence, never assume PASS
    if candidate FAIL: record fingerprint; choose grounded correction
    update per-outcome attempt counts and progress evidence
    if loop-breaker trigger: pause; diagnose; require recovery receipt
    if machine PASS: evaluate user-perspective release criteria

    persist state, proof refs, decision, next safe action atomically
    if release criteria all PASS and owned resources cleaned:
        verify .ralph-verify.json PASS AND all .ralph-state.json reviewers[] PASS on current artifact_identity
        mark ready_for_user_acceptance; user_acceptance = pending; STOP_SUCCESS
    if approval-gated checkpoint: checkpoint and return
    if no safe authorized path: checkpoint; report exact blocker; stop
```

## Required adapter behavior

- One supervisor per task; persist ownership, detect stale leases safely.
- Distinguish job timeout, cancellation, tool/config failure, candidate failure, and aggregate-cap exhaustion.
- Enforce watchdogs via the executor; never assume GNU `timeout` or shell traps kill escaped process trees.
- Invalidate previous release/reviewer proof after artifact or contract changes.
- Never insert a hidden default cap (e.g., 10 iterations / 900s) for total delivery; set **individual job** watchdogs explicitly. Apply loop breaker independently of caps.
- Observe actual quota/cost (unknown ≠ zero). Cleanup only owned resources; never reset shared workspaces or kill user processes.

## Stop mapping

| Observation | Handling |
|---|---|
| All release gates `PASS`; user acceptance pending | `STOP_SUCCESS` |
| Judge `ACCEPT_LOCAL_MINIMUM` | Close simplification outcome; continue release gates |
| Judge `STOP_BLOCKED` (missing independence/evidence/checks) | `STOP_NOT_VERIFIABLE` |
| Judge `STOP_BLOCKED` (loop breaker, no recovery) | `STOP_OSCILLATION` |
| Simplification changes requirement/authority | `STOP_INPUT_AMBIGUOUS` / `STOP_MANUAL_INTERVENTION` |
| Missing user-only outcome or authority | `STOP_INPUT_AMBIGUOUS` / `STOP_MANUAL_INTERVENTION` |
| Unsafe action / lost containment | `STOP_UNSAFE_ACTION` |
| Broken evaluator without authorized repair | `STOP_VERIFY_BROKEN` |
| Required criterion cannot be evidenced | `STOP_NOT_VERIFIABLE` |
| Actual quota/resource boundary | `STOP_RESOURCE_BOUNDARY` |
| Configured aggregate iter/cost cap hit | `STOP_MAX_ITER` / `STOP_MAX_COST` |
| Configured deadline / blocking job timeout | `STOP_TIMEOUT` |
| No supported alternative after repeated failures | `STOP_OSCILLATION` |
| Unsafe continuation across context loss | `STOP_CONTEXT_LIMIT` |
