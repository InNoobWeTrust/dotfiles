---
metadata:
  prototype-added: "2026-10-09"
  hybrid-pattern-updated: "2026-10-20"
  lifecycle: "Prototype"
  maintenance-review: "Audit after the first 1–2 real document deliveries: compile the starter, inspect a table/code/diagram/link example, and exercise required-Markdown and missing-tooling controls. Local compilation, recipient usability, and accessibility have not yet been demonstrated by this guidance change."
  aci-review: |-
    Result: PASS WITH GAPS — format/source/failure contracts are explicit; runtime delivery remains unverified.
    Main risks: Overbroad Markdown exceptions, unavailable tooling/assets, stale PDF, inaccessible or leaking output.
    Interface upgrades: Consumer gate, format-native templates, direct build, one source per narrative, explicit blocked delivery, bounded local execution, final-revision checks.
  hybrid-pattern-review: "Markdown entries and concise summaries route to an assembled Typst/PDF book for depth. Source-level checks cover the entry-only, multi-chapter, native-consumer and missing-compiler paths; actual delivery and reader usability still require the final-revision checks above and review after the next 1–2 uses."
---

# Typst Authoring and PDF Delivery

Use for human-facing documents selected by [Document format selection](document-formats.md). Keep the task's domain skill for content; this reference supplies authoring and delivery, not a second research/specification workflow.

## 1. Establish the Reader and Build Inputs

- **Reader contract:** State audience, purpose, scope, and assumed knowledge visibly. Set document title/author metadata where appropriate and the correct text language; do not add Markdown YAML frontmatter to `.typ`.
- **Dependencies:** Prefer built-in Typst features and local assets. Record the compiler version, required fonts, asset paths, and exact package versions when used; pinning a package does not make it available offline.
- **Template fit:** Preserve an existing suitable template or required publisher/company format. Otherwise use [Template selection](template-selection.md); inspect dependencies before importing, and keep content structure separate from page styling.
- **Local and bounded:** Follow execution safety practices. Typst defaults its input root to the main file's parent; widen `--root` only to the smallest necessary, secret-free input tree. Root containment is a compiler restriction, not an OS sandbox or protection for secrets inside that tree.
- **Acquisition and privacy:** Uncached published packages download on demand; use approved network access and scratch/cache locations. Do not install tools or send content to the hosted editor without authorization. A missing compiler/package is a build blocker, not a reason to revert to Markdown.

## 2. Author Once, Compile Directly

Check the available compiler and build from the document project directory. If the document uses Mermaid figures, make sure the referenced SVGs are present and current before compiling; see [Build Mermaid figures for Typst](#build-mermaid-figures-for-typst).

```sh
typst --version
typst compile report.typ report.pdf
```

For interactive local editing, Typst can rebuild on changes:

```sh
typst watch report.typ
```

Typst watch does not regenerate Mermaid figures. Agent-managed watchers still follow the existing process-management rules. Prefer the repository's existing build command where one exists; do not add a converter service, custom wrapper, or second maintained prose format for a single document.

**Dependency-light starter (`report.typ`):** replace the example reader contract and content, and set the language for the actual audience.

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
+ *Prepare:* Confirm the stated prerequisites.
+ *Act:* Follow the smallest working example.
+ *Verify:* Compare observable output with the expected result.

== Failure Modes
Describe the symptom, cause, and safe next action.
```

This is a content/layout starter, not evidence that a particular environment compiled it. For long documents, use native headings, an outline, and included `.typ` sections; judge source size separately from PDF size.

**Spacing is not guesswork:** Use [Typography and spacing](typography.md) for scoped style settings and a rendered test specimen. Typst's `par.leading` is an edge-to-edge gap, not a baseline multiplier; changing fonts can invalidate previous wrapping and spacing checks.

### Repository entry and assembled book

Keep the GitHub reading path short: **Markdown entry → full PDF → contents, chapters and appendices inside that PDF**. A portable topic layout is:

```text
<topic>/
  README.md          # main points, audience, caveats, link to <topic>.pdf
  <topic>.typ        # shared layout, reader contract, outline, chapter includes (never a stub like main.typ)
  <topic>.pdf        # current rendered book, beside its source
  details/
    foundations.typ
    applications.typ
  figures/           # optional Mermaid figure directory
    flow.mmd         # editable diagram source
    flow.svg         # generated image; may be kept locally
  references.bib     # preferred source records when citing works; assets/ is optional
```

Name the root `.typ` and `.pdf` after the topic or document title (e.g., `<topic>.typ` and `<topic>.pdf`), never a generic stub such as `main.typ` or `main.pdf`. An existing `<topic>.md` entry may serve instead of `README.md`; do not add redundant entry pages. Keep book-specific layout in `<topic>.typ`, and let chapter files contain their headings and content:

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

**Build:** from this topic directory, use `typst compile <topic>.typ <topic>.pdf` once the [required Mermaid SVGs](#build-mermaid-figures-for-typst) are present and current. The Markdown entry links `[Read the complete guide (PDF)](./<topic>.pdf)` and may link `<topic>.typ` for maintainers; neither a full Markdown mirror nor separate PDFs for each chapter is needed.

**Reader checks:** include supporting chapters and appendices in the compiled book, with navigable headings, references and consistent page numbering. Check the entry's repository-relative PDF link locally, and test GitHub viewing/download when published access is available; do not imply a live GitHub check from a local build alone.

## 3. Include Visuals and Portable References

- **Bibliography first:** Prefer `.bib` (BibLaTeX/BibTeX-compatible records supported by Typst) for authors, titles, dates, URLs/DOIs, access dates and representable source notes. Cite keys with `@key` or `#cite(<key>)` and generate the reference list with `#bibliography("references.bib")`; keep source metadata in one place, not a parallel `.typ` catalog.
- **Narrow fallback:** Use `.typ` for source-reference information only when `.bib` is unsuitable or cannot represent the information adequately, such as a claim-specific explanation of conflicting evidence that needs prose or a comparison figure. Keep the bibliographic records in `.bib` when possible; an unusual record or missing metadata alone is not a reason to abandon it. Preserve consequential authority/retrieval caveats near affected claims even when also recorded in bibliography notes; do not invent missing fields or imply an inaccessible source was read.
- **Tables and code:** Use native `#table` and raw/code blocks. Markdown tables, GFM alerts, and Mermaid fences are not Typst rendering instructions; check code copyability in the PDF.
- **Embedding:** Include a caption and meaningful alt text. Reference SVG/PNG assets using ordinary Typst paths. For example, from `<topic>.typ`:

```typst
#figure(
  image("figures/flow.svg", width: 100%, alt: "Input passes through validation to the report."),
  caption: [Document processing flow.],
)
```

- **Navigation:** Use internal labels/references for included sections. For external material, use stable accessible URLs or a tested bundle; relative repository `.md` links are not automatically usable in a detached PDF.
- **Repository entry points:** Keep Markdown README/index/topic entries with useful main points, key caveats and links to the full PDF and editable source. Do not turn the entry into a second authored report.

### Build Mermaid figures for Typst

1. **Pair sources and outputs.** Keep `.mmd` as the canonical editable source, preferably one diagram per file. Put the source and generated SVG together with the same basename, such as `figures/flow.mmd` and `figures/flow.svg`, and keep any renderer configuration nearby. Follow established repository layout when it differs.
2. **Reference SVGs directly.** Use ordinary Typst paths relative to the referencing file, such as `figures/flow.svg` from `<topic>.typ` or `../figures/flow.svg` from `details/overview.typ`. Generated SVGs may stay beside their sources; the repository owner decides whether to track or ignore them. If a clean checkout does not include them, document the render step and generate them before compiling.
3. **Validate and render.** Record the approved renderer, version and configuration. Follow the [syntax validation procedure](validation.md) for the exact `.mmd`, including its manual-review fallback when parsing is unavailable. Regenerate missing or stale SVGs at the referenced paths when diagram sources or renderer settings change, without overwriting authored assets. If regeneration is required and cannot run, report the blocker rather than installing tooling silently or using stale output. Scratch builds are optional; preserve the relative layout and Typst input root if using one.
4. **Compile and inspect.** Compile the entry point with Typst and inspect the new PDF for legible figures, captions, meaningful text alternatives and layout. Parser or compiler success is not visual proof. If labels disappear or Typst warns about SVG foreign objects, configure the renderer to emit SVG text (for example, top-level `"htmlLabels": false` in the Mermaid CLI 12.2.0 JSON config), then regenerate and inspect again.
5. **Deliver.** Keep the checked PDF, editable sources, renderer configuration and required authored assets. Leave SVG retention to the repository's choice. Clean up only scratch owned by the build; never ship an older PDF as current after a failed build.

## 4. Verify the Final Revision and Deliver

| Check | Required observation |
|---|---|
| Fresh build | Compilation succeeds from final source/assets; no older output is passed off after failure |
| Fonts and typography | Review compiler warnings; confirm intended fonts/glyphs, consistent line/paragraph/list/section spacing and wrapping per [Typography and spacing](typography.md#verify-and-correct) |
| Layout and content | Pages open; no clipping, missing glyphs, broken tables, absent diagrams, or misplaced caveats |
| Reader workflow | Primary task, code copyability, navigation, and links work in the intended distribution context |
| Accessibility | Correct language, semantic headings/tables, figure alternatives, contrast, and reading order reviewed |
| Privacy | PDF metadata, links, attachments, and visible content contain only intended information |
| Rebuildability | Required source/assets and compiler/font/package assumptions are available to the intended maintainer; for Mermaid figures, the `.mmd` sources and recorded renderer/configuration and paths allow SVG regeneration |

PDF tagging is enabled by default, but successful compilation/tagging is not proof of accessibility. Use PDF/UA checks when required and supported by the installed version, plus appropriate manual review; do not disable tags by default.

Deliver the checked PDF and the source/assets needed for the agreed editable handoff. If compilation or inspection is unavailable, label the source **uncompiled/unverified**, state which requested output is missing and the exact next build/check step, and never present a stale PDF as current; do not silently install, upload, or substitute Markdown. Any subsequent source/asset edit requires rebuilding and rechecking.

## Sources

- [Official compiler and CLI](https://github.com/typst/typst) — Direct compile/watch workflow; no Markdown converter required.
- [PDF export and accessibility](https://typst.app/docs/reference/pdf/) — Default output/tagging and limitations of automated accessibility checks.
- [Bibliography and citations](https://typst.app/docs/reference/model/bibliography/) — Native `.bib` input, citation keys and generated reference lists.
- [Paths and project roots](https://typst.app/docs/reference/foundations/path/) — Input-root semantics; not a claim of OS isolation.
- [Packages](https://github.com/typst/packages#downloads) — Exact-version imports, on-demand acquisition, cached offline use.
- [Images](https://typst.app/docs/reference/visualize/image/) — SVG/PNG embedding and alternatives.
