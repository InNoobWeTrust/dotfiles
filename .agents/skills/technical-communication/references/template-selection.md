---
metadata:
  catalog-snapshot: "2026-10-24"
  validation-history: "8 catalog entries source-inspected; no external package downloaded/compiled; no publisher/ATS/recipient acceptance tested."
---

# Select a Document Template

Return one suitable candidate with version, requirements, limitations, and check status. Query the searchable [document template catalog](../assets/document-templates.csv) (do not duplicate its table here).

## Select by Fit, Not Appearance

1. **Check destination:** Document type, audience, native consumer format, language, page size/limits, required venue/company template. Keep suitable existing templates; follow [Document format selection](document-formats.md).
2. **Separate structure from styling:** Outlines (e.g., PRD) organize questions; themes control typography/pagination. Content comes from its authoritative owner—never invent missing requirements/claims with a template.
3. **Retrieve a few candidates:** Query `document_types` and `resource_type` with a CSV-aware tool (plain-text search is discovery fallback only). Do not load the whole CSV into every task or install tools.
4. **Inspect exact candidate:** Check source page for release, license, compiler compatibility, fonts, dependencies, and config. Pin selected package version; snapshots are not "latest forever."
5. **Try before adopting:** When acquisition is authorized and deps available, compile the smallest official example, then test real content per [Typography and spacing](typography.md). Else return metadata-only and name the missing check.

**Notes:**
- **PRDs:** Atlassian's public PRD walkthrough is content structure only (not a redistributable Typst theme). For PDF delivery, neutral report layouts like `basic-report` compact mode are candidates while preserving approved sections/native source.
- **Scientific papers:** Follow actual venue instructions first. `charged-ieee` is IEEE-style only, not proof of IEEE/conference acceptance.

## Adoption and Failure Contract

- **Dependencies:** Template names do not prove local availability. Follow bounded acquisition in [Typst workflow](typst-workflow.md); missing access is a blocker, never install/upload authorization.
- **Font changes:** Keep defaults initially; recheck measure, leading, tables, and pagination after substitution (`basic-report` tunes spacing to Vollkorn).
- **License:** Verify license for exact package, examples, and fonts. Catalog holds pointers, not vendored templates.
- **Accessibility/extraction:** Check heading semantics, PDF reading order, and text extraction; ATS-friendly claims and compiler tagging ≠ independent certification.
- **No fitting tricks:** Never delete substance, shrink body type, or use negative spacing/tracking to force page counts.

## Verification Limits

`source-inspected;not-compiled` means not compiled, not production-ready, and not recipient-tested. For non-Typst structures, compilation is N/A and native usability remains unchecked.
