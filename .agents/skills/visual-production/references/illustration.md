
# Illustration Craft

Create polished illustrations that carry information through layout, hierarchy, annotation, and visual structure — not just through text.

## Scope check

Use this skill when the message needs **bespoke visual composition**: infographic, poster, multi-panel explainer, academic figure, or presentation graphic where Mermaid is too limiting.

`presentation-grade` means the final artifact is targeting a slide deck, stakeholder report, or publication-quality PDF and needs custom layout, typography, annotations, or visual hierarchy beyond a standard Mermaid render.

Operational activation cues:

- 2 or more coordinated panels are needed.
- 3 or more callouts / annotations are needed around a focal visual.
- The layout is spatial, poster-like, or metaphor-driven rather than a normal x/y chart.
- The architecture or business story is already clear, but the final artifact needs a presentation-grade explainer beyond Mermaid.

Stop and route elsewhere when:

- the message fits an ordinary Mermaid diagram → use diagram-selection and syntax-validation guidance with the audience, source relationships and target renderer/version; request readable source plus validation status. If that capability or renderer is unavailable, retain text/table or explicitly unverified source rather than forcing a bespoke illustration. Syntax parsing does not render or verify meaning.
- the finding fits a standard chart, either at intake or after storyboarding → give a chart-selection capability the dataset, claim, baseline, audience, decision and evidence limits. Request a chart matched to the finding. If the capability is unavailable, retain the finding as text and identify the requested visual as unresolved.
- the task is mainly UI/product interface design → use an interface-design capability with the approved journey, UX-SPEC, state requirements and accessibility targets; if absent, do not turn an unresolved interface into an illustration
- the task needs C4 or architecture documentation → obtain an authoritative artifact from the architecture owner. Stop if system meaning or boundaries are unresolved. Use the approved artifact and preserve its caveats when turning it into a poster or explainer.

## Minimum input contract

Before drawing, capture at least:

- audience and destination artifact
- dominant takeaway or primary thesis
- source content or findings to visualize
- required panels, callouts, or comparisons
- output requirements (`svg`, `png`, `jpeg`, or source-only fallback)
- positive references to preserve and negative references or treatments to avoid
- palette, proportions, pacing/reading order, source/rights bounds, and any approved asset anchors
- for quantitative claims: source attribution plus upstream confidence / claim ceiling when available

If these are missing, ask for them or explicitly mark assumptions. Keep editable/source material distinct from rendered appearance.

## Operating flow

1. Clarify audience, format, size, and the dominant takeaway the illustration must carry.
2. Convert raw content into a storyboard: what must be seen first, second, and third.
3. Choose a [layout](layout-methodologies.md) that expresses the sequence or comparison.
4. Apply [visual grammar](visual-grammar.md) to establish hierarchy.
5. Draft one focal structure or keyframe with minimal decorative noise; produce SVG when the environment supports it, otherwise deliver a structural illustration spec suitable for SVG handoff. Inspect it, then decide **KEEP**, **ADJUST (one bounded delta)**, or **DISCARD** before expanding the full composition.
6. Run [visual QA](visual-qa-checklist.md) on the actual rendered/exported artifact at the intended viewing size. If no authorized viewer is available, report visual inspection `UNVERIFIED` rather than inferring appearance from source or a successful export.
7. Follow the [export and embedding checks](export-and-embedding.md). Return the editable source, requested export, alt text and any placement or caveat notes.

## Hard rules

- The illustration must have one primary thesis; comparison panels may present balanced alternatives as long as the dominant insight is still obvious.
- Layout is part of the meaning; do not place elements arbitrarily.
- Typography, spacing, alignment, and color must support hierarchy, not decorate randomly.
- Use visual metaphor only when a non-domain reader can understand it without a long explanation.
- If the illustration carries quantitative claims without an approved confidence or claim ceiling from upstream analysis, present certainty conservatively and caveat visibly.

## Stop conditions

- Required inputs remain too vague after clarification -> stop and ask instead of inventing a layout.
- Export tooling is unavailable -> deliver source/spec plus a fallback note rather than claiming production-ready raster output.

## Anti-patterns

| Temptation | Why wrong | Correct path |
|---|---|---|
| Decorate with icons everywhere | Noise competes with meaning | Use icons only where they encode information |
| Use a metaphor that needs paragraph-length explanation | The visual obscures instead of clarifies | Use direct labels or a simpler layout |
| Overload one infographic with many unrelated claims | The viewer loses the hierarchy | Split into one thesis with supporting panels |
| Promise polished raster output without tooling | Breaks trust when export fails | Deliver source/spec plus a clear fallback note |

See [illustration examples](README.md) for a migration poster and a multi-panel academic figure.
