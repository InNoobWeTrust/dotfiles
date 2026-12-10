# Essential Policies for Every Project

Eighteen narrow rule files were consolidated into seven policies. The reality-check policy was added later. The [rules index](../../rules/INDEX) lists the current files and their loading conditions. The `details/rule-*.md` pages preserve the rationale for the earlier arrangement.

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
