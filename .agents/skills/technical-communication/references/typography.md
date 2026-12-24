---
metadata:
  prototype-added: "2026-10-24"
  prototype-validation: "Starter and style block compiled as 2-page synthetic CV + tech/product specimens (Typst 0.15.1); absent font still produced PDF with warning."
  aci-review: "PASS WITH GAPS — explicit controls and blocked-render behavior; model-following and non-Latin/real-doc outcomes unverified."
---

# Typography and Spacing

For paginated Typst documents: choose controls and inspect results without redesigning content or overriding required templates.

## Establish the System First

1. **Respect the contract:** Confirm paper/screen use, page size, language/script, reader needs, required template, and page limit. Venue/company/accessible formats override generic heuristics; do not assume every CV fits one page.
2. **Start with a suitable template:** Use [Template selection](template-selection.md); retain its font and spacing defaults initially. Font substitution changes size, wrapping, and metrics.
3. **Choose body text first:** Set font family, size, and line measure, then leading, paragraph/list spacing, and heading hierarchy. Give code, captions, tables, and footnotes explicit roles.
4. **Centralize decisions:** Put a small named style block in the main source or template config. Change one control, rebuild, compare; never scatter `v()` calls through content.

**Conditional starting points (not rules):** Butterick suggests 10–12 pt body, 120–145% baseline-to-baseline line spacing, and ~45–90 chars/line for ordinary Latin prose (Wisconsin résumé guidance agrees on 10–12 pt and whitespace). Not valid for slides, equations, narrow columns, non-Latin scripts, or low-vision readers.

**Never translate baseline % directly into `par.leading`.** Typst's `par.leading` is edge-to-edge gap (bottom text edge to top edge of next line), not baseline distance. Keep the template default initially and inspect wrapped lines with the intended font.

## Match Symptom to Control

| Symptom / Intent | Typst Control | Guardrail |
|---|---|---|
| Lines inside paragraph too close/far | `par(leading: ...)` | Edge gap, not CSS `line-height` or spacing multiple |
| Paragraphs merge or look unrelated | `par(spacing: ...)`, `first-line-indent` | Pick space **or** indent; no repeated empty lines |
| Deliberate newline within paragraph | `linebreak()` or `\` + whitespace | Not a paragraph break; repeated breaks create empty lines |
| List item separation | `list(spacing: ...)`; numbered-list eq. | Distinct from `par.leading`; blank lines create loose lists |
| Heading/block surrounding gap | Scoped `block(above: ..., below: ...)` | Adjacent block gaps collapse; inspect before compensating |
| Letters too loose/tight | `text(tracking: ...)` | Leave body text at default; not a density control |
| Words too loose/tight | `text(spacing: ...)`, justification | Separate from tracking; inspect stretched justified lines |
| Bad letter pair | `text(kerning: ...)`, chosen font | Normally retain kerning; don't simulate with global tracking |
| Dates/labels drift on title wrap | `grid`, alignment, column sizing | Real columns/gutters, not spaces; `table` for tabular data |
| Overflow / extra page | Scope, column width, page settings | Diagnose cause; never start with negative tracking/gaps or tiny type |

**Defaults:** Typst `par.leading` = `0.65em`; `par.spacing` = `1.2em`. Tight lists use leading-based item spacing; loose lists use paragraph-based spacing.

**Tracking exceptions:** Slightly opening short all-caps/small-caps labels (0.05–0.12 em starting range in some Latin faces) is local only—not a body preset, and unsafe for joining scripts.

## Small Style Block (Illustrative)

Compiled with Typst 0.15.1 and `Libertinus Serif`. Discover available faces via `typst fonts`; never silently substitute to claim an intended layout was checked.

```typst
#let rhythm = (body: 11pt, leading: 0.65em, paragraph: 0.7em, item: 0.3em, section: 1.2em)
#set text(font: "Libertinus Serif", lang: "en", size: rhythm.body, tracking: 0pt, kerning: true)
#set par(leading: rhythm.leading, spacing: rhythm.paragraph, first-line-indent: 0pt)
#set list(spacing: rhythm.item)
#show heading: set block(above: rhythm.section, below: 0.5em)
```

Set/show rules apply in enclosing scope only; prefer template parameters over pasting over an established template.

For an entry with a date that wraps independently:

```typst
#grid(columns: (1fr, auto), column-gutter: 1em, [Long title that may wrap], [2024–2026])
```

Use semantic `table` for related row/column data. Neither visual columns nor selectable PDF text prove AT/ATS reading order.

## Verify and Correct

1. **Representative specimen:** Long title beside dates, wrapped paragraphs, multi-line lists, heading transitions, and hardest real content (tables/code, figures/equations/citations) in the intended language/script.
2. **Compile and read warnings:** Per [Typst workflow](typst-workflow.md). Exit 0 can still hide unknown-font warnings; missing glyphs may require visual review.
3. **Inspect final PDF:** Every page at readable size + thumbnails: no collisions, clipping, irregular gaps, crowded lines, missing glyphs, detached headings/captions, or blank pages. Text extraction complements but never replaces visual inspection.
4. **Fix the responsible layer:** Template parameters or shared style before patching paragraphs. Discuss prioritization/pagination before deleting meaning or compressing type.
5. **Recheck boundaries:** Longer label, near-page-break section, real font environment. Rebuild and reinspect after every edit; report visual check as blocked when rendering is unavailable.

## Sources

- Typst: [par](https://typst.app/docs/reference/model/par/), [text](https://typst.app/docs/reference/text/text/), [linebreak](https://typst.app/docs/reference/text/linebreak/), [lists](https://typst.app/docs/reference/model/list/), [blocks](https://typst.app/docs/reference/layout/block/), [grid](https://typst.app/docs/reference/layout/grid/), [table](https://typst.app/docs/reference/model/table/), [styling](https://typst.app/docs/reference/styling/).
- Butterick: [typography in 10 minutes](https://practicaltypography.com/typography-in-ten-minutes.html), [line spacing](https://practicaltypography.com/line-spacing.html), [letterspacing](https://practicaltypography.com/letterspacing.html), [paragraph spacing](https://practicaltypography.com/space-between-paragraphs.html).
- UW–Madison: [résumé guidance](https://careercenter.education.wisc.edu/prepare-apply/resume/).
