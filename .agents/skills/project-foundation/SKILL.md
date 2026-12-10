---
name: project-foundation
description: "Set up or repair a repository or module’s agent foundation. Use for pack-level changes, missing indexed skills, a project’s formal domain ontology, project tooling or harness config sync. Excludes edits confined to one skill or rule."
---

# Project Foundation

Keeps the agent-facing foundation of a repository or one of its modules, packages, or sub-projects **complete, loadable, and honest relative to the codebase**. Bootstrap is only one mode — **Audit/Evolve** is the ongoing mode.

Progressive disclosure: this file is the workflow. Pack membership and checklists live in:

- `references/core-pack.md` — what must be on disk
- `references/drift-checks.md` — audit checklist + auto-trigger signals
- `references/mcp-sync.md` — manage MCP server entries in harness-specific config files (no shared canonical source)
- `references/FOUNDATION.template.md` — stamp written to `.agents/FOUNDATION.md`

---

## Mode Selection (mandatory first step)

| Signal | Mode |
|---|---|
| No `AGENTS.md` / no `.agents/` / "set up new project" | **A — Bootstrap** |
| "audit foundation", "evolve", "sync .agents", missing skill at runtime, stale architecture/glossary | **B — Audit/Evolve** |
| Add or audit a formal domain model in an existing project | **B — Audit/Evolve**, scoped to the [ontology and its checks](references/domain-ontology.md) |
| Existing repo foundation; a module/package/sub-project needs its own lint/format/typecheck wiring, quality commands, or foundation artifacts | **B — Audit/Evolve**, scoped to that module (inherit repo rules; no whole-repo re-bootstrap) |
| Core skills only as INDEX stubs; teammate can't load skills | **C — Materialize core pack** (often inside A or B) |
| "sync mcp", "update mcp config" | **MCP Sync** (load `references/mcp-sync.md`) |

For a research kickoff or a request limited to domain context, run A3 or its scoped audit directly. A small study can use its own docs and study note without an application bootstrap. For a full foundation assignment, state the chosen mode in one line before acting.

---

## Mode A — Bootstrap

Run phases in order. Adapt to what exists; never overwrite substantive local content without asking.

### A1 — Discover context

Read README, manifests (`package.json` / `pyproject.toml` / `go.mod`), `docs/`, and primary source trees.

**Conditional rapid-demo decision:** select `rapid-demo` only when the user explicitly states hackathon, prototype, rapid-demo, or funding-demo intent. When active, establish the project archetype/capability need, fixed delivery window, confirmation that synthetic data suffices, and whether remote sharing/hosting is needed; then load `references/rapid-demo-profile.md`. Requests involving real customer/production data, production intent, or non-deferrable security, compliance, recovery, or public-compatibility needs are ineligible: stay on the standard path and use canonical delivery guidance. Otherwise, standard behavior remains unchanged.

Deliverable:

```
PROJECT CONTEXT
===============
Language/stack   :
Database         :
External services:
Build system     :
Domain concepts  : [terms and identifiers needed for this scope]
Existing foundation files:
Materialization preference: symlink | copy | ask
```

If materialization preference is unknown and the repo is shared: **default to copy** for core pack. Solo + global pack present: **symlink** is fine.

### A2 — AGENTS.md

Create/update project `AGENTS.md` with: product one-liner, link to the scoped requirements and their approved checks, project rules, tooling, agent operating rules (default implementation skill, full-skill commitment), **Structure Contract** (from `references/structure-contract-template.md`: feature-first layout, forward-only layer order, 1–3 exemplar modules, checkable golden principles, project limit overrides, and structure-gate command), verify commands, and security (no secrets; secret scan expectation).

Stop: if comprehensive, leave it; if incomplete, patch sections only.

### A3 — Domain terminology and ontology

Every project and subproject has a taxonomy/glossary and a formal ontology under its own `docs/`, including lightweight research. The agent creates or updates them from the conversation and project sources. Link both from the scoped entry point. For maintained MCPs, link each server’s dedicated glossary, ontology, knowledge base and guardrails. Verify them when a capability moves or changes. Follow the [four-layer context workflow](references/domain-ontology.md#project-context-on-every-request) for fact sources, guardrails, inheritance and missing evidence.

When a project requirement states or changes a relationship, eligibility rule or constraint that determines an answer, the agent drafts the formal delta from the conversation. Reuse the project’s model and link the candidate from the owning requirement or change proposal for owner audit. The [formal ontology guide and runnable fixtures](references/domain-ontology.md) show how to prepare replayable evidence. Record where to find the model and its source facts. For a terminology lookup, narrow the inspection of the other layers to the term and its intended use.

### A4 — Rules

If governance installation is in scope, discover the authorized source pack's current manifest and materialize its selected artifact tree as described in `references/core-pack.md`. This is installation work, not a dependency on those policies for using this skill. Preserve existing project instructions and do not invent missing policy bodies.

### A5 — Skills core pack (critical)

Materialize **required skill trees** selected by `references/core-pack.md` — full directories including their bundled guidance. Resolve review, planning and domain capabilities through the selected installation manifest; do not require a particular sibling identity to operate this workflow.

**Forbidden:** creating only `INDEX` / `WIRING` that *mention* global skills without a project-resolvable path.

Also write:

- `skills/INDEX` — core rows + any project-specific skills only
- `skills/WIRING` — symlink to global or minimal local composition
- `.agents/FOUNDATION.md` — from `references/FOUNDATION.template.md` (source, mode, revision, date)

#### A5.1 — Optional: setup skill overlay

If the project has non-trivial onboarding (more than three setup steps, multiple runtimes, or environment detection), consider creating a project-local `setup` skill. See `references/setup-skills.md` for the pattern, bootstrap commands, and verification checklist.

### A6 — Makefile

Thin targets: `help`, `fix`, `lint`, `quality`, `test`, `dev`, `dev-up`, `build`. Adapt to stack; preserve targets required by retained consumers, but honor approved removal of obsolete targets and update affected in-scope callers/docs.

### A7 — Architecture, quality gates + visual design system (DESIGN.md)

- `docs/architecture.md` — responsibility split, data ownership, data flow, API contracts, integration modes, non-goals
- `docs/engineering/quality-gates.md` — use `references/structure-contract-template.md`: mechanical gate matrix (boundary linter with agent-readable fix messages, complexity/size caps, duplication, dead code, ≤400-LOC step budget), pre-commit and harness hook wiring, and for existing codebases a baseline + ratchet and legacy target map
- `DESIGN.md` — **For projects with UI/frontend or brand identity**: use a UI/UX design capability to initialize `DESIGN.md` at repo root per Google Labs spec (YAML frontmatter tokens + canonical prose sections) and add `npx @google/design.md lint DESIGN.md` to visual quality checks.

When the `rapid-demo` profile is active, also complete the compact **Demo Receipt** and production checkpoint in `references/rapid-demo-profile.md`. Reuse the existing phased-delivery Delivery Contract and Active Milestone Packet architecture note; do not duplicate them.

### A8 — Verify

Use the presence checklist in `references/drift-checks.md` section A. All critical items must pass.

---

## Mode B — Audit/Evolve

Use when the foundation already exists. **Do not re-bootstrap from scratch.** For a module, package, or sub-project inside an established repository, scope the audit and fixes to that module: inherit repository-level rules and commands, keep the subproject glossary and formal ontology in its own `docs/`, link inherited definitions, scope other module-local artifacts to its manifest and conventions, and report repo-level gaps separately. Do not duplicate the repository pack or treat the module as a second repository. For module scope, read the repository `.agents/FOUNDATION.md` as inherited identity; update it only if repo-level artifacts changed, and never rewrite it for module-local work. Tool, linter or dependency additions still require human stack approval; before approval, report the existing native tools and the proposed smallest set.

For an ontology-only request, use the [formal model workflow](references/domain-ontology.md), check its source pointer and affected examples, and report those results. The steps below apply to a broader foundation audit.

1. Read `.agents/FOUNDATION.md` (if missing → treat as an identity gap). An authoring
   source pack uses `mode: source`, its actual source/revision and checked scope;
   do not invent an installation/materialization date or bootstrap unrelated project
   files to make this source repository resemble a consuming application.
2. Run `references/drift-checks.md` sections A–E.
3. Emit the gap report format from that file.
4. Apply fixes in this priority order:
   1. Critical routing breaks (missing core skills/rules, dangling INDEX)
   2. Reality drift (AGENTS verify commands, glossary, architecture, DESIGN.md)
   3. Freshness sync from global (copy mode only; preserve project overlays)
   4. INDEX slim-down (drop unused mega-skills from the default table)
5. Update `FOUNDATION.md` date/revision after changes.
6. Stop after the report if the user only asked for an audit.

When evolving affected guidance, run [Context integrity](references/context-integrity.md):
reconcile scoped source authority, status, content and affected consumers. Existing
tools can check routing hygiene; link reachability does not establish input integrity.

### Proactive trigger (when this skill is not yet loaded)

If an indexed skill is missing, use Mode B to report the broken path. When a repair is authorized, restore the affected skill and its bundled files from the approved source. Ask for the source if it is unavailable. Use Mode C when the core pack needs materialization. For other [critical drift signals](references/drift-checks.md), use Mode B or report the gap and offer an audit.

---

## Mode C — Materialize core pack

Standalone fix for "bootstrap left stubs / missing companion skills":

1. Resolve global source (`references/core-pack.md` → Detect global source).
2. Choose symlink vs copy (ask if shared-repo impact is unclear).
3. Materialize every **required** rule and skill tree.
4. Rewrite `INDEX` so every row resolves on disk.
5. Write/update `FOUNDATION.md`.
6. Run drift-checks section A–B only.

---

## MCP Synchronization

Edit the target harness's dedicated MCP config file directly — no shared canonical `.agents/mcp.json` exists; its absence is not a blocker:

1. Follow [`references/mcp-sync.md`](references/mcp-sync.md) for tracked harness config paths, schema differences (e.g. OpenCode vs. standard MCP format), and the edit protocol.
2. Preserve all unrelated settings, env references, and disabled flags.
3. Remind user to restart the agent harness or reload the window for new servers to register.

---

## Stop conditions

- **Conflict:** local file differs substantially from global source → show diff summary and ask before overwrite.
- **No global source** and copy requested → ask for path; do not invent rule/skill bodies from memory.
- **Update-only request** → Mode B; skip greenfield sections.
- **Single skill edit** → stop; this skill is pack-level, not skill-authoring (use the governance skill authoring capability).

---

## Deliverable checklist

**Mode A**

- [ ] Context summary
- [ ] Scoped entry point links the required glossary and formal ontology under `docs/`. All four layers are accounted for in A3.
- [ ] Required rules materialized
- [ ] Required skills materialized (full trees)
- [ ] (optional) Project-local `setup` skill materialized if stack is non-trivial (§A5.1)
- [ ] INDEX + WIRING + FOUNDATION.md
- [ ] Makefile + architecture + quality-gates + DESIGN.md (if UI project via UI/UX design capability)
- [ ] Drift-checks A passed

**Mode B**

- [ ] Gap report
- [ ] Critical gaps fixed (or explicitly deferred with owner)
- [ ] FOUNDATION.md updated

**Mode C**

- [ ] Core pack on disk and INDEX-consistent
- [ ] FOUNDATION.md written

---

## Anti-patterns

| Temptation | Why wrong | Correct path |
|---|---|---|
| INDEX + WIRING only; "skills live globally" | Many environments resolve project `.agents/skills` first; CI/teammates lack `~/.agents` | Materialize core pack (symlink or copy) |
| Copy entire global skills tree including video assets | Attention + disk bloat; INDEX becomes unusable | Core pack only; optional skills on demand |
| Rewrite all rules by hand each bootstrap | Drift from global; stale security/TDD | Materialize from source; overlay in AGENTS.md |
| Bootstrap once; never re-open the skill | Architecture/glossary/INDEX rot | Mode B on drift signals and explicit audit |
| Overwrite project-specific skills during sync | Destroys local value | Sync core only; leave `kpur`-style custom skills |
| Load this skill for a one-line rule typo | Wrong tool | Edit the file; use the governance skill authoring capability only for structural skill work |

---

## References

- `references/core-pack.md`
- `references/drift-checks.md`
- `references/structure-contract-template.md` — `AGENTS.md` structure contract, exemplar modules, mechanical quality gates and legacy ratchet templates
- `references/setup-skills.md` — executable onboarding skill pattern
- `references/feedback-flywheel.md` — post-session harness improvement checklist
- `references/rapid-demo-profile.md` — conditional local-first, synthetic-data demo profile matrix
- Compose with: technical architecture design capability (deep arch / design), CI/CD pipeline capability (pipeline), governance skill authoring capability (new skills), codebase navigation capability (domain scan for glossary)
