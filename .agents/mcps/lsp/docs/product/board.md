---
audience: LSP MCP product owner and maintainers
purpose: Track delivery and owner acceptance of LSP MCP changes
---

# LSP MCP delivery board

```mermaid
kanban
  building[In progress]
  review[Verified]
    lsp02[LSP-02 RDF file diagnostics]
  accepted[Accepted]
    lsp01[LSP-01 Agent code navigation]
```

| Change | State | Basis for the state |
| --- | --- | --- |
| [LSP-02 — RDF file diagnostics](changes/rdf-checks.md) | Verified | A fresh client discovered syntax diagnostics in LSP and both graph operations in remote-memory. Awaiting owner review. |
| [LSP-01 — Agent code navigation](changes/agent-code-navigation.md) | Accepted 2026-12-05 | Both milestones passed. The [final lookup](changes/agent-code-navigation.md#pixi-installation-and-final-acceptance) resolved a Rust declaration through Pixi's rust-glancer 0.5.1, satisfying the owner's closure condition. |
