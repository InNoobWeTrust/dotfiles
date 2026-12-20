# Skills & Rules Engineering

**Read this section when:** creating, evolving, or auditing `.agents/rules/` and `.agents/skills/`.

| Entry | Summary | Read when |
|---|---|---|
| [Autonomous delivery](./autonomous-delivery.md) | Delegate decisions, get an inspectable result, and retain final acceptance | Requesting end-to-end ownership or tuning iteration/approval behavior |
| [Agent orchestration design](./agent-orchestration-design.md) | Orchestrator selection, prompt engineering for model tiers, rate limit budgeting | Configuring multi-agent orchestration layers |
| [Agent routing evidence](./agent-routing-evidence.md) | Local task preferences, practitioner reports, benchmark sources and limits | Maintaining agent descriptions without treating scores as universal competence |
| [Formal verification](./formal-verification.md) | Choosing formal methods for settled behavior with hard-to-enumerate failure modes; QMD release artifacts, spec syntax families and human decisions | Deciding whether to formalize, or interpreting a model-check/proof result |
| [Global harness instructions](./harness-safety.md) | Shared native instructions, sandbox/container tools, delegation, and resource boundaries | Installing instructions across harnesses or configuring execution and delegation |
| [Container lifecycle failure case](./container-lifecycle-context-leakage.md) | Observed Podman/MCP lifecycle boundary failure and repair evidence | Diagnosing host lifecycle effects versus isolated workload execution |
| [Installing skills via npx](./installing-skills.md) | Installing skills via `npx skills add` & pairing with rules | Installing skills in new or existing repos |
| [LSP MCP](../../mcps/lsp/README.md) | Installed language-server discovery and native LSP tools | Configuring code navigation and diagnostics |
| [Remote-memory MCP](../../mcps/remote-memory/README.md) | External memory paths and scoped text/CSV BM25 search | Configuring optional external-memory and retrieval capabilities |
| [Why rules and skills exist](./why-rules-and-skills.md) | Mental model: rules constrain, skills direct | Starting the section |
| [Essential policies](./essential-rules.md) | Policy loading and the methods that moved into skills | Implementing a baseline rule set |
| [Nice-to-have rules](./nice-to-have-rules.md) | Memory, discovery, routing optional rules | Expanding beyond baseline |
| [Failure → rule evolution](./failure-pattern-evolution.md) | How failures become durable rules | Improving rule quality |
| [Failure patterns catalog](./failure-patterns-catalog.md) | Catalog A–E of AI failure modes | Debugging bad AI output |
| [Lessons from agent-guidance failures](./agent-guidance-lessons.md) | Reader/context boundaries, alignment, portable roles, inspectable work, and verification limits | Sharing observed failures or designing the next improvement |
| [End-user outcome reviews](./end-user-outcome-reviews.md) | Compare user journeys and agent workflows before/after; trial method with later promotion criteria | Checking usability regressions or deciding whether to extend a review skill |
| [Designing skills](./designing-skills.md) | Anatomy, YAML, phases, deliverables | Writing a new skill |
| [Portable skill bundles](./skill-portability.md) | Capability handoffs, standalone closure and rename boundaries | Removing hidden sibling/deployment dependencies or checking a reusable bundle |
| [Skill lifecycle](./skill-lifecycle.md) | Prototype → hardening → adoption | Promoting or retiring skills |
| [Skill composition](./skill-composition.md) | Installation WIRING map and multi-skill pathways | Chaining skills safely |
| [Maintaining over time](./maintaining-rules-and-skills.md) | Quarterly audit, failure review | Owning the rule/skill set as a lead |
| [Rule template](./templates-rule.md) | Copy-paste rule skeleton | Authoring a rule |
| [Skill template](./templates-skill.md) | Copy-paste skill skeleton | Authoring a skill |

**Related sections:** [project-lifecycle](../project-lifecycle/INDEX.md) · [quality-tooling](../quality-tooling/INDEX.md) · [research (not battle-tested)](../research/INDEX.md)
