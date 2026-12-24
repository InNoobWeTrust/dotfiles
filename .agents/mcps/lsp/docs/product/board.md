---
audience: LSP MCP product owner and maintainers
purpose: Track delivery and owner acceptance of LSP MCP changes
---

# LSP MCP delivery board

```mermaid
kanban
  accepted[Accepted]
    lsp08[LSP-08 Compact affordances]
    lsp07[LSP-07 Compact navigation]
    lsp06[LSP-06 Acceptance fixes]
    lsp05[LSP-05 Enriched navigation]
    lsp04[LSP-04 Usability fixes]
    lsp03[LSP-03 Augmented search]
    lsp02[LSP-02 RDF file diagnostics]
    lsp01[LSP-01 Agent code navigation]
```

| Change | State | Basis for the state |
| --- | --- | --- |
| [LSP-08 — Compact navigation affordances](changes/lsp-compact-affordances.md) | Accepted 2026-12-25 | Scope consolidation removed the unique-suffix path-hint capability, serialized inline-envelope gate and single-file advertising budgets. Anchor-to-body spans, deduplicated definition bodies, compact multi-file routing and the remaining regression coverage stay intact and pass the required checks. Owner closed all LSP MCP tasks on 2026-12-25. |
| [LSP-07 — Compact navigation](changes/lsp-compact-navigation.md) | Accepted 2026-12-25 | Compact outlines and relative ast-grep metadata remain implemented and passing. On 2026-12-25 the owner closed the localized single-file gate as explicitly not a win gate (correctness/no-spill PASS; turn/payload FAIL as a measured plain-text baseline advantage), removed LSP-07 §D, and adopted multi-file / cross-file semantic navigation as the win criterion. Owner closed all LSP MCP tasks on 2026-12-25. |
| [LSP-06 — Acceptance-test fixes](changes/lsp-acceptance-fixes.md) | Accepted 2026-12-25 | The contract is recorded and all 12 acceptance-fix sections are implemented in the working tree, with README/tool descriptions and regression coverage updated. `bun run test`, `bun run check`, `git diff --check` and `bun --no-env-file tests/measure.ts` pass; independent review PASS and whole-baseline conformance CONFORMANT. Owner closed all LSP MCP tasks on 2026-12-25. |
| [LSP-05 — Enriched navigation, symbol bodies and paired measurement](changes/lsp-05-enriched-navigation.md) | Accepted 2026-12-25 | The owner approved the four "worth scoping" and "worth adding" items from the SpannerCG/SWELSP comparative research report on 2026-12-24. Implementation, README/tool-description updates, the unchanged 12-tool surface and all six test suites pass (`bun run test`, `bun run check`, `git diff --check`); independent review PASS (10/10 correction items closed) and whole-baseline conformance CONFORMANT. A separate read-only acceptance tester on algotrap returned **ACCEPT WITH CAVEATS**: no grep/rg fallback, 1-based `cat -n` line anchors consistent, and grouped references plus `include_body` genuinely reduced follow-up reads; caveats are cached LSP diagnostics lacking visible `receivedAt`/freshness, cold-start failures on raw `request` and file-less `workspace_symbols`, `workspace_symbols` fuzzy noise and `include_external` registry dominance, language-dependent `resolve_symbols` caller anchors, and mixed coordinate bases plus duplicated match payload in `ast_grep_search`. Owner closed all LSP MCP tasks on 2026-12-25. |
| [LSP-04 — Usability fixes](changes/lsp-usability-fixes.md) | Accepted 2026-12-25 | The owner approved fixing all audit frictions on 2026-12-22. Implementation, README coverage and contract-focused fixtures are in the working tree, with `bun run test`, `bun run check` and `git diff --check` passing. Owner closed all LSP MCP tasks on 2026-12-25. |
| [LSP-03 — Augmented search](changes/augmented-search.md) | Accepted 2026-12-25 | The change note and design contract are recorded; implementation and its test evidence are in the working tree; independent review and conformance evidence passed. Owner closed all LSP MCP tasks on 2026-12-25. |
| [LSP-02 — RDF file diagnostics](changes/rdf-checks.md) | Accepted 2026-12-25 | A fresh client discovered syntax diagnostics in LSP and both graph operations in remote-memory. Owner closed all LSP MCP tasks on 2026-12-25. |
| [LSP-01 — Agent code navigation](changes/agent-code-navigation.md) | Accepted 2026-12-05 | Both milestones passed. The [final lookup](changes/agent-code-navigation.md#pixi-installation-and-final-acceptance) resolved a Rust declaration through Pixi's rust-glancer 0.5.1, satisfying the owner's closure condition. |
