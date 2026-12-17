# Authorized Delivery

**Own the result, not the user's calendar.** Research → decide → build → evaluate → correct → deliver for human user acceptance. Bounds protect resources, scope, and safety; they are not an arbitrary number of turns before handing unfinished work back.

This is an **evaluator–optimizer** loop. The optimizer proposes changes; evaluators score against declared outcome-linked criteria. A machine pass alone is not product readiness, and reviewer agreement alone is not proof. When material complexity is present, the evaluator set must include an independent simplifier and judge: the simplifier proposes concrete cuts, and the judge decides the local minimum through an adversarial simplification pass. The judge is separate from the implementer and simplifier; a judge acceptance is not user acceptance.

## Mode and authority — before starting

Establish the actual task's authority before execution. Research or discussion alone never grants build, launch, spending or external-effect authority. In-scope primary decisions cannot waive user-reserved approvals.

- **Autonomous delivery (default):** the primary owns in-scope research, execution, integration, verification, and release readiness; consequential direction follows the active eligibility gate and the primary records the settled contract. Communicate useful decisions through product docs; the user is the final acceptance gate.
- **Collaborative:** discuss choices with the user where requested.
- **Approval-gated / HITL:** pause at the agreed checkpoints, including one iteration at a time if requested.
- **AFK execution:** an unattended variant, not a separate permission grant. Requires a known outcome, verified isolation/bounds, persistent state, cancellation, and cleanup.

State the mode and boundaries briefly; ask upfront only about missing outcome/authority/safety constraints. Do not ask the user to decide researchable implementation details. Honor their explicit mode without reconfirmation.

No default **total iteration or elapsed-time limit**. Optional `MAX_ITER`, `MAX_ELAPSED_SEC`, and `MAX_COST` apply only when specified/authorized; unset means no configured aggregate cap, not infinite resources. Individual jobs still need enforced watchdogs and resource limits. Never bypass harness limits or infer unlimited spending. An unset total cap does not permit continuing a stalled approach: apply the [progress-based loop breaker](delivery/loop-patterns.md#progress-based-loop-breaker) before further patches or redispatches.

This delivery path requires a real team, never solo iteration. Apply [Persistent coordination](persistent-coordination.md) first for role binding, shared plan, and checkpoints. Every substantive iteration needs current bounded worker contribution and criterion-linked evidence. Missing required worker participation blocks affected execution until permitted replacement/recovery; a failed launch or simulated panel is not a fallback. The primary still owns integration and user dialogue.

## Appropriate uses

| Request | Approach |
|---|---|
| Repeated edits with machine-verifiable outcomes | Use the loop with positive-proof checks. |
| Feature/product ownership with open technical choices | Research/design through domain skills first, then bounded slices and user-perspective release evaluation. |
| UX or subjective readiness | Add an independent review capability with a declared rubric; require relevant observable journeys and independent review (different agent/subagent instance). When perspectives ambiguous, identify candidate roles and consult independent reviewers rather than skipping. |
| Auth, security, data, or compatibility-sensitive work | Add warranted specialist review and verified containment; human-only approvals remain human-only. |
| Research-only or active design dialogue | Use the matching research/design skill; do not infer implementation authority. |
| Unsafe actions, missing action authority, impossible containment | Stop affected work, preserve evidence/checkpoint, report the actual boundary. |

## Working package

Use a dedicated task/memory directory, not consumer `docs/`. Full automation uses:

| File | Purpose |
|---|---|
| `TASK.md` | Outcome, ownership, scope, bounds, research/decision authority, evaluator criteria, release gate, stops |
| `PROMPT.md` | Stable per-slice instructions and return contract |
| `verify.sh` | Machine gate: 0 PASS / 2 retryable candidate failure / 3 broken verifier / 4 not machine-verifiable |
| `progress.txt` | Compact iteration decisions/evidence; no raw transcripts |
| `.ralph-state.json` | Required for autonomous repeated/AFK execution: resume, fingerprints, checkpoint, budget usage, review/release status |
| `.ralph-verify.json` | Latest machine proof; never equivalent to final release approval |

For a short manually driven loop, equivalent fields in existing task context are enough; do not scaffold six files for a small patch. Durable checkpoints are needed before context loss. Human usage/decisions belong in product docs/README, not these execution files.

Templates: [TASK](delivery/templates/TASK.md), [PROMPT](delivery/templates/PROMPT.md), [machine verifier](delivery/templates/verify.sh). Load [Procedure](delivery/procedure.md) before building a verifier/controller/state or starting AFK. Controller guidance: [Loop patterns](delivery/loop-patterns.md). Delegated work: [Integration](delivery/delegation-integration.md).

## Loop and release

For substantial delivery, apply [Intent assurance](intent-assurance.md) inside this
loop: a compact intent/deviation/proof/decision handoff, source/code conflict checks,
and calibrated review without new permission or routine owner approvals.

1. Capture the outcome and bounds. Before reframing or sharing the request, [preserve its original wording and redact sensitive values](delivery/procedure.md#1-frame-the-outcome-not-every-technical-choice). Distinguish user requirements from implementation mechanics. Consequential direction needs the eligible authority.
2. Research consequential unknowns; record sources, alternatives, rationale, risks, and validation. Apply [Design acceptance](design-acceptance.md) to material cross-component designs regardless of author, settle consequential direction through the eligibility gate, then record the in-scope contract before implementers start. When the design adds material complexity, obtain the simplification challenge before the first dependent write. The simplification receipt is required release evidence when the pass triggered; N/A requires a source-backed skip reason (no material complexity, mechanical-only, or current receipt still covers the same revision). At integration, verify actual dependency direction and consumer wiring alongside behavior.
3. Declare sourced acceptance criteria before the slice. Use the [decision and revision procedure](delivery/procedure.md#2-research-and-decide) for material changes and agreed human checkpoints. Keep failed criteria intact.
4. Implement one bounded slice and run the required machine, integration and end-to-end checks in the authorized sandbox. For a slice that adds material complexity, run one bounded simplification pass before handoff and apply the judge decision. Use the [release evaluation](delivery/procedure.md#7-release-evaluation) for independent user-perspective checks, reviewer selection and missing specialists.
5. Classify evidence as PASS / FAIL / UNVERIFIED. Only retry grounded candidate failures. Diagnose broken verification or missing evidence before more optimizer changes.
6. Update per-outcome attempt counts and verified progress across handoffs and self-revisions. Apply the [progress-based loop breaker](delivery/loop-patterns.md#progress-based-loop-breaker): interrupt after three consecutive no-progress attempts, five correction/review rounds on the same unresolved outcome, or a reopened blocker/rejected-state reversal. A judge `REQUEST_ONE_CORRECTION` counts as one substantive correction round; `ACCEPT_LOCAL_MINIMUM` stops that outcome; `ESCALATE_AMBIGUITY` returns the requirement or authority question to its owner; and `STOP_BLOCKED` records the blocker and blocks the simplification outcome (maps to `STOP_NOT_VERIFIABLE` or `STOP_OSCILLATION`). Diagnose and record an authorized bounded recovery before continuing; escalate if no supported safe path remains.
7. Release only when required evidence and independent reviews pass on the current artifact, docs are usable, and resources/scratch are cleaned up. Return an inspectable product, usage guide, acceptance steps, and honest limitations.
8. Mark **ready for user acceptance**, not user accepted. Feedback opens another scoped loop.

Default `REQUIRED_SUCCESS_STREAK=1`. Use two or more for known flaky checks. Substantial work requires an independent goal-alignment reviewer with the original user request or feedback.

### Phased review loop

For behavior-primary artifacts, review is phased; [Reviewer](../../reviewer/SKILL.md#phased-review) owns the phase protocol and the proof-before-maintainability order. Exit when the primary accepts both phases; apply the [progress-based loop breaker](delivery/loop-patterns.md#progress-based-loop-breaker) when rounds stop progressing. A breaker trip with no authorized recovery exits the patch loop into the mandatory revert interview below (`STOP_OSCILLATION` for repeated no-progress fixes, `STOP_NOT_VERIFIABLE` when proof cannot be produced); a requirement change is its own stop. Passing both phases makes the result ready for user acceptance, never user acceptance.

### Revert interview

On complete failure, stop patching and interview the human:

1. Restate the original requirement and cumulative constraints.
2. Show what was executed and observed, and name the failing layer:
   requirement ambiguity, design choice, or implementation defect.
3. Ask ONE decision at a time; record each decision in the task record.
4. Resume from the decision, not from the abandoned patch.

Never self-answer a requirement change—the human owns it. A requirement-change stop
uses the existing stop codes (`STOP_INPUT_AMBIGUOUS` for requirement ambiguity,
`STOP_MANUAL_INTERVENTION` for a human decision) and resumes only from the recorded
decision; it is not release approval.

## Stop behavior

Always record a stop reason and resumption state. `STOP_SUCCESS` means ready for user acceptance, never final human acceptance. Genuine blockers must be surfaced, not silently buried in docs.

`STOP_INPUT_AMBIGUOUS`, `STOP_UNSAFE_ACTION`, `STOP_VERIFY_BROKEN`, `STOP_NOT_VERIFIABLE`, `STOP_RESOURCE_BOUNDARY`, `STOP_MAX_ITER`, `STOP_MAX_COST`, `STOP_TIMEOUT`, `STOP_OSCILLATION`, `STOP_CONTEXT_LIMIT`, `STOP_MANUAL_INTERVENTION`.

Aggregate-limit stops apply only to configured limits. A job timeout can lead to safe diagnosis/resumption, never automatic larger budgets. A repeated fingerprint is a diagnosis trigger, not a mandatory user interruption after three tries. Never restore/reset a shared workspace or kill user processes; clean only owned resources.

## Deliverable check

- [ ] Mode, scope, authority, and per-job/resource controls established
- [ ] Consequential choices researched and documented; user not made project manager
- [ ] Outcome-linked evaluator criteria declared before changes
- [ ] Material complexity challenged by an independent simplifier and judge decision recorded, or N/A with a source-backed skip reason (no material complexity, mechanical-only, or current receipt still covers this revision)
- [ ] Current machine/E2E proof and independent user-perspective release evaluation recorded
- [ ] Usage, limitations, and final user acceptance steps clearly presented
- [ ] Checkpoint and cleanup known; success or explicit blocker reported
