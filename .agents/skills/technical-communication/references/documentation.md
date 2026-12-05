
# Technical Documentation

Technical documentation exists to build shared mental models, communicate decisions, and enable immediate action. Unstructured walls of text, discursive essays, nested bullet points, and confusing low-level execution minutiae undermine human readability.

Use the workflow below for human-facing technical documents. Route internal tracking through the scoped memory contract in Phase 1.

Before editing, read [Editorial working principles](working-principles.md#editing). The principles are reusable for non-technical writing or governance without imposing this technical-document workflow; keep the task's owning skill and audience contract.

Apply [Document format selection](document-formats.md) before choosing a filename or template. Keep repository entry pages and concise main points in Markdown for GitHub reading; use [Typst workflow](typst-workflow.md) to assemble substantial explanations and expansions into a single book-like PDF alongside its source.

For typography or templates across document types, use [Typography and spacing](typography.md) and [Template selection](template-selection.md). Apply these methods to CVs, product documents, scientific papers and other native formats without imposing this technical-guide workflow, metadata tables, bold bullet prefixes or a book layout; preserve the document's own reader and submission requirements.

Prefer `.bib` for bibliographic source records and generated citations/reference lists. Use Typst for source-reference information only when `.bib` is unsuitable or cannot represent it adequately; do not hand-maintain a parallel catalog.

## When to Use the Documentation Workflow

- User asks to write, rewrite, format, or clean up documentation ("write a guide", "document this architecture", "clean up the docs", "make this easier to read").
- Authoring or auditing a code module's `README.md` to communicate purpose, usage, and invariants to human engineers.
- Sharding, organizing, or refactoring a documentation directory ("shard doc", "structure docs", "index docs").
- Polishing technical notes or system overviews to eliminate walls of text and unneeded jargon.

Do **not** load for:
- Compact metadata (agent descriptions, labels, configuration values): do not add documentation scaffolding, rationale, provenance or reading assignments to these fields.
- Writing code, refactoring modules, or fixing bugs
- Defining product, technical or behavior requirements: use the domain owner below; compose this skill only for human-facing presentation
- UI/UX visual mockups or design tokens
- Internal agent execution tracking, atomic feature plans, vertical slice phase specs, or inter-agent consensus boards (use the scoped coordination-memory contract in Phase 1; do not create human documentation)

---

## Domain-owned specifications

Product-intent, technical-design, and behavior/acceptance artifacts remain owned by the corresponding authoritative domain capability. This skill can structure, format and polish an approved artifact without redefining its semantics or imposing a document ladder. The handoff input is the source artifact plus its scope, constraints, evidence and unresolved questions; the output is a reader-ready presentation preserving those facts. If the authoritative source or its owner is unavailable, do not invent or silently settle domain meaning—mark the affected content unresolved and ask the owner.

Preserve decision-relevant constraints, testable contracts, uncertainties and necessary technical detail for the intended reader. Do not abstract them away merely to fit a guide template; executable specs retain their native consumer format per [Document format selection](document-formats.md).

## Workflow Phases

### Phase 1 — Audience Routing & Information Layering
1. **Audience & Destination Gate**:
   - Before authoring or updating, establish the audience/users, relevant expertise, purpose, medium/access constraints and governing exclusions. This precheck adds no new metadata schema; retain the document reader contract below. Stop on unresolved high-impact context or conflicting requirements.
   - **Human-Facing**: General architecture, guides, API references → `docs/`. Module role, public surface, usage → `<module>/README.md`.
    - **Agent-Facing / Internal**: Atomic implementation plans (`plan.md`), sequential vertical slice phase files (`phases/01-*.md`), inter-agent consensus boards, or execution checkpoints → **STOP** and use an authorized scoped coordination-memory capability. Give it the record type and explicit privacy scope; require a resolved Markdown/YAML destination. If the scope, destination, or write permission is unavailable, report the blocker; never guess a path or put the record in `docs/`.
   - Reference: [`references/document-routing-and-audience.md`](document-routing-and-audience.md).
    - **Reader contract**: Record `audience` (who uses it), `purpose` (what it enables), and `scope` (coverage/exclusions). In Typst, use a short visible summary plus supported document metadata, not YAML frontmatter. In Markdown, use concise YAML frontmatter where supported; preserve existing metadata and verify permitted fields for tool-consumed files such as `SKILL.md`. Do not bulk-retrofit unrelated files.
2. **Determine the Document Layer**:
    - **Index**: Repository router/catalog in `README.md`/`INDEX.md`; keep under 40 rows. A book's internal outline belongs in Typst.
    - **Entry**: Markdown topic overview (`<topic>.md` or `README.md`): main points, key caveats and a descriptive link to the full PDF when present (< 8 KB of source). A short topic can end here.
    - **Leaf**: Substantial human-facing details, expansions and appendices in `details/<leaf>.typ`, included by a topic-named `<topic>.typ` (never a generic stub like `main.typ`) and rendered together as `<topic>.pdf`. Preserve genuinely required native formats for agent/parser references and documentation sites.
3. **Establish the Reading Path**: Before visual formatting, follow [Reader path and supporting layers](reader-path.md): classify material as essential, optional, or unnecessary for the declared audience/task. Keep prerequisites and consequential caveats near their use; give optional support named, navigable destinations and remove material that serves no reader need.
4. **Apply Size Limits & Progressive Splitting**: If an existing document exceeds **12 KB**, shard it into leaves (Pattern A) or ordered sequential files (Pattern B). For directory indexing ("index docs") or document sharding ("shard doc"), follow [`references/progressive-disclosure.md`](progressive-disclosure.md).

### Phase 2 — Abstraction Calibration & Visual Scaffolding
Before drafting sentences, calibrate abstraction and build the visual skeleton:
1. **Calibrate Abstraction Level**: Ensure content targets human comprehension (what it is, why it matters, how to use it). Replace low-level implementation details with high-level architecture and concise pseudocode at appropriate abstraction levels. Eliminate jargon.
2. **Top Metadata Block**: Anchor the document with a concise summary table (Objective/Goal, Prerequisites, Boundaries).
3. **Diagram Anchor**: If explaining multi-component interaction or state flow, draft a diagram first and use it to replace redundant prose. For Mermaid figures in Typst, prefer editable `.mmd` sources and follow [Build Mermaid figures for Typst](typst-workflow.md#build-mermaid-figures-for-typst).
4. **Table Allocation**: Convert parameter lists, configuration matrices, status listings, and trade-off comparisons into native tables (`#table` in Typst; Markdown tables only for Markdown output).
5. **Typography**: For paginated output, follow [Typography and spacing](typography.md) before tuning density: select the font and measure, distinguish spacing controls, and inspect rendered pages after changes.
6. Reference: [`references/visual-rhythm-and-scannability.md`](visual-rhythm-and-scannability.md).

### Phase 3 — Drafting with Canonical Templates
1. Select the [canonical documentation outline](templates.md) for a guide, system overview, index, topic entry, deep leaf or module README.
2. Apply the [paragraph limit and bold list lead-ins](visual-rhythm-and-scannability.md#the-six-visual-disciplines) during drafting.

3. **Alert Hygiene**: Use native callouts only for critical details; never stack them. GitHub alerts such as `> [!WARNING]` are Markdown-specific, not Typst syntax.

### Phase 4 — Scannability, Abstraction, & Link Audit
1. **The 5-Second Scan Test**: Can a reader glance at the page and immediately identify the goal, components, and primary command/table?
   - **Reader-path check**: Can the intended reader understand and act correctly while skipping optional notes? Can they locate a named supporting detail and return without hunting? Check the delivered medium; report source-only checks separately from reader testing.
2. **Abstraction & Jargon Audit**: Confirm no low-level agent execution noise, raw task checklists, or unexplained jargon leaked into the document.
   - Compare the prose against the declared audience, purpose, and scope: flag both unnecessary context and missing explanation. Check the declaration itself against the requested document; metadata is not proof that the content belongs.
3. **Link Verification**: Verify source references and distributed links. A detached PDF must not depend on the author's checkout; use internal labels/references, accessible URLs, or an explicitly tested distribution bundle.
4. **No Orphan Leaves**: Link the PDF from its Markdown entry; include every intended Typst chapter in the book and its contents. Link required standalone leaves from their parent; readers need not browse source chapters to read the PDF.
5. **Typst Delivery Check**: Compile and inspect the final PDF per [Typst workflow](typst-workflow.md); report blockers and invalidate the check after later source/asset edits.

---

## Stop Conditions

- **Agent Execution Artifacts in `docs/`**: If the document is an atomic feature plan, phase breakdown, consensus board, or execution checkpoint, halt human-doc authoring and use an authorized scoped coordination-memory capability. If its explicit scope, destination, or write permission cannot be resolved, stop and report; do not redirect the record into `docs/`.
- **Uncalibrated Abstraction Level**: If the document bombards human readers with low-level execution minutiae, commit logs, or heavy internal jargon instead of high-level architecture and clear usage, halt and recalibrate.
- **Hidden Essentials**: If understanding a claim or acting correctly requires an optional note, appendix, or disclosure, restore the essential information to the main path before proceeding.
- **Unclear Audience or Goal**: If the target reader (beginner vs maintainer) or primary objective is ambiguous, stop and clarify.
- **Monolithic File Creep**: If an entry exceeds 16 KB and has not been sharded into `details/`, halt writing and extract leaves first.
- **Invented / Unverified Commands**: Never document commands, flags, or configuration keys without verifying they exist in the repository.
- **Unbuilt or Stale PDF**: If compilation or delivery checks fail, report the blocker and incomplete artifact; do not silently install, upload, substitute Markdown, or ship an older PDF as current.

---

## Deliverables Checklist

- Confirm the Phase 1 destination, reader contract and layer against the request.
- Check the summary table, diagrams for multi-component flows, tables and list/paragraph formatting required in Phases 2–3.
- Verify the reading path without optional notes, links, audience fit and technical detail. Compile and inspect any required PDF from the final revision and identify blocked outputs.

## Anti-Patterns

| Temptation | Why Wrong | Correct Path |
|---|---|---|
| Dump atomic task plans, phase files, or consensus boards into `docs/` | Pollutes human documentation with transient or task-level agent execution trivia | Supply the record type and explicit privacy scope to an authorized coordination-memory capability; require its resolved Markdown/YAML destination and write access, otherwise stop and report |
| Write discursive essays with background history | Readers need actionable information immediately | Open with a metadata summary table; move background to a 1–2 sentence note |
| Bombard human readers with low-level code trivia or heavy jargon | Obscures purpose and usage; creates cognitive fatigue | Stick to high-level architecture, mental models, and concise pseudocode |
| Write module READMEs as internal task checklists or change logs | Fails to teach engineers how or why to consume the module | Document purpose, mental model, quick-start usage, exported surface, and invariants |
| Stack bullet points 4 levels deep | Creates visual chaos; destroys scannability | Flatten to max 2 levels; convert deep sub-lists into tables or leaf files |
| Dump extensive reference tables in the main guide | Bloats the guide; obscures the critical path | Move schemas to leaves in the selected format; include required detail in the shared PDF |
| Hide consequential caveats in notes or appendices | Makes the main path misleading or unsafe | Keep essential qualifications near the claim or action; defer only optional depth |
| Add footnotes, headings, or tables to every dense passage | Changes appearance without fixing information flow | Establish the reader's main path first; choose support channels by audience and medium |
| Rely on italicized text for emphasis | Poor visual contrast on screens | Use bold lead-in words or a dedicated `> [!NOTE]` callout |
| Put a blank line inside a raw HTML block (tables, callouts) | CommonMark ends the HTML block at the blank line; renders as literal text | Blank lines only BETWEEN the HTML block and surrounding Markdown |
| Skip verification of commands in examples | Breaks user trust when copy-pasted | Ground all examples in actual codebase scripts, configs, and CLI tools |
| Treat Markdown examples or compiler absence as a format exception | Reinstates converter hunting or hides failed delivery | Apply the consumer gate; report build blockers separately |

---

## References

- [Document format selection](document-formats.md) — Shared default, consumer exceptions, and source/delivery contract.
- [Typst workflow](typst-workflow.md) — Local build, starter, diagrams, safety, and PDF verification.
- [`references/document-routing-and-audience.md`](document-routing-and-audience.md) — Boundary between human docs (`docs/`, module READMEs) and explicitly scoped coordination memory, abstraction rules, and routing tree.
- [`references/progressive-disclosure.md`](progressive-disclosure.md) — The Index → Entry → Leaf architecture, sizing thresholds, and sharding workflow.
- [Reader path and supporting layers](reader-path.md) — Main text versus optional support, contents, notes, appendices, medium choices, and validation.
- [`references/visual-rhythm-and-scannability.md`](visual-rhythm-and-scannability.md) — Anti-wall-of-text guidelines, table transformations, and typography.
- [`references/templates.md`](templates.md) — Canonical templates for guides, architecture docs, indices, deep leaves, and code module READMEs.
