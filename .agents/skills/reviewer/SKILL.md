---
name: reviewer
description: "Review code, designs, documents, infrastructure, UI or investment memos; calibrate reviewers or independently assess post-lock and legacy code for structural cleanup."
metadata:
  phase-guidance-status: 'Prototype; source-level calibration, not runtime-validated.'
  phase-guidance-aci: 'Phase/exposure inputs and missing-context behavior are explicit; copied-bundle and live behavior remain to be checked.'
---

# Reviewer

For project work, open the same scoped requirement, revision and linked evidence the builder used. Verify its current decision status before evaluating the change. An independent intent audit also checks the authorized original evidence.

Choose the route by the result the requester needs. The author hands independent review to a separate assessor. If that assessor is unavailable, report the review as pending.

**For code and design reviews, apply the [Ostrich principle](references/sub-reviewers/pragmatic-triage.md).** Use the agreed project stage, exposure and recovery expectations. A missing guard is not a defect by itself: show who can reach the failure today and what breaks. A real bug report is strong evidence, not a prerequisite. If the trigger has no credible current path or the existing error behavior is sufficient, omit it; don't turn it into a finding, a test request, a backlog item or a decision for the owner. If the change itself adds retries or layers solely for that hypothetical, recommend leaving them out. For a real risk, recommend the simplest sufficient response.

| Requested result | Load |
|---|---|
| Findings or a verdict on a change, design, document, UI, infrastructure or investment memo | [Artifact review](references/artifact-review.md). Apply the artifact’s acceptance criteria and relevant lenses. An investment memo review needs the assessment and its assumptions. |
| A structural cleanup plan for working code after behavior lock, or a scoped legacy maintainability assessment | [Post-lock maintainability](references/maintainability.md). A separate assessor classifies findings against the governing structure standard. |
| Evidence that a new or changed automated reviewer can be trusted | [Artifact review](references/artifact-review.md#gate-3--contract-bounded-phase-review) and [calibration](references/calibration.md). |

For post-lock work, dispatch the assessor with the outcome and constraints, revision and files, gate output, behavior and lock checks, known shortcuts, governing structure standard, READ/RUN bounds and authorized record destination. The user's lock authorizes mandatory structural cleanup within the verified footprint. The assessor reports the findings; the authorized implementer performs the cleanup. Optional improvements require explicit approval.
