# AI-Augmented Development Documentation

> **Who this is for:** Engineering leads, new team members (human or AI), and management — anyone setting up or working within an AI-augmented development workflow.

This directory is organized with **progressive disclosure**:

```
docs/README.md          ← you are here (always-loaded map)
  └─ <section>/INDEX.md ← section router
      └─ <entry>.md     ← topic entry (load on demand)
          └─ <topic>.pdf   ← comprehensive book, when needed
              └─ <topic>.typ + details/*.typ ← editable book source (descriptive topic name, not `main`)
```

Wiki docs outside `slides/` are **English-first** (agent-searchable). Slides keep EN/VI pairs for delivery.

For work on this shared agent-instructions project, start with its [domain glossary and context sources](GLOSSARY.md). In a consuming project, use that project or subproject’s own `docs/`.

## Reading and authoring formats

Keep indexes, topic entries and concise main points in **Markdown** for GitHub web reading. For comprehensive human-facing detail, keep **Typst chapters assembled into one PDF**, alongside their editable source; the Markdown entry links to the PDF and retains the key conclusions and caveats.

Use a topic's descriptively named `<topic>.typ` (never a generic stub like `main.typ`) to include `details/*.typ`, with a contents page, chapters and appendices rendered together as `<topic>.pdf`; do not make readers assemble separate files or maintain a full Markdown mirror. A short topic can remain Markdown-only, and native agent/parser/site formats remain unchanged.

The [chirality research source](./research/chirality_agent_guardrails/main.typ) and [rendered PDF](./research/chirality_agent_guardrails/main.pdf) demonstrate the assembled-book layout (existing legacy files use `main`, while new books should use descriptive topic filenames). This is the pattern for new comprehensive material, not authorization to bulk-convert existing documents.

---

## Sections

| Section | What it covers | Read when |
|---|---|---|
| [skills-and-rules](./skills-and-rules/INDEX.md) | Designing rules & skills, failure patterns, templates | Creating or evolving rules/skills |
| [project-lifecycle](./project-lifecycle/INDEX.md) | Onboarding, daily AI work, gates, CI/CD, security, maturity | Setting up or joining a project |
| [quality-tooling](./quality-tooling/INDEX.md) | Quality layers, OSS-first baselines, Sonar positioning, self-hosted telemetry, comparisons | Choosing quality tools |
| [agentic-qa](./agentic-qa/INDEX.md) | QA foundations, agentic testing and intent/source/code assurance | Learning agent-assisted QA/QC without cargo-culting skills |
| [playbook](./playbook/INDEX.md) | Operational step-by-step guides for practical adoption | Turning concepts into repeatable team workflows |
| [research](./research/INDEX.md) | Research-phase material — **not battle-tested** | Investigating external patterns before promoting |
| [slides](./slides/INDEX.md) | Marp decks (EN/VI) | Presenting workshops |

---

## Recommended Reading Order

### Setting up AI-augmented development for the first time

1. [skills-and-rules → Installing skills via npx](./skills-and-rules/installing-skills.md)
2. [project-lifecycle → Guiding philosophy](./project-lifecycle/guiding-philosophy.md)
3. [project-lifecycle → Architecture](./project-lifecycle/architecture-of-governance.md)
4. [project-lifecycle → Adaptation checklist](./project-lifecycle/adaptation-checklist.md)
5. [skills-and-rules → Essential policies](./skills-and-rules/essential-rules.md)
6. [skills-and-rules → Designing skills](./skills-and-rules/designing-skills.md)

### Joining an existing project

1. [Onboarding: first 30 minutes](./project-lifecycle/onboarding-first-30-minutes.md)
2. [Working with AI agents](./project-lifecycle/working-with-ai-agents.md)
3. [Onboarding: first week](./project-lifecycle/onboarding-first-week.md)
4. [Failure patterns catalog](./skills-and-rules/failure-patterns-catalog.md) — when debugging AI output

### Engineering lead maintaining rules/skills

1. [Agent orchestration design](./skills-and-rules/agent-orchestration-design.md)
2. [Failure → rule evolution](./skills-and-rules/failure-pattern-evolution.md)
3. [Maintaining over time](./skills-and-rules/maintaining-rules-and-skills.md)
4. [Skill lifecycle](./skills-and-rules/skill-lifecycle.md)

### Management visibility

1. [Management visibility](./project-lifecycle/management-visibility.md)
2. [Project evolution](./project-lifecycle/project-evolution.md)
3. [Quality tooling → Management metrics](./quality-tooling/management-metrics.md)

### Workshop delivery

1. [slides/INDEX.md](./slides/INDEX.md)
2. [quality-tooling](./quality-tooling/INDEX.md) as speaker deep-dive for Part 2
3. [agentic-qa](./agentic-qa/INDEX.md) as speaker deep-dive for Part 3
4. [playbook](./playbook/INDEX.md) as the operational follow-up after the QA workshop

---

## Key Concepts at a Glance

| Concept | One-liner | Where |
|---|---|---|
| **Agent orchestration** | Orchestrator ≠ reasoning model; structure prompts for model tier; budget rate limits | [skills-and-rules](./skills-and-rules/agent-orchestration-design.md) |
| **Installing skills** | Quick install via `npx skills add` + pairing with `.agents/rules` | [skills-and-rules](./skills-and-rules/installing-skills.md) |
| **LSP MCP** | Installed language-server tools for code navigation and diagnostics | [LSP guide](../mcps/lsp/README.md) |
| **Remote-memory MCP** | External memory paths and scoped text/CSV BM25 search | [Remote-memory guide](../mcps/remote-memory/README.md) |
| **Rules** | Policy files and their loading conditions | [Rules index](../rules/INDEX) |
| **Skills** | Full workflows loaded on demand | [skills-and-rules](./skills-and-rules/why-rules-and-skills.md) |
| **AI as junior engineer** | Fast junior who needs explicit guidance | [project-lifecycle](./project-lifecycle/guiding-philosophy.md) |
| **Quality layers** | Format → lint → type → test → risk → governance | [quality-tooling](./quality-tooling/mental-model.md) |
| **Two loops** | Inner (dev/agent) vs governance (CI/leadership) | [quality-tooling](./quality-tooling/mental-model.md) |
| **Self-hosted quality telemetry** | MegaLinter execution + OpenObserve dashboards; not a drop-in SonarQube replacement | [quality-tooling](./quality-tooling/openobserve-megalinter.md) |
| **Agentic QA roles** | Review ≠ orchestration ≠ browser mechanics | [agentic-qa](./agentic-qa/mental-model.md) |
| **Evidence grades** | pass / fail / unverified — never launder | [agentic-qa](./agentic-qa/trust-and-evidence.md) |
| **Memory** | Short-term notes + long-term consolidation | [working with AI](./project-lifecycle/working-with-ai-agents.md) |
| **Research map** | External patterns → skill backlog (research-phase) | [research](./research/agent-improvement-techniques/agent-improvement-techniques.md) |
| **Radar Vol 34** | Industry agent/quality blips → gaps for Part 2 (research-phase) | [research](./research/thoughtworks-radar-vol34/thoughtworks-radar-vol34.md) |

---

## Size budget (progressive disclosure)

| Layer | Soft | Hard |
|---|---|---|
| This README section rows | 20 | 30 |
| Section INDEX rows | 40 | 60 |
| Entry file | 8 KB | 16 KB |
| Leaf file | 12 KB | 24 KB |
