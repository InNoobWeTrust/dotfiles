# Mermaid Craft

Use Mermaid when an editable diagram will express the finding clearly. Follow [diagram selection and validation](../mermaid.md) for the type, syntax and destination renderer. Review the chart against the source data as well.

## Chart defaults

- Use an XY chart for simple quantitative charts. Get the syntax for the intended renderer from the [diagram catalog](../../assets/diagram-types.csv).
- Use `flowchart` for process, root-cause, and decision flow.
- Use a Sankey diagram only when the flow volumes are the message and the diagram remains readable.

## Readability limits

- Maximum ~6 series.
- Maximum ~12 categories on one axis.
- Do not pass raw granular data; aggregate first.
- Prefer horizontal category labels when category names are long.

## Craft rules

1. Title the visual with the takeaway, not the chart type.
2. Keep one dominant message per visual.
3. Direct-label important series or bars whenever Mermaid supports it; otherwise reduce legend dependence.
4. Use restrained color: one accent for focus, neutrals for context.
5. Start quantitative axes at zero for bars unless there is an explicit reason not to; if not, say so in the caption.
6. For complex infographic layouts use the [bespoke visual handoff](../data-narrative.md#visual-generation-gate).
7. Keep one question, flow or layer per node-based diagram. Split separate flows such as ingestion, aggregation and output routing into focused diagrams and link them from a short orientation note. For XY charts and Sankey diagrams, use the quantitative readability limits above.

## Escalation triggers

Use the visual-composition handoff when you need:

- custom layout with multiple visual panels
- rich annotation, callouts, or visual metaphor
- poster / infographic treatment
- polished SVG work where typography and spacing are first-class concerns
