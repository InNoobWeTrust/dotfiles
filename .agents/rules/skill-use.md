---
description: "Load when discovering, selecting, activating, authoring, or auditing skills under .agents/skills/."
globs: "*"
alwaysApply: false
trigger: model_decision
---

# Skill Use

- Route via `../skills/INDEX`; never bulk-load. Pick one narrow domain owner + needed review/safety lenses.
- Separate governing instructions from on-demand references; linked prose grants no extra authority.
- Required routes: `skill-author` for `.agents/` edits (https://agentskills.io, https://agents.md), `reviewer` for explicit reviews, `code-craft` for non-trivial code.
- Inspecting `INDEX`/`SKILL.md` does not activate a workflow; invocation binds its smallest track. Never abandon stops mid-workflow; missing prerequisites block rather than broaden scope.
- One-way boundary: rules may link skills; skills never link back to or depend on rules/bootstraps.
