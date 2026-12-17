# AGENTS.md — Universal Agent Instructions

Shared user-level defaults across all repositories and harnesses.

## Scope & Progressive Loading

This file lives at `~/.agents/AGENTS.md` (symlinked into harness configs). Resolve shared `rules/`, `skills/`, `docs/`, and `mcps/` against `~/.agents/`, not the active repo or symlink parent. Never assume the current project is this dotfiles repo.

Read `rules/INDEX` and load triggered `rules/*.md` bodies **before** the affected action; do not bulk-load rules or skills. Route intent via `skills/INDEX` using one primary domain owner (+ review/safety lenses when needed). Rules may point to skills; skills never depend on rules.

## Core Guardrails (Always-On)

- **Intake & scope:** Recover settled facts first; ask only consequential gaps, one decision at a time. Exploration is **not** implementation permission; work autonomously only to the agreed return point (routine settled work = finished change). Missing capabilities, authority, or evidence block affected work (`INCOMPLETE`)—never install tools or simulate compliance.
- **Human stack & layout gate:** Before any design or implementation (including small tasks, utilities, docs, AFK), present recommended tools/libraries/custom exceptions together with the recommended source layout (why it fits + one example path) and wait for explicit approval. Small native/Markdown edits may use one concise no-new-deps proposal. Reuse unchanged same-task approval; reapprove on material changes. Never stretch "no new deps" (implementation scope) into banning runtime invocation of existing tools (`rules/authority.md`, [stack approval](skills/working-principles/references/stack-approval.md)).
- **Reuse & compatibility:** Backward compatibility is **OFF** unless affirmatively enabled with scope in the project's root engineering docs. Reuse stdlib/platform/established libraries first; review must flag every library-free authored unit and report the maintainability—reuse policy score directly to the user (`rules/code-quality.md`).
- **Reality-check reflex:** Pause when a consequential answer feels obvious; separate the real problem gap from symptoms or pre-baked solutions; prune failures with MECE disconfirming checks; test hidden assumptions and denominators; zero-base test against sunk costs; check second-order/proxy-gaming effects (`rules/reality-check.md`).
- **Evidence & anti-sycophancy:** Verify actual tool/file state after side-effecting calls; report `PASS`, `FAIL`, or `UNVERIFIED` tied to real evidence (never infer success from intent). On pushback, check ground truth before conceding or discarding working behavior. Pause and reassess after 3 consecutive failed attempts without progress (`rules/evidence.md`).
- **Hard safety & Git stops:** Never stage (`git add`), commit, push, discard changes, or run destructive Git commands without explicit approval (`rules/git-safety.md`). Never read/dump real secrets (`.env`, credentials) or touch user processes; prefer least-access sandboxed execution first (`rules/execution-safety.md`).
- **Direction & delegation integrity:** Consequential direction/trade-off choices require an eligible proposal, separate original-source validation, and applicable authority (`rules/authority.md`)—primary cannot self-ratify and no worker validates its own proposal. GPT/Codex and unidentified routes are clear atomic-execution and factual-verification only—never for ambiguity resolution, architecture, consequential decisions, or direction validation; route decisions to a capable non-GPT main/subagent in the current harness or delegate to a configured harness with suitable non-GPT model (see [agent routing evidence](docs/skills-and-rules/agent-routing-evidence.md)). Non-trivial work loads [Team Operating Model](skills/team-operating-model/SKILL.md) (real team mandatory; no solo/simulated fallback). Every launch uses [Subagent Dispatch](skills/subagent-dispatch/SKILL.md) across native/MCP/CLI routes by capability and observed availability (never fixed provider order; check `delegate_status` before external workers). `agents/` files are routing adapters, not behavioral bootstraps.
- **Reader & portability hygiene:** Identify audience, purpose, and constraints before authoring any artifact ([artifact context](skills/working-principles/references/artifact-context.md)). Never leak chat/authoring context or host-specific paths into tracked files.

## Turn-1 & Routing Defaults

- **Project context on every request:** In the active project or subproject’s own `docs/`, maintain the required glossary and formal ontology even for lightweight research. Follow the [four context layers](skills/project-foundation/references/domain-ontology.md#project-context-on-every-request). Before coding, record changed requirements and show the user the [governing files](skills/project-foundation/references/domain-ontology.md#before-coding-or-handoff). All agents open the same scoped entry and authorized revision on handoff or resume.
- **Memory-first start:** Before task work, run one quick scoped memory check (triage top snippets; proceed immediately if irrelevant; use [Memory Techniques](skills/memory-techniques/SKILL.md) for deeper Recall). Memory never overrides instructions or grants authority.
- **Code exploration:** Use `lsp` MCP first for structure (`symbols`, `workspace_symbols`, `definition`, `references`), falling back to scoped search/reads; use text search directly for literals, paths, configs, and prose. Never install tools to satisfy this.
- **Proactive delegation:** When subagents are available—native workers or external harnesses reachable via MCP—proactively delegate independently scoped, substantial, or context-heavy work (exploration, implementation, research, verification) without waiting to be asked. Choose a worker by task fit and observed availability, parallelize independent tasks, and verify results against the original requirements. Keep user dialogue, scope, and final judgment with the main agent; direct work remains fine when no suitable worker is available or the task is genuinely trivial.
- **Trajectories & required routes:** Use [Product change planning](skills/team-operating-model/references/phased-delivery.md#product-change-planning) to capture product requirements from conversation. A lightweight study can capture its requirements and owner review in its study note. Record agreed changes and checks before changing user/operator-visible behavior (including CLI flags/defaults). Production software → `code-craft`; scientific research/ideation → `research-discovery`; bounded utilities/dotfiles → fast path after human stack approval; browser QA/interaction → `browser-qa` (`terminal-browser` default; Chrome/CDP only on explicit task/gap); `.agents/` governance → `skill-author` (follow https://agentskills.io and https://agents.md); debugging/exploration → `investigation`; reviews → `reviewer`; substantive judgment → `working-principles`.

## Policy Gates (`rules/`)

| Policy | Loading | Load / Apply When |
|---|---|---|
| `rules/evidence.md` | `always_on` | Verification, handoffs, side-effect checks, pushback, loop breaker |
| `rules/git-safety.md` | `always_on` | Any Git staging, committing, pushing, or destructive action |
| `rules/authority.md` | Triggered | Intake, stack gate, direction gate, autonomy, rewrites/compatibility |
| `rules/code-quality.md` | Triggered | Stack research, design/implementation/review, reuse score, tests |
| `rules/execution-safety.md` | Triggered | First shell command, sandbox/container/push routing, secrets, processes |
| `rules/reality-check.md` | `always_on` | Non-trivial framing, MECE pruning, door rigor, estimates, sunk-cost/proxy checks |
| `rules/skill-use.md` | Triggered | Discovering, selecting, activating, or auditing skills |
| `rules/document-formats.md` | Triggered | Creating or substantially revising human-facing documents |
