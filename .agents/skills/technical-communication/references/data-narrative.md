
# Data Storytelling

Turn data into **decision-ready** narratives: goal-aligned, multi-lens, evidence-backed, HITL-correctable, and visual when visuals improve comprehension.

## Success / non-goals

**Succeeds when:** answers the decision first; mandatory `## Lenses Used`; confidence + caveats + counter-signals; audience-adapted; provenance preserved; visuals clarify material evidence without overstating certainty.

**Not:** autonomous ETL; free-form causal claims past threshold; hidden CoT dumps; domain packs beyond built-in lenses; graphic-rich infographics or bespoke compositions requiring an authorized visual-composition capability beyond standard charts/Mermaid.

## Operating flow (load detail as needed)

1. Frame the decision and audience. Use the [goal-framing questions](questionnaire/goal-framing.md) to fill gaps.
2. Profile the authorized data and check the [invocation and import contracts](architecture-and-flow.md). When threshold, mode or template is inferred, mark it `[RECOMMENDED]` and pause for confirmation before lens planning.
3. Select [lenses](lenses-outputs-filemap.md#built-in-lens-library) in adaptive, exhaustive or user-specified mode.
4. Mine signals using the [confidence, causal evidence and feedback rules](epistemic-and-hitl.md).
5. [Score insights](prompts/insight-scorer.md) and run [skeptic QA](prompts/skeptic-qa.md). Use the approved or downgraded claims.
6. [Choose a chart](visuals/chart-selection-heuristics.md) when it clarifies the finding and [check the figure](visuals/visual-qa-checklist.md). Use [Mermaid](mermaid.md) when appropriate.
7. Render with an audience-specific [report outline](lenses-outputs-filemap.md#output-templates) and [output contract](prompts/output-engine.md). Revise without losing provenance.

## Hard contracts (always)

- Every material claim has a **confidence** profile separate from causal threshold.
- Causal language levels 5–6 require the **causal evidence gate** (see epistemic ref).
- Intermediate artifacts keep `baseline_or_comparator` and `method_parameters`.
- Output must include `## Lenses Used` with signal + baseline per lens.
- This skill guides narrative structure and evidence interpretation; it does not perform ETL, database queries, or statistical computation on its own.
- Visuals must not exceed the approved `claim_ceiling`; if certainty is weak, show caveats in text/caption.
- Before rendering, check each quantitative claim against its source values, including period, direction, denominator, and any derived ratio. Check each material narrative sentence against its recorded `claim_ceiling`; hedges, labels, or disclaimers do not lower the language level. Rewrite unsupported explanations as observations or questions, and correct/remove any mismatched calculation.
- At descriptive/temporal ceilings, naming a possible driver as an account of the observed pattern remains an explanatory claim even when hedged or listed among alternatives; retain it only as an evidence-seeking question that asks what observation or comparison would distinguish it, without asserting that it explains the pattern (for example, “may reflect X” versus “what evidence would distinguish X from Y?”).
- **Five number questions & three traps:** For every quantitative claim verify what it counts, its denominator, comparison baseline, source/method, and practical magnitude; surface **relative-vs-absolute** framing (show absolute baselines alongside multipliers), **mean-vs-median** skew on heavy-tailed distributions, and **regression to the mean** after extreme periods.
- **Calibrated uncertainty language:** Replace ambiguous probability adjectives (*"likely"*, *"high chance"*) with explicit numeric ranges or named scenarios when supported by evidence, without fabricating precision under deep uncertainty.

## Visual generation gate

Use the [audience visual budget](visuals/audience-visual-budget.md) only when a visual clarifies a material insight. Keep secondary evidence in text or tables when the visual budget is exhausted.

Choose the simplest effective chart first. Use Mermaid when it can convey the message cleanly. For a poster or other bespoke composition, give an authorized visual-composition capability the approved insight, source evidence, audience, claim ceiling and output format. Require editable source, export, alt text and visible caveats. If that capability is unavailable, keep the supported simpler visual or identify the requested export as blocked.

See [worked examples](README.md) for invocation and correction, and the [component index](REFERENCE.md) for individual prompt contracts.
