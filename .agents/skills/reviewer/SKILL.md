---
name: reviewer
description: "Review code, designs, docs, UI, infra or investment memos: proof-first phased review, simplification passes, calibration and post-lock cleanup."
metadata:
  phase-guidance-status: 'Prototype; source-level calibration, not runtime-validated.'
  phase-guidance-aci: 'Phase/exposure inputs and missing-context behavior are explicit; copied-bundle and live behavior remain to be checked.'
---

# Reviewer

Open the same scoped requirement, revision and linked evidence the builder used; verify its decision status first. Independent intent audit checks authorized original evidence. Hand independent review to a separate assessor—if unavailable, report pending.

## Phased review

Classify the artifact first:
- **Text-primary** (docs, prose, specs, skill files): textual/editorial review.
- **Behavior-primary** (code, config, UI, infra, or any artifact whose acceptance contract includes executable behavior): **Phase 1 is behavior proof** (authorized check, test, run, or browser evidence; reasoning-only is a hypothesis, capped at `UNVERIFIED`). **Phase 2 is maintainability/readability** only after Phase 1 passes.
- This order governs every route, including direct lenses and heuristic fallback.
- sole pre-proof exception: design-phase simplification with predeclared checks (`PREDECLARED_DESIGN`), closing only the design outcome.
- Any Phase 2 change re-enters Phase 1. Loop until both phases pass, or the [progress-based loop breaker](references/loop-and-revert.md#progress-based-loop-breaker) trips (3 consecutive / 5 total rounds → `STOP_OSCILLATION`). Complete failure requires the [revert interview](references/loop-and-revert.md#revert-interview).

For machine-checked evidence, `formal-verification` owns escalation and checker-report judgment (judge the report, not bare exit code).

**Ostrich principle ([pragmatic triage](references/sub-reviewers/pragmatic-triage.md)):** Apply stage, exposure and recovery expectations. A missing guard is not a defect by itself—show who reaches the failure today and what breaks. Omit hypotheticals with no credible path; recommend leaving out retries/layers built solely for them. For real risks, pick the simplest sufficient response.

**Simplification is a review role, not self-editing.** Use [Simplification pass](references/simplification-pass.md): separate simplifier names a concrete simpler alternative plus surviving requirement/behavior evidence; separate judge (neither author nor simplifier) returns `ACCEPT_LOCAL_MINIMUM`, `REQUEST_ONE_CORRECTION`, `ESCALATE_AMBIGUITY`, or `STOP_BLOCKED`. Never weaken tests or gates to fit a cut.

| Requested result | Load |
|---|---|
| Findings or verdict on change, design, doc, UI, infra or investment memo | [Artifact review](references/artifact-review.md) |
| Adversarial simplification or pruning pass | [Simplification pass](references/simplification-pass.md) |
| Post-lock structural cleanup plan or legacy maintainability assessment | [Post-lock maintainability](references/maintainability.md) |
| Trust evidence for new/changed automated reviewer | [Artifact review § Gate 3](references/artifact-review.md#gate-3--contract-bounded-phase-review) + [calibration](references/calibration.md) |

For post-lock work, dispatch the assessor with outcome/constraints, revision/files, gate output, behavior/lock checks, known shortcuts, governing structure standard, READ/RUN bounds and authorized record destination. User lock authorizes mandatory in-footprint structural cleanup (assessor reports; authorized implementer executes). Optional improvements need explicit approval.
