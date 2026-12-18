# Research

> **Status:** research-phase material — **not battle-tested**.  
> Drafts, experiments, and external-paper mappings. Promote into `project-lifecycle/` or `skills-and-rules/` only after review and adoption.

Progressive disclosure:

```
docs/research/INDEX.md        ← you are here
  └─ <topic>/                 ← topic folder
      └─ <entry>.md           ← load on demand
          └─ details/*        ← deep leaves
```

## Topics

| Topic | What it covers | Read when |
|---|---|---|
| [Shopify inventory reservations](./shopify-inventory-reservations/shopify-inventory-reservations.md) | Eligible stock, bounded unit pools, InnoDB lock footprint, batching scope, connection limits and cutover with live holds | Modeling a hot allocation, revisiting an old scaling limit or moving transaction authority between stores |
| [Solo-builder operations](./solo-builder-operations/solo-builder-operations.md) | Decision routing by consequence, safeguards against misclassification, and an untested pilot | Testing whether agents can reduce founder review and repair without changing authority |
| [Phase-aware engineering judgment](./phase-aware-guidance/phase-aware-guidance.md) | Principles, templates, phased rigor and specialist advice; source evidence, counterexamples and untested hypotheses | Investigating proportionate design/review without adopting new governance |
| [Cordis and spatiotemporal composability](./cordis-spatiotemporal-composability/cordis-spatiotemporal-composability.md) | Lifecycle/dependency composition versus FBP, reversibility limits, source/version corrections and conditional questions; research-phase, not battle-tested | Investigating modular design/materialization without runtime adoption or promotion to accepted guidance |
| [Elephant–Goldfish Model](./elephant-goldfish-model/elephant-goldfish-model.md) | Source-grounded comparison, cold-review isolation, handoff comprehension and approved-contract drift experiments | Improving review evidence without duplicating existing gates or adopting the plugin |
| [DO-178B/C and agent assurance](./do-178-agent-assurance/do-178-agent-assurance.md) | Aviation assurance foundations, B→C changes, source limits, and three falsifiable agent-improvement hypotheses | Testing traceability, evidence validity and verification effectiveness without claiming certification |
| [Personal context from Claude video](./claude-personal-context/claude-personal-context.md) | Scoped preferences, experience evidence, small trials; original Gemini proposal and timestamped video findings | Improving selective memory without automatic profiling or duplicate skills |
| [Agent improvement techniques](./agent-improvement-techniques/agent-improvement-techniques.md) | Karpathy / Anthropic / STAPO / RAPO / T-STAR / SOAR-analog map → skill backlog | Deciding what research to adopt into skills |
| [→ research notes (leaf)](./agent-improvement-techniques/details/agent-improvement-research-notes.md) | Source fidelity, arXiv links, paper summaries | Validating a claim or deepening context |
| [Thoughtworks Radar Vol 34](./thoughtworks-radar-vol34/thoughtworks-radar-vol34.md) | Agent harness, skills, sensors, cautions; quality-tool gaps for Part 2 | Aligning industry radar with skills/quality docs |
| [→ blip catalog (leaf)](./thoughtworks-radar-vol34/details/blip-catalog.md) | Ring + one-line takeaway for agent/quality blips | Looking up a specific Vol 34 item |
| [→ quality gaps for Part 2 (leaf)](./thoughtworks-radar-vol34/details/quality-gaps-for-part2.md) | Mutation, a11y, sensors, CodeScene, metrics gaps | Enriching quality-tooling workshop |
| [Open Code Review](./open-code-review/open-code-review.md) | Alibaba OCR hybrid architecture (deterministic gates + LLM), AACR-Bench, 1/9 token reduction | Adapting code review precision, anti-context-bleed, and bundling |
| [→ architecture & mechanics (leaf)](./open-code-review/details/architecture-and-mechanics.md) | 6-gate filter, sliding window matcher, memory zones, rule resolution | Deep implementation mechanics of OCR |
| [Four-level thinking roadmap](./four-level-thinking-roadmap/four-level-thinking-roadmap.md) | Complete 12-module catalog from `oFbxDwJyXWk` + verified 10-skill gap audit ([PDF](./four-level-thinking-roadmap/four-level-thinking-roadmap.pdf)) | Reviewing all video techniques before planning multi-skill updates |
| [xQc agent workflows](./xqc-agent-workflows/xqc-agent-workflows.md) | Conditional small-slice, multimodal, visible-proof, parallelism and discard lessons; source limits and prototype governance adaptations | Improving creative or multi-agent work without treating stream spectacle as productivity evidence |
| [GPT-6.3 Astra workflows](./gpt-63-astra-workflows/gpt-63-astra-workflows.md) | Viral-claim audit and collaboration patterns: 3D/game pipelines, multimodal experiments, persistent-mode supervision, verification habits; evidence labels and paired-eval plan | Deciding which Astra-inspired workflow lessons to test before promoting them into skills |

## Promotion rules

- Research entries are **not** authoritative for production agent behavior.
- Battle-tested sections (`skills-and-rules/`, `project-lifecycle/`, `quality-tooling/`) may link here only as optional background, with the research caveat.
- Promotion requires: independent review lens, one accepted use, and a home under a battle-tested section INDEX.
- Formal review process: [maintaining rules and skills](../skills-and-rules/maintaining-rules-and-skills.md).

## Related (battle-tested)

- [Skills & Rules](../skills-and-rules/INDEX.md)
- [Project lifecycle](../project-lifecycle/INDEX.md)
- [Quality tooling](../quality-tooling/INDEX.md)
