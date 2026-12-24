# epistemic-and-hitl

## Epistemic Confidence Contract

Every material claim carries a confidence profile separate from the causal threshold:
- `confidence_label`: `very_low` | `low` | `medium` | `high` | `very_high`
- `confidence_score`: `0.0`–`1.0` (internal-only)
- `confidence_basis`: short justification (data quality, sample sufficiency, baseline quality, method fit)
- `limitation_notes`: what weakens the claim (internal-only)
- `claim_ceiling`: max language allowed after combining confidence + threshold

**Rendering:** Show `confidence_label`, `confidence_basis`, and `claim_ceiling` **per claim/row** (not one document-level block). Keep `confidence_score` and `limitation_notes` in intermediate artifacts for calibration.

**Interpretation:**
- High confidence never overrides the approved threshold.
- Low confidence forces explicit caveats even at low thresholds.
- Missing baselines or weak samples cap claims at descriptive/temporal.
- Keep every sentence within its `claim_ceiling` (at descriptive ceiling, frame competing explanations as questions to investigate, not preferred causes).

## Causal Threshold Scale

| Level | Label | Allowed phrasing | Minimum evidence bar |
| --- | --- | --- | --- |
| 1 | Descriptive | "X changed alongside Y" | Observation only |
| 2 | Temporal | "X preceded Y" | Ordered timestamps |
| 3 | Correlational | "X correlated with Y" | Stable association + stated limits |
| 4 | Inferential | "X may help explain Y" | Strong correlation + mechanism or comparative support |
| 5 | Causal (guarded) | "X may have contributed to Y" | Accepted evidence class, confounder analysis, human approval, no obs-only fallback |
| 6 | Causal (strong) | "X likely drove Y" | Experimental/strong quasi-exp, confounder analysis, counterfactual, human approval, caveat path |

## Causal Evidence Gate for Levels 5-6

**Accepted evidence classes:** randomized/controlled experiments; quasi-experiments (natural experiments, interrupted time series with credible comparison); instrumental variables; regression discontinuity; synthetic control; matching/weighting with sensitivity analysis.

**Required checks:**
- State evidence class in signal record.
- Document baseline/counterfactual.
- List main confounders and how each was tested, controlled, or left unresolved.
- Record robustness limits in `limitation_notes`.
- Obtain explicit human approval for level 5/6 language.

**Escalation rules:**
- Purely observational correlation caps at **level 4**; human approval never overrides this gate or direct user override.
- Observational data using an accepted quasi-experimental/matching design with justification may qualify for 5–6 subject to the full gate.
- Skeptic layer may downgrade language temporarily even if threshold stays unchanged.

## Lens Orchestration Modes

- **Adaptive (default):** Smallest lens set that answers the goal (typically 3–7 primary lenses + skeptic QA).
- **Exhaustive:** All relevant core lenses supported by data (audits, broad exploration).
- **User-Specified:** Only `include_lenses` minus `exclude_lenses` + mandatory skeptic QA. Warn if set cannot answer the goal cleanly.

## Canonical HITL State Machine

| Stage | Artifact | `continuous-feedback` | `checkpoint` | `review-and-revise` |
| --- | --- | --- | --- | --- |
| 1 | Brief & param resolution | Approval required only if `threshold`/`mode`/`template` inferred | Required if inferred; else show without blocking | Required if inferred; else continue to draft |
| 2 | Lens plan | Optional | **Pause** before signal mining | Optional |
| 3 | First formatted draft | Optional | **Pause** before finalizing/revising | **Pause** for consolidated feedback |
| 4 | Subsequent revisions | Iterate inline + audit note | Resume from affected checkpoint; pause at next required checkpoint | Resume from affected checkpoint; return revised draft + summary |

**Correction routing:**
- Goal, audience, KPI, threshold, mode, or template change → rerun from goal interpretation.
- `include_lenses`/`exclude_lenses`/emphasis → rerun from lens planning.
- Evidence, confidence, or claim strength challenge → rerun from signal mining through scoring, narrative, skeptic QA, output.
- Wording, audience fit, or formatting only → rerun from audience adaptation or output rendering.
- User may abort at any pause; else resume from earliest affected checkpoint.

## Human Feedback Contract

- `Deeper on X` / `Skip Y`: adjust lens allocation and emphasis.
- `Wrong direction`: restate goal, discard weak branches, re-ground.
- `Missing context`: absorb missing definitions/events/context.
- `Overclaiming`: lower language strength, add caveats, note evidence gaps.
- `Too noisy`: raise signal thresholds, trim low-value details.
- `Format wrong`: switch template or audience adaptation.

Add a short one-line audit note after each revision explaining what changed.
