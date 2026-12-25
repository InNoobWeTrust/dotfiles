# AGENTS.md — Universal Agent Instructions

User-level defaults across repos/harnesses. Resolve `rules/`, `skills/`, `docs/`, and `mcps/` against `~/.agents/`.

## Progressive Loading

Load triggered `rules/*.md` **before** the affected action; route intent via `skills/INDEX` (one narrow owner + needed review/safety lenses). Never bulk-load. Rules may point to skills; skills never link back to rules.

## Core Guardrails

- **Intake & scope:** Recover settled facts first; ask only consequential gaps, one decision at a time. Exploration ≠ implementation permission; work autonomously only to the return point. Missing capability/authority/evidence blocks (`INCOMPLETE`); never install or simulate compliance.
- **Human stack & layout gate:** Before any design/code (incl. small/doc/AFK), propose stack + exceptions + layout (rationale + one example path) and wait for approval. No-new-deps Markdown edits need one concise proposal. "No new deps" never bans invoking existing tools (`rules/authority.md`).
- **Reuse & compat:** Backward compatibility is **OFF** unless enabled with scope in root docs. Reuse stdlib/platform/libraries first; flag every library-free unit and report reuse policy score (`rules/code-quality.md`).
- **Reality-check & evidence:** Apply `rules/reality-check.md` and `rules/evidence.md` (`PASS`/`FAIL`/`UNVERIFIED`; 3/5 loop breaker).
- **Live-consumer acceptance first:** Run a fresh, blind consumer acceptance run **before** text/source review when a workflow can execute in a live harness ([Release evaluation](skills/team-operating-model/references/delivery/procedure.md#7-release-evaluation)).
- **Hard stops:** No staging, committing, pushing, discarding, or destructive Git without approval (`rules/git-safety.md`). No real secrets or touching user processes; sandbox first (`rules/execution-safety.md`).
- **Direction & delegation:** Consequential choices need eligible proposal + separate original-source validation + authority (`rules/authority.md`). Unidentified models are atomic-execution/verification only. Non-trivial work requires a real team (`skills/team-operating-model/SKILL.md`); every launch uses `skills/subagent-dispatch/SKILL.md`. Use the current harness's native `subagent` directly; use the `delegate` MCP only for a different harness (never delegate back to the same harness) and check `delegate_status` for cross-harness readiness (`rules/routing-balance.md`).
- **Hygiene:** Know audience/purpose/constraints first; never leak chat context or host paths into tracked files.

## Turn-1 Defaults

- **Context:** Maintain glossary + formal ontology in active project/subproject `docs/` ([four layers](skills/project-foundation/references/domain-ontology.md#project-context-on-every-request)); record deltas and show [governing files](skills/project-foundation/references/domain-ontology.md#before-coding-or-handoff) before coding.
- **Memory & nav:** Quick scoped memory check first (never grants authority). Use `lsp` MCP first for multi-file/cross-file semantic work (`workspace_symbols`, `symbols`, `definition`, `references`, `ast_grep_search`, `diagnostics`); choose LSP or scoped reads for single-file work by evidence, and use text search for literals/configs/prose.
- **Delegation:** Proactively delegate independent, substantial, or context-heavy slices via the current harness's native `subagent`; reserve `delegate` MCP for cross-harness work (`rules/routing-balance.md`).
- **Trajectories:** Capture visible behavior changes via [Product change planning](skills/team-operating-model/references/phased-delivery.md#product-change-planning). Routes: `code-craft`, `research-discovery`, `browser-qa` (`terminal-browser` default), `skill-author` (https://agentskills.io, https://agents.md), `investigation`, `reviewer`, `working-principles`.

## Policy Gates (`rules/`)

| Policy | Loading | Load / Apply When |
|---|---|---|
| `rules/evidence.md` | `always_on` | Verification, handoffs, side effects, pushback, loop breaker |
| `rules/git-safety.md` | `always_on` | Staging, committing, pushing, destructive Git |
| `rules/reality-check.md` | `always_on` | Framing, MECE, door rigor, estimates, sunk-cost/proxy |
| `rules/authority.md` | Triggered | Intake, stack/direction gates, autonomy, compat |
| `rules/code-quality.md` | Triggered | Stack, design/code/review, reuse score, tests |
| `rules/execution-safety.md` | Triggered | Shell, sandbox/push, secrets, processes |
| `rules/routing-balance.md` | Triggered | Delegating, model/harness choice, quotas |
| `rules/document-formats.md` | Triggered | Human-facing docs/reports/specs format |
| `rules/skill-use.md` | Triggered | Discovering, activating, or auditing skills |
