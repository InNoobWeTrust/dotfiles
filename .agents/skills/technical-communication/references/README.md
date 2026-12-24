# Data Storytelling

Use the [data narrative workflow](data-narrative.md) to turn source data into an evidence-calibrated report tailored to the reader's decision.

## When To Use

- Decision support tied to OKRs, KPIs, or business questions.
- Multi-lens analysis, audience-adapted output (`exec`, `analyst`, `ops`, `customer`), explicit claim calibration/caveats, iterative HITL storytelling.
- Choosing supporting charts when a visual clarifies better than text.

Do not use for data plumbing, dashboards, formal econometric modeling, or bespoke infographic/poster composition (hand off approved findings, audience, claim ceiling, and export requirements to an authorized visual-composition capability; if unavailable, keep supported narrative/simple chart or mark bespoke output blocked).

## Invocation

```text
Analyze `warehouse model mart.account_retention` to help reduce churn in SMB accounts for an `exec` audience, using threshold `4`, `adaptive` mode, and `checkpoint` HITL mode.
```

See the [invocation contract](architecture-and-flow.md#invocation-contract) for required/optional fields. When `threshold`, `mode`, or `template` is inferred, mark `[RECOMMENDED]` and pause for confirmation before lens planning.

## Workflow

Use [operating flow](architecture-and-flow.md#operating-flow) for stage order and the [prompt index](REFERENCE.md) for each component. Profile source data before planning lenses; include a baseline lens when possible. Skeptic QA emits the approved/downgraded claim set for rendering.

For visuals: choose [chart type](visuals/chart-selection-heuristics.md), apply [audience budget](visuals/audience-visual-budget.md), [verify the figure](visuals/visual-qa-checklist.md), and use [Mermaid guidance](visuals/mermaid-craft.md) when sufficient (else [visual handoff/fallback](data-narrative.md#visual-generation-gate)). Use [HITL state machine](epistemic-and-hitl.md#canonical-hitl-state-machine) for pauses and affected-stage revisions.

## Causal Thresholds

| Level | Meaning | Example |
| --- | --- | --- |
| 1 | Descriptive | "SMB churn rose 3.2 pts while backlog increased." |
| 2 | Temporal | "Backlog spike preceded churn rise by two weeks." |
| 3 | Correlational | "Backlog size correlated with churn across cohorts." |
| 4 | Inferential | "Backlog growth may help explain churn in new SMB cohorts." |
| 5 | Causal (guarded) | "Backlog growth may have contributed to churn." |
| 6 | Causal (strong) | "Backlog growth likely drove churn." |

For levels 5–6, apply the [causal evidence gate](epistemic-and-hitl.md#causal-evidence-gate-for-levels-5-6). Observational correlation alone caps language at level 4 regardless of approval.

## Confidence & Selection

- **Confidence**: Apply [confidence contract](epistemic-and-hitl.md#epistemic-confidence-contract) per material claim; rank via [scoring formula](prompts/insight-scorer.md#scoring-formula).
- **Lenses**: Pick from [lens catalog](lenses-outputs-filemap.md#built-in-lens-library).
- **Templates**: Pick from [output outlines](lenses-outputs-filemap.md#output-templates) (outline ≠ delivery format).

## Feedback Commands

Interpret directly: `Deeper on X`, `Skip Y`, `Wrong direction`, `Missing context`, `Overclaiming`, `Too noisy`, `Format wrong`. Re-plan only affected parts, preserve standing evidence, and add a one-line revision note in the next response.

## Implementation Notes

- Tool-agnostic for data access; user authorizes sources.
- Emit intermediate artifacts cleanly for UI/automation consumption.
- Extend domain-specific lens packs without replacing built-in contracts.
