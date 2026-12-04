---
audience: LSP MCP product owner and maintainers
purpose: Record the approved navigation change and the evidence for acceptance
---

# LSP-01 — Use LSP for agent code navigation

At `7340f68`, the shared instructions described navigation capabilities without naming the LSP MCP. On the tested machine, the JavaScript and TypeScript adapter could not start with TypeScript 7, the Markdown recipe lacked Marksman, and the Rust recipe selected rust-analyzer even though Mason had installed rust-glancer.

On 2026-12-05 the owner approved harness-neutral instructions that name the LSP operations, a fresh-agent check, and repairs for TypeScript and Markdown. The owner also asked for rust-glancer to take precedence over rust-analyzer. The [operator guide](../../../README.md#install-and-verify) recorded the provider checks before the implementation. This product record was added after implementation and verification.

## Fresh-agent check

The [shared instructions](../../../../../AGENTS.md#code-exploration-retrieval) direct agents to use LSP first for structural questions. To check adoption, a fresh worker was asked where `DriverContext` was declared, who used it, and what callers relied on. The assignment named no tool. The worker used `workspace_symbols`, `symbols`, `references`, and `definition` and found the declaration and all four callers. This verifies one independent navigation task.

## Provider checks

| Capability | Observed on 2026-12-05 through a fresh MCP process |
| --- | --- |
| JavaScript and TypeScript definitions | TypeScript 7.0.2 resolved a JavaScript function and a cross-file TypeScript call. On the MCP source, a call in `sessions.ts` resolved to `recipeLanguages` in `recipes.ts`. |
| Markdown headings and links | With Marksman and its required .NET 10 runtime in the Pixi LSP environment, the outline returned both fixture headings and a link resolved to the heading in a second file. |
| Rust provider preference and fallback | With both executables on PATH, rust-glancer resolved the call to `twice` after indexing. A second process with rust-glancer absent from PATH returned the same declaration through rust-analyzer. The preferred binary came from the existing Mason installation. |

The package regression suite passed in an offline container and Biome checked 36 files. An MCP process already running during the update retained the old TypeScript recipe. Start a fresh MCP process to load the changed recipes.

## Pixi installation and final acceptance

On 2026-12-05 the owner removed rust-analyzer from the repository's Pixi manifest and asked Pixi to supply rust-glancer. The owner authorized closing LSP-01 after one successful retest of the replacement. The earlier Rust check used Mason.

The owner approved the `trim21-pkgs` community package in a separate Pixi environment named `lsp-x86_64`. Full bootstrap selects this environment on x86-64 Linux. Default bootstrap and full bootstrap on other platforms skip it. The shared `lsp` environment continues to provide its cross-platform tools.

**Accepted 2026-12-05.** A fresh MCP process launched `lsp-x86_64/bin/rust-glancer lsp` from the installed 0.5.1 package. One `definition` request on the call to `twice` at `src/lib.rs:2:26` returned its declaration at `src/lib.rs:1:8`. The running child executable matched the Pixi package. This met the owner's condition for closing LSP-01.

A bootstrap check with recorded Pixi commands selected the environment for a full x86-64 Linux run. It skipped it for a default x86-64 Linux run and for simulated full runs on ARM64 Linux, Intel macOS and Apple Silicon macOS.

[Server preferences](../../../README.md#edits-and-advanced-calls) · [Milestones](../roadmap.md) · [Delivery board](../board.md)
