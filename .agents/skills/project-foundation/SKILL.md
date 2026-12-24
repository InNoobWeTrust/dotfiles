---
name: project-foundation
description: "Set up or audit a repo or module's agent foundation: core pack, domain ontology, tooling, and MCP config sync. Excludes single-skill edits."
---

# Project Foundation

Keeps a repository or module's agent foundation **complete, loadable, and honest**. Bootstrap is one mode; **Audit/Evolve** is the ongoing mode.

## Mode Selection (mandatory first step)

State the chosen mode in one line before acting for a full foundation assignment.

| Signal | Mode | Load |
|---|---|---|
| No `AGENTS.md` / no `.agents/` / "set up new project" | **A — Bootstrap** | [mode-bootstrap.md](references/mode-bootstrap.md) |
| "audit foundation", "evolve", "sync .agents", missing skill, stale architecture/glossary | **B — Audit/Evolve** | [mode-audit-evolve.md](references/mode-audit-evolve.md) |
| Add/audit formal domain model in existing project | **B**, scoped to ontology | [domain-ontology.md](references/domain-ontology.md) |
| Module/package/sub-project needs its own lint/format/typecheck/foundation wiring | **B**, scoped to module (inherit repo rules; no re-bootstrap) | [mode-audit-evolve.md](references/mode-audit-evolve.md) |
| Core skills only as INDEX stubs; teammate can't load skills | **C — Materialize core pack** | [mode-audit-evolve.md](references/mode-audit-evolve.md#mode-c--materialize-core-pack) |
| "sync mcp", "update mcp config" | **MCP Sync** | [mcp-sync.md](references/mcp-sync.md) |

Research kickoffs or domain-context-only requests run A3 or its scoped audit directly (no app bootstrap needed).

## Core invariants

- **Full skill trees:** never write `INDEX` / `WIRING` stubs referencing global skills without a project-resolvable path.
- **4-layer domain context:** every project & subproject keeps a glossary + formal ontology under its own `docs/` and accounts for all 4 layers (glossary, ontology, facts, guardrails). See [domain-ontology.md](references/domain-ontology.md#project-context-on-every-request).
- **MCP configs:** no shared canonical `.agents/mcp.json` exists; edit each harness's native config file directly ([mcp-sync.md](references/mcp-sync.md)).
- **Human stack approval:** tool/linter/dependency additions still require human approval.

## Stop conditions

- **Conflict:** local file differs substantially from global source → show diff summary and ask before overwrite.
- **No global source** and copy requested → ask for path; never invent rule/skill bodies from memory.
- **Update-only request** → Mode B; skip greenfield sections.
- **Single skill edit** → stop; this skill is pack-level, not skill-authoring.

## References

- [mode-bootstrap.md](references/mode-bootstrap.md) · [mode-audit-evolve.md](references/mode-audit-evolve.md)
- [core-pack.md](references/core-pack.md) · [drift-checks.md](references/drift-checks.md) · [FOUNDATION.template.md](references/FOUNDATION.template.md)
- [domain-ontology.md](references/domain-ontology.md) · [domain-ontology-examples.md](references/domain-ontology-examples.md)
- [structure-contract-template.md](references/structure-contract-template.md) · [setup-skills.md](references/setup-skills.md) · [mcp-sync.md](references/mcp-sync.md)
- [context-integrity.md](references/context-integrity.md) · [feedback-flywheel.md](references/feedback-flywheel.md) · [rapid-demo-profile.md](references/rapid-demo-profile.md)
