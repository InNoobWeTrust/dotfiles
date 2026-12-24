# Illustration Craft

Bespoke visual composition (infographic, poster, multi-panel explainer, academic figure, presentation graphic) where layout, hierarchy, and annotation carry meaning beyond Mermaid.

## Scope Check

Activate when ≥2 coordinated panels, ≥3 focal callouts/annotations, spatial/poster/metaphor layout, or `presentation-grade` output (deck, report, PDF) is needed. Route elsewhere when:
- Ordinary Mermaid diagram fits → diagram selection + syntax validation (retain text/table if unavailable; syntax parse ≠ rendered verification).
- Standard x/y chart fits → chart selection with dataset/claim/baseline/audience/evidence limits (else text + unresolved note).
- UI/product interface → interface-design capability with approved journey, UX-SPEC, states, a11y.
- C4/architecture doc → obtain authoritative artifact from architecture owner; stop if boundaries unresolved.

## Minimum Input Contract

Capture (or mark assumptions explicitly): audience & destination, dominant thesis, source content, required panels/callouts/comparisons, output format (`svg`/`png`/`jpeg`/source-only), positive/negative refs, palette/proportions/reading order/rights bounds/asset anchors, and source attribution + confidence ceiling for quantitative claims. Keep editable source distinct from rendered appearance.

## Operating Flow

1. Clarify audience, format, size, and dominant takeaway.
2. Storyboard viewing order (first, second, third).
3. Choose a [layout](layout-methodologies.md) and apply [visual grammar](visual-grammar.md).
4. Draft **one focal structure/keyframe** (SVG if supported, else structural spec). Inspect and decide **KEEP / ADJUST (1 bounded delta) / DISCARD** before expanding.
5. Run [visual QA](visual-qa-checklist.md) on the **rendered** artifact at intended viewing size (no viewer → report `UNVERIFIED`).
6. Run [export and embedding checks](export-and-embedding.md); return editable source, export, alt text, and caveats.

## Hard Rules, Stops & Anti-Patterns

- One primary thesis; layout encodes meaning; typography/spacing/color serve hierarchy; metaphors must be readable without paragraphs; caveat unconfirmed quantitative claims visibly.
- **Stops:** vague inputs after clarification → stop and ask; missing export tooling → deliver source/spec + fallback note (never claim production raster output).
- **Avoid:** decorative icon clutter, opaque metaphors, overloading one graphic with unrelated claims, promising unrendered raster output.

See [illustration examples](README.md).
