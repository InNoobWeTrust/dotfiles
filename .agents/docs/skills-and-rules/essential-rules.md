# Essential Policies for Every Project

Eighteen narrow rule files were consolidated into **seven short policies**, later joined by an eighth reality-grounded policy (`reality-check.md`). To keep default context lean, `evidence.md`, `git-safety.md`, and `reality-check.md` stay `always_on`; the other five load progressively via `model_decision` and `rules/INDEX` before affected actions. Detailed *methods* live in skills and load only when a workflow needs them. The `details/rule-*.md` leaves in this section are archived rationale — they explain why each policy cluster exists, and are no longer install targets.

## The eight policies

| Policy | Loading | Covers | Load when |
|---|---|---|---|
| `rules/evidence.md` | `always_on` | Self-grounded verification, tool-call checks, anti-sycophancy, loop breaker | Always loaded; apply before completion claims, side-effect calls, or pushback |
| `rules/git-safety.md` | `always_on` | Staging, committing, pushing, destructive git actions, path portability | Always loaded; apply to any Git operation |
| `rules/authority.md` | `model_decision` | Decision ownership, direction gate, stack gate, autonomy, root compatibility | Before intake/design/implementation or when ownership/compatibility is in play |
| `rules/skill-use.md` | `model_decision` | Index-first skill discovery, inspection vs. activation, binding workflows | When routing, activating, authoring, or auditing a skill |
| `rules/execution-safety.md` | `model_decision` | Pre-execution gate, sandbox/push routing, secrets, long-running processes | Before the first shell command, and for any process/resource question |
| `rules/code-quality.md` | `model_decision` | Reuse-first baseline, library-free score, structure/cleanup, tests | Before stack research, design/implementation, review, or test planning |
| `rules/document-formats.md` | `model_decision` | Typst/PDF default for human-facing documents, Markdown exceptions | Creating, revising, or sharing a document |
| `rules/reality-check.md` | `always_on` | Reality-grounded `When -> Do` efficiency & reasoning tripwires (MECE pruning, door rigor, sunk-cost/proxy checks) | Always loaded; apply to non-trivial framing, diagnosis, option selection, estimates/forecasts, or struggling paths |

Keep an `INDEX`-first map (`rules/INDEX`) so the five `model_decision` policies load only when triggered and the always-on layer stays cheap.

## Methods that moved into skills

| Method | Where it lives now | Load when |
|---|---|---|
| Testing strategy, TDD loop, context isolation | `skills/code-craft/references/testing.md` | Writing or reviewing tests |
| Implementation contracts, errors, types and verification | `skills/code-craft/references/implementation-essentials.md` | Concrete implementation question |
| Working-code maintainability assessment | [Reviewer maintainability route](../../skills/reviewer/references/maintainability.md) | Independent assessment after lock or a scoped legacy review |
| Discovery and lightweight planning | `skills/working-principles/references/planning.md` | Consequential unknowns or planning needs |
| Product intent and outcomes | `skills/research-discovery/references/ideation.md` | Product exploration or a brief for settled direction |
| Technical constraints and trade-offs | `skills/architecture-design/SKILL.md` | Architecture decisions or optional technical specification |
| Acceptance behavior and evidence | `skills/code-craft/references/testing.md` | Behavior examples, including spec-only work, or verification |
| Phased delivery | `skills/team-operating-model/references/phased-delivery.md` | Multi-phase delivery; usable directly for solo work |
| Vertical slicing | `skills/team-operating-model/references/slicing.md` | Feature decomposition; usable directly for solo work |
| Document formats and templates | `skills/technical-communication/references/document-formats.md` | Authoring or auditing documents |
| Reality-grounded thinking | `skills/working-principles/references/reality-grounded-thinking.md` | Non-trivial problem framing, hidden assumptions, sunk-cost checks, second-order effects, base rates, or scenario robustness |

Skills never link back to rule files; the dependency is one-way so a skill stays portable outside a governed harness.

## Archived detail leaves (rationale, not install targets)

- [Code Quality Baseline](./details/rule-code-quality-baseline.md) — now `rules/code-quality.md`
- [Test-Driven Development Enforcement](./details/rule-test-driven-development-enforcement.md) — policy in `rules/code-quality.md`, method in `skills/code-craft/references/testing.md`
- [Grooming (Reverse Interview)](./details/rule-grooming-reverse-interview.md) — current discovery principles in `skills/working-principles/references/planning.md`
- [Ubiquitous Language (Domain Glossary)](./details/rule-ubiquitous-language-domain-glossary.md) — now `rules/code-quality.md`
- [Vertical Slicing](./details/rule-vertical-slicing.md) — method in `skills/team-operating-model/references/slicing.md`
- [Skill Compliance](./details/rule-skill-compliance.md) — now `rules/skill-use.md`
- [Self-Grounded Verification](./details/rule-self-grounded-verification.md) — now `rules/evidence.md`
- [Autonomy Safety (Consequence-First Agency)](./details/rule-autonomy-safety-consequence-first-agency.md) — now `rules/authority.md`
- [Anti-Gaslight & Sycophancy Circuit Breaker](./details/rule-anti-gaslight.md) — now `rules/evidence.md`
