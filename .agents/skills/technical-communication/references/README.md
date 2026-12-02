# Data Storytelling

Use the [data narrative workflow](data-narrative.md) to turn source data into a report calibrated to the evidence and the reader's decision.

## When To Use It

Use this skill when the user wants more than a descriptive summary, including:

- Decision support tied to OKRs, KPIs, or business questions.
- Multi-lens analysis instead of a single chart explanation.
- Audience-adapted output for exec, analyst, ops, or customer readers.
- Explicit claim calibration and caveats.
- Iterative storytelling with human corrections.
- Choosing and crafting supporting charts when a visual clarifies the message better than text alone.

Do not use it as a replacement for data plumbing, dashboard implementation, formal econometric modeling, or bespoke infographic/poster composition. For the latter, hand off approved findings, audience, claim ceiling and export requirements to an authorized visual-composition capability; if unavailable, keep the supported narrative/simple chart or mark bespoke output blocked.

## Invocation

```text
Analyze `warehouse model mart.account_retention` to help reduce churn in SMB accounts for an `exec` audience, using threshold `4`, `adaptive` mode, and `checkpoint` HITL mode.
```

```text
Find the biggest drivers of checkout abandonment in `weekly checkout funnel mart` for an `analyst` audience, using `user-specified` mode with `comparison-period-over-period`, `comparison-segment-vs-segment`, and `driver-factor-decomposition`, while excluding `comparison-peer-benchmark`.
```

```text
Summarize customer-facing reliability changes from `incident review export + SLA trend table` for a `customer` audience, using `adaptive` mode with `trend-time-series` and `anomaly-context-breach-changepoint`, in `review-and-revise` HITL mode.
```

```text
Explain the most decision-relevant changes in the quarterly architecture adoption metrics for an `exec` audience, using `adaptive` mode and include Mermaid-ready supporting visuals only where they sharpen the takeaway.
```

See the [invocation contract](architecture-and-flow.md#invocation-contract) for required and optional fields. When `threshold`, `mode`, or `template` is inferred, mark it `[RECOMMENDED]` and pause for confirmation before lens planning.

## Workflow

Use the [operating flow](architecture-and-flow.md#operating-flow) for stage order and the [prompt index](REFERENCE.md) for each component. A supplied goal is authoritative. For missing context, use the [goal-framing questionnaire](questionnaire/goal-framing.md). Profile the source data before planning lenses; include a baseline-oriented lens when possible. Skeptic QA produces the approved or downgraded claim set used for rendering.

For visual output, choose the [chart type](visuals/chart-selection-heuristics.md), apply the [audience budget](visuals/audience-visual-budget.md) and [verify the figure](visuals/visual-qa-checklist.md). Use [Mermaid guidance](visuals/mermaid-craft.md) when sufficient. For other compositions follow the [visual handoff and fallback](data-narrative.md#visual-generation-gate).

Use the [HITL state machine](epistemic-and-hitl.md#canonical-hitl-state-machine) for default and alternative modes, required pauses and affected-stage revisions.

## Causal Thresholds

| Level | Meaning | Example |
| --- | --- | --- |
| 1 | Descriptive | "SMB churn rose 3.2 points while support backlog also increased." |
| 2 | Temporal | "The backlog spike preceded the churn increase by two weeks." |
| 3 | Correlational | "Backlog size correlated with churn across cohorts." |
| 4 | Inferential | "Backlog growth may help explain churn, especially in new SMB cohorts." |
| 5 | Causal (guarded) | "Backlog growth may have contributed to churn." |
| 6 | Causal (strong) | "Backlog growth likely drove churn." |

For levels 5 and 6, apply the [causal evidence gate](epistemic-and-hitl.md#causal-evidence-gate-for-levels-5-6). Observational correlation alone caps language at level 4 regardless of approval.

## Confidence Rules

Apply the [confidence contract](epistemic-and-hitl.md#epistemic-confidence-contract) to each material claim and use the [scoring formula](prompts/insight-scorer.md#scoring-formula) for ranking.

## Built-In Lens Library

Select from the [lens catalog](lenses-outputs-filemap.md#built-in-lens-library) by the question and available evidence.

## Supported Output Templates

Select an [output outline](lenses-outputs-filemap.md#output-templates) by audience and goal. The outline and final delivery format are separate decisions.

## Feedback Command Surface

The skill must interpret these forms directly:

- `Deeper on X`
- `Skip Y`
- `Wrong direction`
- `Missing context`
- `Overclaiming`
- `Too noisy`
- `Format wrong`

Expected behavior:

- Acknowledge the correction internally.
- Re-plan only the affected parts when possible.
- Preserve prior evidence that still stands.
- Add a one-line revision note in the next response.

## Example Runs

### Example 1: Executive Retention Story

```text
Understand the recent SMB churn increase using `retention dashboard export + support backlog table` for an `exec` audience, with threshold `4` and `adaptive` mode.
```

Expected output:

- Executive summary template.
- 3 to 5 lenses.
- Inferential but not causal language.
- Recommendation section at the end.

### Example 2: Open Exploration

```text
Find the most important changes in marketplace conversion last quarter using `conversion mart with weekly grain` for an `analyst` audience, with `exhaustive` mode and `continuous-feedback` HITL mode.
```

Expected output:

- Analyst deep-dive template.
- Broad lens coverage.
- Ranked insight table with caveats.

### Example 3: Operator Review

```text
Explain missed SLA performance and what to fix this week using `ticket SLA dataset` for an `ops` audience, with threshold `3` and the lenses `comparison-actual-vs-target`, `anomaly-context-breach-changepoint`, and `root-cause-investigation`.
```

Expected output:

- Ops action brief.
- Threshold-aware language.
- Action items, thresholds, and watch list.

### Example 4: User-Specified Lens Sweep

```text
Audit the biggest causes of renewal slippage using `renewals mart + CSAT table` for an `analyst` audience, in `user-specified` mode with `comparison-segment-vs-segment`, `driver-factor-decomposition`, and `distribution-concentration-gap`, excluding `comparison-peer-benchmark`, and using `checkpoint` HITL mode.
```

Expected output:

- Analyst deep-dive template unless the user overrides it.
- Only the requested lenses, minus any excluded lenses.
- Checkpoint pauses after lens planning and first formatted draft.

### Example 5: Escalate To Illustration Craft

```text
Summarize the architecture migration tradeoffs for an `exec` audience and include supporting visuals, but escalate only if the message needs a multi-panel explainer with annotated phases and callouts that Mermaid cannot carry cleanly.
```

Expected output:

- Start with an answer-first narrative and evidence-backed chart choice using this workflow.
- Stay with Mermaid if one or two simple visuals are enough.
- Use a visual-composition capability only when the final artifact needs bespoke layout, multiple coordinated panels, or annotation-heavy explanation; supply the approved narrative and evidence contract, and mark output blocked if that capability is unavailable.

## Implementation Notes

- The skill is tool-agnostic with respect to data access.
- The user remains responsible for authorizing data access and supplying sources.
- Emit intermediate artifacts cleanly enough for later UI or automation layers to consume.
- Extend domain-specific lens packs without replacing the built-in contracts.
