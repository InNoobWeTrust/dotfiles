# Visual Rhythm and Scannability

Information-design rules to eliminate walls of text (format-agnostic per [Document format selection](document-formats.md); use native Typst constructs for `.typ` and Markdown syntax only for required Markdown).

## The Six Visual Disciplines

### 1. 3-Sentence Paragraph Limit
No paragraph exceeds 3 sentences. Break longer exposition with a list, table, or sub-heading.

### 2. Tables Over Prose
Use native tables (`#table` in Typst; Markdown tables in Markdown) for:
- Metadata/properties (status, owner, version, inputs, outputs)
- Comparisons (options, trade-offs, pros/cons)
- Mappings/catalogs (error codes, flags, routes, files)
- Step sequences with distinct roles or tools

### 3. Bold Lead-Ins for Lists
Start every bullet with a **bold keyword or phrase** summarizing the item so readers scan the left margin.

- **Verify DB connectivity**: Confirm Postgres responds on port 5432 before starting.
- **Validate env config**: Ensure `DATABASE_URL` and `JWT_SECRET` are set.

### 4. Strategic Alert Blocks
Use format-native callouts sparingly (`> [!NOTE]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!TIP]` in Markdown). **Hard rule:** never stack alerts consecutively.

### 5. Diagram Anchors for Topologies
Lead multi-component interactions, workflows, or architectures with a diagram before prose. For Mermaid in Typst, follow [Build Mermaid figures for Typst](typst-workflow.md#build-mermaid-figures-for-typst) (a fence is not a rendered Typst visual).

### 6. Code Blocks with Explicit Language & Paths
Tag code language and include target file path in an introductory label or comment.

### 7. Raw HTML Blocks: No Blank Lines Inside (CommonMark)
Never put a blank line inside raw HTML (`<table>…</table>`). CommonMark terminates the HTML block at the blank line and renders the rest verbatim.
- Blank lines **only outside** the HTML block (before opening tag, after closing tag).
- Opening tag starts in **column 1**.

## Anti-Pattern Quick Reference

| Temptation | Scannable Replacement |
|---|---|
| Essay-style history intro | Summary table (Goal, Status, Prerequisites) |
| 4-level nested bullets | Flatten to max 2 levels; convert sub-concerns to tables/leaves |
| Italicized sentences for emphasis | Bold 2–3 lead-in words or one `> [!IMPORTANT]` block |
| Unexplained code fragments | 1-sentence goal before snippet + verification command after |
