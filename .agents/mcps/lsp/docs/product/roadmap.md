---
audience: LSP MCP product owner and maintainers
purpose: Define the observable outcomes for agent code navigation
---

# LSP MCP navigation roadmap

```mermaid
timeline
    M1 : Agents use LSP for ordinary code navigation
    M2 : TypeScript, Markdown and Rust navigation work through the MCP
```

| Milestone | Exit condition | Evidence |
| --- | --- | --- |
| M1 — Agent use | Given a code question without a tool hint, a fresh agent locates the declaration and callers using the LSP MCP. | [Fresh-agent check](changes/agent-code-navigation.md#fresh-agent-check) |
| M2 — Working providers | A fresh MCP follows JavaScript and TypeScript definitions, returns Markdown headings, and resolves a Rust call through Pixi's rust-glancer. A separately installed rust-analyzer can serve as the fallback. | [Provider checks](changes/agent-code-navigation.md#provider-checks) · [Pixi retest](changes/agent-code-navigation.md#pixi-installation-and-final-acceptance) |

Both milestones were accepted on 2026-12-05 after the Pixi retest. See the [delivery board](board.md).
