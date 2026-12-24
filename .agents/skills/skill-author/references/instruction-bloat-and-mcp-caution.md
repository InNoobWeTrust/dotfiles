# Instruction Bloat, Context Budgets & MCP-Not-Default

> Read before expanding `AGENTS.md`, adding always-on rules, selecting MCP, or finishing any edit that adds text to skills or rules.

## Why this matters

Every always-on or hot-path token competes with task context, files, and tool output. Gradual append-only edits cause **context rot**: agents ignore rules, hallucinate shortcuts, or spend turns re-reading governance. Line counts alone miss bloat because dense paragraphs bypass them—always measure **bytes and estimated tokens (`chars / 4`)**.

## Context-budget ceilings

| Layer | Target / Warn | Hard Stop |
|---|---|---|
| Always-on entry (`AGENTS.md`) | ≤ 4.8 KB (~1,200 tok) | > 6 KB (~1,500 tok) |
| Always-on total (entry + always-on policies + injected metadata) | ≤ 3,500 tok | > 4,500 tok |
| Frontmatter `description` | policies ≤ 120 chars · skills ≤ 160 chars | > 200 chars |
| Triggered policy file | ≤ 3.6 KB (~900 tok) | > 4.8 KB (~1,200 tok) |
| Routing / composition maps (`INDEX` / `WIRING`) | ≤ 6 KB (~1.5k) / ≤ 8 KB (~2k tok) | > 8 KB / > 10 KB |
| `SKILL.md` entry router | 2–5 KB (~500–1,250 tok) | > 6 KB (~1,500 tok) |
| Hot-path first-hop `references/*.md` | ≤ 8 KB (~2,000 tok) | Split cold detail into sibling ref |

## Anti-bloat placement checks

| Question | If yes, move it |
|---|---|
| Reusable method for one skill only? | Move to that skill's `references/`; deployment notes stay in integration docs. |
| Worked example > 5 lines? | Move to `references/` and leave a one-line pointer. |
| Duplicates a policy or skill stop condition? | Keep one canonical owner; use a concise pointer (never copy paragraphs across layers). |
| Harness-specific detail (server names, ports, accounts)? | Keep in harness config or scoped integration docs, not portable skills. |
| Needed on every single turn? | Keep always-on. Otherwise, make it triggered/JIT. |

## Post-Edit Context-Budget Gate

Mandatory after **every** edit that adds guidance to skills or rules:

1. **Single-owner placement:** Place each new rule/method in exactly one canonical owner (universal gate → policy rule; routing/essential stops → `SKILL.md`; method/examples → `references/`; 1–2 line handoff → `WIRING`). Never copy full paragraphs into multiple files.
2. **Measure bytes, tokens, and scenario total:** Compute before/after bytes and `~chars/4` tokens for every touched file **and** the total instruction budget of the matching scenario(s) (always-on + triggered policies + maps + activated `SKILL.md` + first-hop refs).
3. **Net-budget discipline (same edit):** If an addition pushes any file over its ceiling or inflates a matching scenario unnecessarily, extract cold modes/examples into `references/` or compress redundant prose **in the same edit**—never "append now, refactor later." Never weaken safety gates, stops, or portability to hit a budget.
4. **Handoff receipt:** Report the before/after file and scenario token deltas in your handoff. Omitting this measurement leaves the authoring check `UNVERIFIED`.

## MCP-not-default gate

Prefer simpler surfaces before adding MCP:
- **CLI script / Makefile target:** deterministic local command.
- **Skill reference:** methods, examples, stop conditions.
- **Existing harness tool:** read/edit/search already provided.
- **MCP only when** cross-harness reuse, protocol governance, or missing capability (e.g., LSP symbol graph) is verified.

Warning signs: wraps an existing native tool; hard-codes server/port/transport in a generic skill; requires per-project install; duplicates plain-file fallbacks.

Safe MCP patterns: isolate adapter details in scoped integration docs; disable duplicate fallback tools; keep setup separately authorized; gate default adoption on measured evidence (turns, correctness).

**Summary:** Prefer skills and scripts; add MCP only for verified protocol-level reuse or governance.

## Related

- [ACI checklist](aci-checklist.md) · [Authoring workflow](../SKILL.md)
- Upstream radar context: [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar)
