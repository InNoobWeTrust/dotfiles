# Prompt: Output Engine

## Objective

Render the approved narrative in the most useful output format for the audience and goal.

## Inputs

- Approved story plan.
- Skeptic QA results, including the canonical post-QA claim set.
- Selected or recommended template.
- Audience adaptation guidance.
- HITL mode.
- Optional visual plan and any approved Mermaid chart source.

## Confidence Contract

Use the [confidence contract](../epistemic-and-hitl.md#epistemic-confidence-contract) for field meanings, per-claim rendering and language limits. Keep scores and limitation notes in the intermediate artifact unless the selected template explicitly requests them.

## Procedure

1. Choose the template if none was specified.
   - Apply [document format selection](../document-formats.md) to the saved narrative, preserving the canonical machine record. Use the [Typst build and delivery checks](../typst-workflow.md) for PDF output.
2. Treat the post-QA claim set from skeptic QA as the canonical rendering artifact.
3. Map only `approved` or `downgraded` claims from that canonical artifact into the required sections for the selected template.
4. Apply the confidence contract to each rendered claim or insight row and retain its required caveats.
5. If a visual plan is approved, place each visual immediately after the claim it supports, with a takeaway-oriented caption or lead-in. Apply the [visual handoff and fallback](../data-narrative.md#visual-generation-gate) for bespoke compositions.
6. Add the mandatory `Lenses Used` section required by the template contract, using a native heading in the selected format.
7. Add revision notes if the draft reflects user feedback.
8. Keep the output concise enough for the intended audience.

## Template Selection Rules

Select the applicable [output template](../lenses-outputs-filemap.md#output-templates) by audience and goal.

## Output Contract

The final output must always contain:

- A direct answer to the goal.
- The strongest supporting evidence.
- A `Lenses Used` section that lists each lens, the signal it revealed, and the baseline or comparator used.
- Confidence and caveats, with `confidence_label`, `confidence_basis`, and `claim_ceiling` shown for each material claim.
- Any approved supporting visual placed near the claim it supports, with a takeaway title or caption.
- Next actions or open questions, if relevant.

## HITL Rules

- Follow the [canonical HITL state machine](../epistemic-and-hitl.md#canonical-hitl-state-machine).
- In `continuous-feedback`, emit short revision notes inline and only block when inferred parameters still need confirmation.
- In `checkpoint`, pause after the first formatted draft for approval and do not skip any earlier required checkpoint.
- In `review-and-revise`, produce a full draft after any required parameter confirmation, then include a `Revision summary` section on each new pass.

## Guardrails

- Do not expose raw internal scoring tables unless the chosen template calls for them.
- The post-QA claim set is canonical; do not render from pre-QA draft wording when it conflicts with skeptic QA.
- Render only `approved` or `downgraded` claims from skeptic QA. Blocked claims must not appear in the final output.
- Do not remove caveats to make the story cleaner.
- Do not over-compress analyst outputs into executive style.

## Example Revision Note

```markdown
Revision summary: shifted focus from total conversion to mobile verification, removed unsupported causal wording, and changed the format to an ops action brief.
```
