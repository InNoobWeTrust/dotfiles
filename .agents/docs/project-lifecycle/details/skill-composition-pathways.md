# Skill Composition Pathways

### Debugging & Fixing
1. `investigation` — diagnose the failure, tracing unfamiliar code when needed
2. `code-craft` — disciplined implementation of the fix
3. `reviewer` — verify fix addressed root cause

### Feature Implementation
1. `working-principles` planning reference — clarify consequential unknowns
2. `investigation` (code exploration) — map target areas
3. `code-craft` — disciplined implementation
4. `reviewer` — post-implementation review

Route product intent to `research-discovery` (ideation), technical constraints/trade-offs to `architecture-design`, acceptance behavior to `code-craft`, journeys to `ui-ux`, and presentation to `technical-communication` (documentation) as needed. A formal specification chain is optional, not an implementation prerequisite.

#### Skill discovery in a minimal harness

A minimal harness can match a task to a package using its frontmatter description. The selected `SKILL.md` can then direct the reader to the relevant branch.

```
---
name: code-craft
description: "Use for non-trivial implementation, fixes, approved refactoring, and behavior specifications. Make the simplest solution work and verify it; hand off maintainability assessment afterward. Not for formatting, config-only edits, or maintainability-only assessment."
---
```

**Design rules for the description field:**

- Include BOTH trigger phrases and exclusion criteria — the harness needs both to avoid false matches
- Use `\"` to escape internal quotes within the YAML string
- Keep it concise; exact length limits vary by tool
- Do NOT duplicate this content in the skill body — it wastes context window space

#### Progressive Enhancement Strategy

Build the full structure (`rules/` + `skills/` with index and wiring) even if your current harness only supports a subset. Link to each source the agent can open. If a source is inaccessible, an authorized copy of its reviewed revision can supply the same content. For a modeled rule, preserve its original syntax and identifier. Restore the direct link when available.

**Migration path:**

1. Start with instructions-file-only (embedded rules, routing table, composition pathways)
2. When the harness can read separate rule files, install the indexed policies and link `AGENTS.md` to the [loading conditions](../../../rules/INDEX).
3. When the harness supports a skill index, extract the routing table into `.agents/skills/INDEX`
4. When the harness supports composition wiring, extract pathways into `.agents/skills/WIRING`

### What Goes in AGENTS.md

The `AGENTS.md` file at the project root is the entry point for every AI session. It must answer these questions within the first 60 seconds of reading:

1. **What does this project do?** — First paragraph or a link to the requirements document
2. **Which files govern this change?** Link the scoped requirement, approved revision, applicable formal definitions and checks. [Requirement and evidence handoff](../../../skills/project-foundation/references/domain-ontology.md#before-coding-or-handoff)
3. **How do I run things?** — Tooling rules (package managers, build commands)
4. **What are the hard rules?** — Project constraints that must never be violated
5. **How do I verify my work?** — Quality gate commands and their escalation rules
6. **Where is everything located?** — A source code organization map with file paths

---
