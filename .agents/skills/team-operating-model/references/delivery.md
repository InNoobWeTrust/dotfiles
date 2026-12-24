# Authorized Delivery

**Own the result, not the user's calendar.** Research → decide → build → evaluate → correct → deliver for human user acceptance. This is an **evaluator–optimizer** loop: evaluators score against declared outcome-linked criteria; machine `PASS` ≠ product readiness, reviewer agreement ≠ proof. For material complexity, include an independent simplifier and separate judge (judge acceptance ≠ user acceptance).

## Mode and authority — before starting

Establish authority before execution (research/discussion never grants build, launch, spend, or external-effect rights):
- **Autonomous (default):** primary owns in-scope research, execution, integration, verification, and release readiness; consequential direction follows eligibility gate; user is final acceptance gate.
- **Collaborative:** discuss choices where requested.
- **Approval-gated / HITL:** pause at agreed checkpoints.
- **AFK:** unattended variant (not a permission grant); requires known outcome, verified isolation/bounds, persistent state, cancellation, cleanup.

No default **total iteration or elapsed-time limit** (`MAX_ITER`, `MAX_ELAPSED_SEC`, `MAX_COST` apply only when configured; unset ≠ infinite resources). Per-job watchdogs and resource limits still apply. Apply the [progress-based loop breaker](delivery/loop-patterns.md#progress-based-loop-breaker) independently of caps.

Requires a **real team** (never solo iteration). Apply [Persistent coordination](persistent-coordination.md) first; every substantive iteration needs current bounded worker contribution and criterion-linked evidence. Missing required participation blocks affected execution—no simulated fallback.

## Appropriate uses

| Request | Approach |
|---|---|
| Repeated edits with machine-verifiable outcomes | Loop with positive-proof checks. |
| Feature/product ownership with open choices | Research/design via domain skills first, bounded slices, user-perspective release eval. |
| UX / subjective readiness | Independent review with declared rubric and observable journeys (different instance). |
| Auth/security/data/compat-sensitive work | Specialist review + verified containment; human-only approvals stay human-only. |
| Research-only / design dialogue | Matching research/design skill; no inferred implementation authority. |
| Unsafe actions / missing authority / impossible containment | Stop affected work, checkpoint, report actual boundary. |

## Working package

Use a dedicated task/memory directory (not consumer `docs/`): `TASK.md`, `PROMPT.md`, `verify.sh` (`0` PASS / `2` retryable candidate failure / `3` broken verifier / `4` not machine-verifiable), `progress.txt`, `.ralph-state.json` (autonomous/AFK resume & freshness), `.ralph-verify.json` (latest machine proof; never release approval). Small patches may keep equivalent fields inline.

Templates: [TASK](delivery/templates/TASK.md), [PROMPT](delivery/templates/PROMPT.md), [verify.sh](delivery/templates/verify.sh). Load [Procedure](delivery/procedure.md) before verifier/controller/state or AFK; [Loop patterns](delivery/loop-patterns.md); [Integration](delivery/delegation-integration.md).

## Loop and release

For substantial delivery, apply [Intent assurance](intent-assurance.md) inside the loop.

1. Capture outcome/bounds; [preserve exact wording with secrets redacted](delivery/procedure.md#1-frame-the-outcome-not-every-technical-choice). Consequential direction needs eligible authority.
2. Research consequential unknowns; apply [Design acceptance](design-acceptance.md) to material cross-component designs; run simplification challenge before first dependent write when design adds material complexity (record receipt or source-backed N/A).
3. Declare sourced acceptance criteria before the slice ([research/decide](delivery/procedure.md#2-research-and-decide)). Keep failed criteria intact.
4. Implement one bounded slice; run machine, integration, and E2E checks in authorized sandbox. Run simplification pass if slice adds material complexity. Run [Release evaluation](delivery/procedure.md#7-release-evaluation).
5. Classify evidence `PASS`/`FAIL`/`UNVERIFIED`. Retry only grounded candidate failures; diagnose broken verification first.
6. Update per-outcome counts and apply the [progress-based loop breaker](delivery/loop-patterns.md#progress-based-loop-breaker): **3** consecutive no-progress attempts, **5** rounds on same unresolved outcome, or reopened blocker/rejected-state reversal. Judge `REQUEST_ONE_CORRECTION` = 1 round; `ACCEPT_LOCAL_MINIMUM` closes outcome; `ESCALATE_AMBIGUITY` returns to owner; `STOP_BLOCKED` blocks simplification (`STOP_NOT_VERIFIABLE` or `STOP_OSCILLATION`).
7. Release only when required evidence and independent reviews `PASS` on the current artifact, docs are usable, and owned resources are cleaned up.
8. Mark **ready for user acceptance**, not accepted. Default `REQUIRED_SUCCESS_STREAK=1`. Substantial work requires an independent goal-alignment reviewer with the original request/feedback.

### Phased review loop

For behavior-primary artifacts, run a standalone two-phase independent review: **Phase 1 (behavior proof)** before **Phase 2 (maintainability)**, executed by an independent review capability separate from the author and primary. Any Phase 2 change re-enters Phase 1. Exit when the primary accepts both phases, or when the [progress-based loop breaker](delivery/loop-patterns.md#progress-based-loop-breaker) trips with no authorized recovery—entering the mandatory revert interview below (`STOP_OSCILLATION` for repeated no-progress fixes, `STOP_NOT_VERIFIABLE` when proof cannot be produced). A requirement change is its own stop. Passing both phases means ready for user acceptance, never user acceptance.

### Revert interview

On complete failure, stop patching and interview the human:
1. Restate the original requirement and cumulative constraints.
2. Show executed/observed evidence and name the failing layer (requirement ambiguity, design choice, or implementation defect).
3. Ask **ONE** decision at a time; record each decision in the task record.
4. Resume from the decision, not the abandoned patch.

Never self-answer a requirement change (`STOP_INPUT_AMBIGUOUS` / `STOP_MANUAL_INTERVENTION`).

## Stop behavior

Record stop reason and resumption state. `STOP_SUCCESS` = ready for user acceptance only. Codes: `STOP_INPUT_AMBIGUOUS`, `STOP_UNSAFE_ACTION`, `STOP_VERIFY_BROKEN`, `STOP_NOT_VERIFIABLE`, `STOP_RESOURCE_BOUNDARY`, `STOP_MAX_ITER`, `STOP_MAX_COST`, `STOP_TIMEOUT`, `STOP_OSCILLATION`, `STOP_CONTEXT_LIMIT`, `STOP_MANUAL_INTERVENTION`.

Clean only owned resources; never reset a shared workspace or kill user processes.

## Deliverable check

- [ ] Mode, scope, authority, and per-job/resource controls established
- [ ] Consequential choices researched and documented
- [ ] Outcome-linked evaluator criteria declared before changes
- [ ] Material complexity challenged (simplifier + judge receipt) or source-backed N/A
- [ ] Current machine/E2E proof and independent user-perspective release evaluation recorded
- [ ] Usage, limitations, and final user acceptance steps presented
- [ ] Checkpoint and cleanup known; success or explicit blocker reported
