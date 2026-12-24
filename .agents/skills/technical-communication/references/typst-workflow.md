---
metadata:
  prototype-added: "2026-10-09"
  hybrid-pattern-updated: "2026-10-20"
  lifecycle: "Prototype"
  maintenance-review: "Audit after first 1–2 real deliveries: compile starter, inspect table/code/diagram/link, test required-Markdown and missing-tooling controls."
  aci-review: "PASS WITH GAPS — explicit contracts; runtime delivery unverified. Key risks: overbroad Markdown exceptions, missing tooling/assets, stale PDF, leaking output."
---

# Typst Authoring and PDF Delivery

Use for human-facing documents selected by [Document format selection](document-formats.md). Keep the task's domain skill for content; this reference covers authoring and delivery only.

## 1. Reader and Build Inputs

- **Reader contract:** State audience, purpose, scope, and assumed knowledge visibly. Set document title/author metadata and text language; no YAML frontmatter in `.typ`.
- **Dependencies:** Prefer built-ins and local assets. Record compiler version, required fonts, asset paths, and exact package versions (pinning does not guarantee offline availability).
- **Template fit:** Keep existing suitable templates or publisher formats; otherwise use [Template selection](template-selection.md). Inspect dependencies before importing; separate content from styling.
- **Local and bounded:** Default input root is the main file's parent; widen `--root` only to the smallest secret-free tree needed. Root containment is not an OS sandbox or secret guard inside that tree.
- **Acquisition and privacy:** Uncached packages download on demand; use approved network access and scratch/cache paths. Never install tools or send content to hosted editors without authorization. A missing compiler/package is a build blocker, not a reason to revert to Markdown.

## 2. Author Once, Compile Directly

Ensure Mermaid SVGs are present and current ([Build Mermaid figures for Typst](#build-mermaid-figures-for-typst)), then build from the project directory:

```sh
typst --version
typst compile report.typ report.pdf
typst watch report.typ   # interactive; does not regenerate Mermaid SVGs
```

Prefer existing repo build commands; do not add converter services, custom wrappers, or parallel maintained prose formats.

**Dependency-light starter (`report.typ`):**

```typst
#set document(title: "Technical Note")
#set text(lang: "en", size: 11pt)
#set page(paper: "a4", margin: 22mm, numbering: "1")

= Technical Note

#table(
  columns: (auto, 1fr),
  table.header([*Reader contract*], [*Value*]),
  [Audience], [Developers using the documented capability],
  [Purpose], [Complete the primary task and recognize failures],
  [Scope], [Supported use, prerequisites, and exclusions],
)

== Summary
Explain what the capability does and when to use it.

== Procedure
+ *Prepare:* Confirm prerequisites.
+ *Act:* Follow the smallest working example.
+ *Verify:* Compare observable output with expected result.

== Failure Modes
Describe symptom, cause, and safe next action.
```

Use [Typography and spacing](typography.md) for scoped styles and a rendered specimen; `par.leading` is an edge-to-edge gap, not a baseline multiplier.

### Repository entry and assembled book

Reading path: **Markdown entry → full PDF → contents, chapters, and appendices inside that PDF**.

```text
<topic>/
  README.md          # main points, audience, caveats, link to <topic>.pdf
  <topic>.typ        # layout, reader contract, outline, includes (never main.typ)
  <topic>.pdf        # current rendered book beside source
  details/           # foundations.typ, applications.typ
  figures/           # optional: flow.mmd + flow.svg
  references.bib     # preferred citation records
```

Name root `.typ`/`.pdf` after the topic, never `main.typ`/`main.pdf`. An existing `<topic>.md` can serve instead of `README.md`.

```typst
#set document(title: "Topic Guide")
#set text(lang: "en")
#set page(numbering: "1")
= Topic Guide
Audience, purpose, scope, and key limitations go here.
#outline(title: [Contents])
#include "details/foundations.typ"
#include "details/applications.typ"
```

**Build:** Run `typst compile <topic>.typ <topic>.pdf` after generating current Mermaid SVGs. The Markdown entry links `[Read the complete guide (PDF)]` → `./<topic>.pdf` (no full Markdown mirror or per-chapter PDFs needed). Check the PDF link locally, and test GitHub viewing/download when published access exists.

## 3. Visuals and Portable References

- **Bibliography first:** Prefer `.bib` with `@key` / `#cite(<key>)` and `#bibliography("references.bib")`; avoid parallel `.typ` catalogs. Use `.typ` only when `.bib` cannot represent the info (e.g., claim-specific conflicting-evidence prose or comparison figure). Keep authority/retrieval caveats near affected claims; never invent fields or imply an inaccessible source was read.
- **Tables and code:** Use native `#table` and raw blocks (not Markdown tables, GFM alerts, or Mermaid fences). Check code copyability in the PDF.
- **Embedding:** Caption + meaningful alt text, ordinary Typst paths (e.g. `figures/flow.svg` from `<topic>.typ`):

```typst
#figure(
  image("figures/flow.svg", width: 100%, alt: "Input passes through validation to the report."),
  caption: [Document processing flow.],
)
```

- **Navigation:** Internal labels for included sections; stable accessible URLs or tested bundles for external material (relative `.md` links do not work in detached PDFs). Keep Markdown entries concise with links to PDF and editable source.

### Build Mermaid figures for Typst

1. **Pair sources and outputs:** Keep editable `.mmd` beside same-basename `.svg` (e.g., `figures/flow.mmd` + `figures/flow.svg`) and renderer config nearby. Follow established repo layout when it differs.
2. **Reference SVGs directly:** Use paths relative to the referencing file (`figures/flow.svg` from `<topic>.typ`; `../figures/flow.svg` from `details/overview.typ`). Document the render step if SVGs aren't tracked.
3. **Validate and render:** Record renderer, version, and config. Follow [syntax validation](validation.md) for the exact `.mmd` (including manual fallback). Regenerate missing/stale SVGs before compiling; if blocked, report rather than silently installing or using stale output.
4. **Compile and inspect:** Check PDF for legible figures, captions, alt text, and layout. Parser/compiler success ≠ visual proof. If labels vanish or Typst warns about SVG foreign objects, set renderer to emit SVG text (e.g., top-level `"htmlLabels": false` in Mermaid CLI 12.2.0 JSON config), regenerate, and reinspect.
5. **Deliver:** Keep checked PDF, editable sources, renderer config, and authored assets. Clean up only build-owned scratch; never ship a stale PDF after a failed build.

## 4. Verify the Final Revision and Deliver

| Check | Required observation |
|---|---|
| Fresh build | Compiles from final source/assets; no stale output passed off |
| Fonts & typography | Review warnings; confirm fonts/glyphs and spacing per [Typography and spacing](typography.md#verify-and-correct) |
| Layout & content | Pages open; no clipping, missing glyphs, broken tables, absent diagrams, misplaced caveats |
| Reader workflow | Primary task, code copyability, navigation, and links work in target context |
| Accessibility | Language, semantic headings/tables, alt text, contrast, reading order reviewed |
| Privacy | Metadata, links, attachments, and visible content contain only intended info |
| Rebuildability | Sources, assets, compiler/font/package assumptions, `.mmd` + renderer config allow regeneration |

PDF tagging is enabled by default, but compilation/tagging ≠ accessibility proof. Run PDF/UA checks when required and supported, plus manual review.

Deliver the checked PDF and editable sources/assets. If compilation or inspection is unavailable, label source **uncompiled/unverified**, state the missing output and exact next step, and never ship a stale PDF or silently install, upload, or substitute Markdown. Any later edit requires rebuilding and rechecking.

## Sources

- [Official compiler and CLI](https://github.com/typst/typst) — Direct compile/watch workflow.
- [PDF export and accessibility](https://typst.app/docs/reference/pdf/) — Default tagging and automated check limits.
- [Bibliography and citations](https://typst.app/docs/reference/model/bibliography/) — Native `.bib` input and keys.
- [Paths and project roots](https://typst.app/docs/reference/foundations/path/) — Input-root semantics (not OS isolation).
- [Packages](https://github.com/typst/packages#downloads) — Exact-version imports, on-demand download, offline cache.
- [Images](https://typst.app/docs/reference/visualize/image/) — SVG/PNG embedding and alt text.
