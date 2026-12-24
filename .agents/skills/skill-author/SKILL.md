---
name: skill-author
description: "Create, revise, or audit skills, rules, and .agents/ governance, including post-edit context-budget checks."
---

# Skill Author

Before editing `.agents/` governance, check the [Agent Skills spec](https://agentskills.io/specification), [AGENTS.md](https://agents.md), and the [format reference](references/agentskills-spec.md).

| Task | Workflow |
|---|---|
| Create or revise skills or rules | [Authoring](references/workflow-a-create.md). Extend an existing skill when it covers a recurring task. Ground unfamiliar domains in inspected sources, practitioner judgment, and task evidence. |
| Audit quarterly, after a failure, or for drift | [Audit](references/workflow-b-audit.md). Sample by evidence; report failures, gaps, recommendations, scenario token deltas, and next review date. |

Apply the [stop and deliverable checks](references/stop-deliverable-antipatterns.md). Keep this entry file focused on routing; load deeper references only when triggered:

- **Post-edit context-budget gate (mandatory on additions).** After **any** edit that adds instructions to skills or rules, run the [Post-Edit Context-Budget Gate](references/instruction-bloat-and-mcp-caution.md#post-edit-context-budget-gate): single-owner placement, byte/`~chars/4` token check against ceilings, matching-scenario total delta, and same-edit compression/extraction if over budget. Omitting the receipt leaves the check `UNVERIFIED`.
- **Reusable skills.** Apply the [reader and portability contract](references/portability-and-reader-contract.md). Keep essential safeguards in the bundle and verify it works alone without sibling installations or author chat.
- **Choice catalogs.** Reuse an existing searchable CSV catalog/schema ([catalog guidance](references/portability-and-reader-contract.md#searchable-choice-catalogs)).
- **New/changed agent interfaces.** Run the [ACI checklist](references/aci-checklist.md).
- **Always-on guidance or MCP choice.** Read [instruction bloat and MCP guidance](references/instruction-bloat-and-mcp-caution.md) before expanding `AGENTS.md`, adding always-on rules, or selecting MCP.
- **Scenario verification for audits.** Verify observable outcomes via representative scenarios, not prose review alone ([Scenario/Result Simulation](references/workflow-b-audit.md#phase-b2-sim--scenarioresult-simulation)).
