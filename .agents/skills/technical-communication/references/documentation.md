# Technical Documentation

Human-facing technical docs build shared mental models, communicate decisions, and enable immediate action. Before editing, read [Editorial working principles](working-principles.md#editing). Apply [Document format selection](document-formats.md) before picking a filename or template: keep repository entry pages and concise main points in Markdown; use [Typst workflow](typst-workflow.md) for substantial explanations assembled into one PDF beside its source. For typography or templates across document types (CVs, product docs, papers), use [Typography and spacing](typography.md) and [Template selection](template-selection.md) without imposing this guide workflow.

Prefer `.bib` for bibliographic records and generated reference lists; use Typst for source references only when `.bib` cannot represent them adequately.

## Scope

Use for authoring, rewriting, formatting, or sharding human-facing docs (`docs/`), code module `README.md`s, and system overviews.

Do **not** load for:
- Compact metadata (agent descriptions, labels, config values) — no doc scaffolding or rationale.
- Writing/refactoring code, fixing bugs, or UI/UX mockups/tokens.
- Defining product/technical/behavior requirements (use the domain owner; compose this skill only for presentation).
- Internal agent tracking (atomic plans, phase specs, consensus boards) — route through scoped coordination memory in Phase 1.

## Domain-Owned Specifications

Product-intent, technical-design, and behavior/acceptance artifacts stay owned by their domain capability. This skill formats and polishes an approved artifact without redefining semantics. If the authoritative source or owner is unavailable, mark affected content unresolved and ask. Preserve decision-relevant constraints, testable contracts, uncertainties, and required technical detail; executable specs keep their native consumer format per [Document format selection](document-formats.md).

## Workflow Phases

### Phase 1 — Audience Routing & Information Layering
1. **Audience & Destination Gate**: Establish audience, expertise, purpose, medium/access constraints, and exclusions before writing. Stop on unresolved high-impact context or conflicting requirements.
   - **Human-facing**: Architecture, guides, API refs → `docs/`; module role, surface, usage → `<module>/README.md`.
   - **Agent-facing / Internal**: Atomic plans (`plan.md`), slice phase files (`phases/01-*.md`), consensus boards, execution checkpoints → **STOP** and use an authorized scoped coordination-memory capability with record type and privacy scope. If scope, destination, or write permission is unavailable, report the blocker; never guess a path or write to `docs/`.
   - See [`document-routing-and-audience.md`](document-routing-and-audience.md).
   - **Reader contract**: Record `audience`, `purpose`, and `scope` (coverage/exclusions). Typst: short visible summary + supported metadata (no YAML frontmatter). Markdown: concise YAML frontmatter where supported; preserve existing fields and verify permitted fields for tool-consumed files (`SKILL.md`).
2. **Document Layer**:
   - **Index**: Repo router in `README.md`/`INDEX.md` (< 40 rows). Book outlines belong in Typst.
   - **Entry**: Markdown topic overview (`<topic>.md` or `README.md`): main points, caveats, descriptive link to PDF (< 8 KB source).
   - **Leaf**: Substantial details/appendices in `details/<leaf>.typ`, included by `<topic>.typ` (never `main.typ`), rendered as `<topic>.pdf`. Preserve required native formats for agent/parser references.
3. **Reading Path**: Follow [Reader path and supporting layers](reader-path.md): classify content as essential, optional, or unnecessary. Keep prerequisites and consequential caveats near their use; move optional support to named destinations.
4. **Size Limits & Sharding**: Over **12 KB**, shard into leaves (Pattern A) or numbered files (Pattern B) per [`progressive-disclosure.md`](progressive-disclosure.md).

### Phase 2 — Abstraction Calibration & Visual Scaffolding
1. **Calibrate Abstraction**: Focus on what it is, why it matters, and how to use it. Replace low-level minutiae with high-level architecture and concise pseudocode; eliminate unexplained jargon.
2. **Top Metadata Block**: Open with a summary table (Objective/Goal, Prerequisites, Boundaries).
3. **Diagram Anchor**: Draft a diagram first for multi-component interactions or state flows to replace redundant prose. For Mermaid in Typst, prefer editable `.mmd` sources per [Build Mermaid figures for Typst](typst-workflow.md#build-mermaid-figures-for-typst).
4. **Table Allocation**: Convert parameter lists, config matrices, status listings, and trade-offs into native tables (`#table` in Typst; Markdown tables in Markdown).
5. **Typography**: For paginated output, apply [Typography and spacing](typography.md) before tuning density. See [`visual-rhythm-and-scannability.md`](visual-rhythm-and-scannability.md).

### Phase 3 — Drafting with Canonical Templates
1. Pick the [canonical outline](templates.md) for guides, overviews, indices, entries, leaves, or module READMEs.
2. Apply [paragraph limits and bold list lead-ins](visual-rhythm-and-scannability.md#the-six-visual-disciplines).
3. **Alert Hygiene**: Native callouts only for critical details; never stack them. GFM alerts (`> [!WARNING]`) are Markdown-only, not Typst syntax.

### Phase 4 — Scannability, Abstraction, & Link Audit
1. **5-Second Scan**: Goal, components, and primary command/table immediately visible.
   - **Reader-path check**: Main path works while skipping optional notes; supporting details are discoverable. Report source-only checks separately from reader testing.
2. **Abstraction & Jargon Audit**: No agent execution noise, raw checklists, or unexplained jargon. Verify prose matches declared audience/purpose/scope (metadata alone doesn't prove fit).
3. **Link Verification**: Detached PDFs must not depend on the author's checkout; use internal labels, accessible URLs, or a tested bundle.
4. **No Orphan Leaves**: Link the PDF from its Markdown entry; include every intended Typst chapter in the book and its outline.
5. **Typst Delivery Check**: Compile and inspect the final PDF per [Typst workflow](typst-workflow.md); invalidate checks after later edits.

## Stop Conditions

- **Agent artifacts in `docs/`**: Halt and route to authorized scoped coordination memory; if unresolved, stop and report.
- **Uncalibrated abstraction**: Low-level execution minutiae, commit logs, or internal jargon → halt and recalibrate.
- **Hidden essentials**: Understanding/acting requires an optional note or appendix → restore to main path.
- **Unclear audience/goal**: Target reader or objective ambiguous → stop and clarify.
- **Monolithic creep**: Entry exceeds 16 KB without sharding into `details/` → halt and extract leaves first.
- **Invented commands**: Never document commands, flags, or config keys without verifying they exist in the repo.
- **Unbuilt/stale PDF**: Report blocker and incomplete artifact; never silently install, upload, substitute Markdown, or ship an older PDF as current.

## Deliverables Checklist

- Confirm Phase 1 destination, reader contract, and layer match the request.
- Confirm summary table, diagrams for multi-component flows, tables, and list/paragraph formatting (Phases 2–3).
- Verify main path without optional notes, links, audience fit, and technical detail. Compile/inspect required PDFs from the final revision and flag blocked outputs.

## Anti-Patterns

| Temptation | Correct Path |
|---|---|
| Atomic plans/phases/boards in `docs/` | Route via authorized coordination memory with record type + privacy scope; else stop and report |
| Discursive background essays | Open with metadata summary table; limit background to 1–2 sentences |
| Low-level code trivia or internal jargon | High-level architecture, mental models, concise pseudocode |
| Module READMEs as task checklists/changelogs | Purpose, mental model, quick-start, exported surface, invariants |
| 4-level nested bullet lists | Flatten to max 2 levels; move sub-lists to tables or leaves |
| Extensive reference tables in main guide | Move schemas to leaves; include required detail in shared PDF |
| Consequential caveats in notes/appendices | Keep essential qualifications near the claim or action |
| Italicized emphasis | Bold lead-in words or dedicated `> [!NOTE]` callout |
| Blank line inside raw HTML block | CommonMark closes the block; put blank lines only outside HTML |
| Unverified example commands | Ground all examples in actual repo scripts, configs, and CLIs |
| Markdown examples/missing compiler as exception | Apply consumer gate; report build blockers separately |

## References

- [Document format selection](document-formats.md) — Shared default, consumer exceptions, source/delivery contract.
- [Typst workflow](typst-workflow.md) — Local build, starter, diagrams, safety, PDF verification.
- [`document-routing-and-audience.md`](document-routing-and-audience.md) — Human docs vs. coordination memory, abstraction rules, routing tree.
- [`progressive-disclosure.md`](progressive-disclosure.md) — Index → Entry → Leaf, thresholds, sharding.
- [Reader path and supporting layers](reader-path.md) — Main text vs. optional support, medium choices, validation.
- [`visual-rhythm-and-scannability.md`](visual-rhythm-and-scannability.md) — Anti-wall-of-text, tables, typography.
- [`templates.md`](templates.md) — Canonical templates for guides, architecture, indices, leaves, module READMEs.
