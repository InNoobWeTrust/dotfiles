# lenses-outputs-filemap

## Built-In Lens Library

The core library ships with 15 built-in lenses defined in `references/lenses/`.

| File | Category | Primary Use |
| --- | --- | --- |
| [trend-time-series](lenses/trend-time-series.md) | Trend | Raw directional movement over time |
| [trend-rolling-average](lenses/trend-rolling-average.md) | Trend | Smooth noisy series |
| [trend-seasonality-inflection](lenses/trend-seasonality-inflection.md) | Trend | Separate seasonality from structural change |
| [comparison-actual-vs-target](lenses/comparison-actual-vs-target.md) | Comparison | Performance versus goals |
| [comparison-period-over-period](lenses/comparison-period-over-period.md) | Comparison | Change versus prior period |
| [comparison-segment-vs-segment](lenses/comparison-segment-vs-segment.md) | Comparison | Compare cohorts, regions, tiers, or channels |
| [comparison-peer-benchmark](lenses/comparison-peer-benchmark.md) | Comparison | Compare to peers or external benchmarks |
| [distribution-shape-percentiles](lenses/distribution-shape-percentiles.md) | Distribution | Understand spread, skew, and tails |
| [distribution-concentration-gap](lenses/distribution-concentration-gap.md) | Distribution | Detect Pareto concentration and inequality gaps |
| [driver-correlation-network](lenses/driver-correlation-network.md) | Driver | Map correlated factors |
| [driver-attribution](lenses/driver-attribution.md) | Driver | Allocate observed outcomes across contributors |
| [driver-factor-decomposition](lenses/driver-factor-decomposition.md) | Driver | Break top-line changes into component drivers |
| [anomaly-statistical-outlier](lenses/anomaly-statistical-outlier.md) | Anomaly | Detect mathematically unusual points |
| [anomaly-context-breach-changepoint](lenses/anomaly-context-breach-changepoint.md) | Anomaly | Detect rule breaches, contextual outliers, and regime shifts |
| [root-cause-investigation](lenses/root-cause-investigation.md) | Root cause | Structured diagnosis and drill-down |

These lenses intentionally cover the common analytical surface first. Domain-specific lenses should be added later without changing the core contracts.

## Output Templates

| Audience and goal | Outline |
|---|---|
| Leaders deciding what to do, with a short answer, recommendation and watchouts | [Executive summary](../assets/templates/executive-summary.md) |
| Analysts reviewing methods, assumptions, caveats, evidence trails and open questions | [Analyst deep dive](../assets/templates/analyst-deep-dive.md) |
| Operators reviewing actions, owners, thresholds and exceptions | [Ops action brief](../assets/templates/ops-action-brief.md) |
| Mixed or unknown audience needing consistent sections and a neutral tone | [Structured report](../assets/templates/structured-report.md) |

Use the four outlines above for narrative structure. Follow [document format selection](document-formats.md) and the [Typst build and delivery checks](typst-workflow.md) for saved reports. Preserve the canonical machine record in its required format.

## Required Prompt Components

Use the [component index](REFERENCE.md) to select the stage. When handing a prompt to a worker, include its linked contract sections or give the worker access to them.

## Minimum Deliverable Behavior

When running this skill:

- Extract or request the invocation fields.
- Recommend missing parameters without silently forcing them.
- Run at least one comparison or trend lens when the data supports it.
- Emit lens outputs with explicit `baseline_or_comparator` and `method_parameters` provenance.
- Attach confidence and evidence notes to every ranked insight.
- Respect the causal evidence gate before allowing level 5 or 6 language.
- Render only approved or downgraded claims from the post-QA artifact; blocked claims must not appear in final output.
- Prevent causal overclaiming above the approved threshold.
- Support iterative correction without restarting the whole workflow.

## File Map

- `references/README.md`: usage documentation and examples.
- `references/questionnaire/goal-framing.md`: fallback goal interpreter.
- `references/prompts/`: component-level prompt contracts.
- `references/lenses/`: built-in lens definitions.
- [Report outlines](#output-templates) by audience and goal.

## Run Status

Start from the [data narrative workflow](data-narrative.md) and load the prompt components for the selected stages.
