---
name: skill-author
description: "Create, revise or audit skills, rules and governance in .agents/. Required for changes under .agents/skills or .agents/rules."
---

# Skill Author

Before changing governance in `.agents/`, check the [Agent Skills specification](https://agentskills.io/specification), [AGENTS.md](https://agents.md) and the [format reference](references/agentskills-spec.md).

| Task | Workflow |
|---|---|
| Create or revise skills or rules | [Authoring](references/workflow-a-create.md). Extend an existing skill when it covers a recurring task. For unfamiliar domains, ground guidance in inspected sources, practitioner judgment and task evidence. Stop on essential gaps. |
| Audit quarterly, after a failure, or for drift | [Audit](references/workflow-b-audit.md). Sample by evidence. Report observed failures, coverage gaps, recommendations and the next review date. Use qualitative findings when metrics are unavailable. |

Apply the [stop and deliverable checks](references/stop-deliverable-antipatterns.md) for the selected workflow. Keep the entry file focused on routing. Load additional guidance when its condition applies.

- **Reusable skills.** Apply the [reader and portability contract](references/portability-and-reader-contract.md) before writing or auditing. Keep essential safeguards in the bundle, declare product requirements, and verify the complete directory works without a sibling installation or author chat.
- **Choice catalogs.** Reuse an existing searchable catalog and schema for alternatives. See [catalog guidance](references/portability-and-reader-contract.md#searchable-choice-catalogs).
- **New skills or agent-facing interfaces.** Use the [ACI checklist](references/aci-checklist.md) when designing the interface or materially changing how agents use it.
- **Always-on guidance or integration choice.** Read [instruction bloat and MCP guidance](references/instruction-bloat-and-mcp-caution.md) before expanding `AGENTS.md`, adding always-on rules or selecting MCP.
- **Scenario verification for audits.** Procedural, routing and role audits must verify observable outcomes through representative scenarios, not prose review alone; actual results outrank plausible wording. See [Scenario/Result Simulation](references/workflow-b-audit.md#phase-b2-sim--scenarioresult-simulation) in the audit workflow.
