---
name: reviewer
description: "Review code, designs, documents, infrastructure, UI or investment memos; run proof-first phased review (behavior proof before maintainability) and adversarial simplification passes with an independent judge; calibrate reviewers or independently assess post-lock and legacy code for structural cleanup."
metadata:
  phase-guidance-status: 'Prototype; source-level calibration, not runtime-validated.'
  phase-guidance-aci: 'Phase/exposure inputs and missing-context behavior are explicit; copied-bundle and live behavior remain to be checked.'
---

# Reviewer

For project work, open the same scoped requirement, revision and linked evidence the builder used. Verify its current decision status before evaluating the change. An independent intent audit also checks the authorized original evidence.

Choose the route by the result the requester needs. The author hands independent review to a separate assessor. If that assessor is unavailable, report the review as pending.

## Phased review

Classify the artifact first:
- **Text-primary** (docs, prose, specs, skill files): textual/editorial review is the primary method.
- **Behavior-primary** (code, config, UI, infrastructure): **Phase 1 is behavior proof** — prefer executing an authorized check or inspecting actual run, test or browser evidence; a reasoning-only walkthrough is a hypothesis, never proof. **Phase 2 is maintainability/readability** and starts only after Phase 1 passes.
- This order governs every route, including direct lens loads and heuristic fallback; heuristic or reasoning-only evidence caps behavior claims at UNVERIFIED.
- If the acceptance contract includes executable behavior, classify behavior-primary regardless of prose volume.
- Design-phase simplification with predeclared, not-yet-runnable checks (`PREDECLARED_DESIGN`) is the sole pre-proof exception and closes only the design outcome.
- A Phase 2 change re-enters Phase 1. Loop until the primary accepts both phases, or the [progress-based loop breaker](../team-operating-model/references/delivery/loop-patterns.md#progress-based-loop-breaker) trips with no authorized recovery — complete failure: the [revert interview](../team-operating-model/references/delivery.md#revert-interview) is mandatory; a design revisit is an outcome recorded there: requirement restated, evidence shown, one decision at a time.

When the evidence is machine-checked, the `formal-verification` method owns escalation and checker-report judgment: judge the checker's report, not a bare exit code.

**For code and design reviews, apply the [Ostrich principle](references/sub-reviewers/pragmatic-triage.md).** Use the agreed project stage, exposure and recovery expectations. A missing guard is not a defect by itself: show who can reach the failure today and what breaks. A real bug report is strong evidence, not a prerequisite. If the trigger has no credible current path or the existing error behavior is sufficient, omit it; don't turn it into a finding, a test request, a backlog item or a decision for the owner. If the change itself adds retries or layers solely for that hypothetical, recommend leaving them out. For a real risk, recommend the simplest sufficient response.

**Simplification is a review role, not self-editing.** When the requested result is an adversarial simplification or pruning pass, use [Simplification pass](references/simplification-pass.md). The simplifier is separate from the author and must name a concrete simpler alternative plus the requirement and behavior evidence that survives. A separate judge—not the author or simplifier—decides `ACCEPT_LOCAL_MINIMUM`, `REQUEST_ONE_CORRECTION`, `ESCALATE_AMBIGUITY` or `STOP_BLOCKED`. The pass may run on a design before code, on a bounded slice, or on locked code; tests and gates are never weakened to make a cut fit.

| Requested result | Load |
|---|---|
| Findings or a verdict on a change, design, document, UI, infrastructure or investment memo | [Artifact review](references/artifact-review.md). Apply the artifact’s acceptance criteria and relevant lenses. An investment memo review needs the assessment and its assumptions. |
| An adversarial simplification or pruning pass on a design, change or locked code | [Simplification pass](references/simplification-pass.md). A separate simplifier proposes concrete cuts with requirement and behavior evidence; a separate judge accepts the local minimum, requests one correction, escalates an ambiguity or stops blocked. |
| A structural cleanup plan for working code after behavior lock, or a scoped legacy maintainability assessment | [Post-lock maintainability](references/maintainability.md). A separate assessor classifies findings against the governing structure standard. |
| Evidence that a new or changed automated reviewer can be trusted | [Artifact review](references/artifact-review.md#gate-3--contract-bounded-phase-review) and [calibration](references/calibration.md). |

For post-lock work, dispatch the assessor with the outcome and constraints, revision and files, gate output, behavior and lock checks, known shortcuts, governing structure standard, READ/RUN bounds and authorized record destination. The user's lock authorizes mandatory structural cleanup within the verified footprint. The assessor reports the findings; the authorized implementer performs the cleanup. Optional improvements require explicit approval.
