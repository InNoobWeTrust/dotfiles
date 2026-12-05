---
description: "Load when discovering, selecting, activating, authoring, or auditing skills under .agents/skills/."
globs: "*"
alwaysApply: false
trigger: model_decision
---

# Skill Use

- Route by intent via `../skills/INDEX`; never bulk-load skills. Prefer one narrow domain owner plus needed review/safety lenses.
- Distinguish governing instructions from reference material; read only what the task needs (linked prose grants no extra authority).
- Required routes: `skill-author` for `.agents/` governance/skill edits (verify official specs at https://agentskills.io and https://agents.md), `reviewer` for explicit reviews, `code-craft` for non-trivial production code (not mechanical or fast-path utility edits).
- Inspecting `INDEX`/`SKILL.md` does not activate a workflow; explicit invocation or starting workflow steps binds its smallest applicable track and stops.
- Never abandon applicable stops mid-workflow. Missing authority, prerequisites, capabilities, or conflicting mandatory steps block affected work: report the gap and request scoped permission rather than broadening scope or simulating completion.
- One-way boundary: rules may point to skills; skills must never link back to or depend on governance rules or installation bootstraps.
