# Canonical Documentation Templates

Standard scannable templates designed to prevent AI-generated discursive prose and walls of text.

**Choose format first:** [Document format selection](document-formats.md) governs saved output. Repository entries and concise main points use Markdown; for comprehensive detail, use the [assembled-book layout](typst-workflow.md#repository-entry-and-assembled-book) and translate the chosen outline into Typst headings/tables/callouts. Do not expand the entry into a full Markdown mirror of the book.

**Other document families:** Use [Template selection](template-selection.md) and its searchable catalog for technical reports, product documents, scientific papers, CVs, books, slides and letters. These external candidates complement the structures below; a content outline is not a typography theme or permission to redefine domain requirements.

| Document structure | Default source | Key sections |
|---|---|---|
| [Technical guide / how-to](../assets/templates/technical-guide.md) | `docs/guides/<topic>/README.md` + `<topic>.typ`/`<topic>.pdf` when substantial | Entry: purpose, quick start, caveats, PDF link; book: procedure, verification, failures, references |
| [System overview](../assets/templates/system-overview.md) | `docs/architecture/<system>/README.md` + `<system>.typ`/`<system>.pdf` when substantial | Entry: boundary and mental model; book: topology, components, trade-offs, invariants |
| [Section index](../assets/templates/section-index.md) | `docs/<section>/INDEX.md` | Topic catalog and reader journeys |
| [Deep detail](../assets/templates/deep-detail.md) | `docs/<section>/<topic>/details/<leaf>.typ` | Scope, context, mechanism, full schema; included in `<topic>.pdf`, not a separate reading assignment |
| [Code module README](../assets/templates/module-readme.md) | `<module>/README.md` | Required repository-rendered entry point: purpose, flow, usage, public surface, invariants |
