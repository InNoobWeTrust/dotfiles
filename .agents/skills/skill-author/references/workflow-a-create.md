# workflow-a-create

## Workflow A — Create or Modify a Skill

For existing skills, confirm the gap and preserve the intended contract; skip new-skill registration unless scope/routing changes.

### Phase A1 — Validate Need

Check the destination catalog first and extend an existing skill when it covers the task. Create a new skill only for a recurring task where specialized knowledge, reliable procedure, or costly failure justifies reuse. When two entries overlap, compare deliverables and authority; consolidate under one router or make triggers/exclusions mutually distinct. When retiring a name, update manifests, direct links, and discovery.

### Phase A2 — Define Scope

Pick a unique lowercase kebab-case name. Specify reader, trigger, inputs, observable outcome, nearby exclusions, required capabilities, authority, evidence, and missing-capability behavior. Apply the [reader contract](portability-and-reader-contract.md) for product requirements and cross-domain handoffs.

### Phase A3 — Design Workflow

Order steps where sequence affects outcome, mark explicit stops, and define completion checks. Add an example/correction only where it prevents a concrete mistake. Run the [ACI checklist](aci-checklist.md) for agent-facing interfaces and reuse an existing [searchable choice catalog](portability-and-reader-contract.md#searchable-choice-catalogs) for tool/pattern comparisons.

### Phase A4 — Write SKILL.md

Start with YAML `name` and `description` (≤160 chars; lead with trigger + nearby exclusion). Put inputs, reader assumptions, authority, procedure, output, and missing-capability behavior where needed. Keep artifact-maintenance records (lifecycle, revision, inspection snapshots, ACI/test results, review triggers, owners) in frontmatter `metadata` using string values (`"..."` or `|-` blocks)—never bury operational contracts or safety stops in metadata.

Resolve host-specific paths at runtime. Keep deployment notes separate from portable operational guidance.

**Context-budget ceilings (bytes & tokens, not lines alone):** keep `SKILL.md` routers at **2–5 KB (~500–1,250 tok; hard stop 6 KB / ~1,500 tok)** and hot-path first-hop `references/*.md` ≤8 KB (~2,000 tok). Split deep methods, rare modes, and long examples into sibling `references/`.

**Mandatory post-edit context-budget check:** after **any** edit that adds instructions to skills or rules, run the [Post-Edit Context-Budget Gate](instruction-bloat-and-mcp-caution.md#post-edit-context-budget-gate)—verify single-owner placement, measure before/after bytes & `~chars/4` tokens plus matching-scenario total, and extract/compress in the same edit if over ceiling. Record the delta receipt in your handoff.

**Portability check:** copy the skill directory alone—all Markdown, template, script, and catalog paths must close inside it unless explicit runtime inputs or upstream products. Verify a sibling rename needs no edits here and that removing links kept required input/output, authority, evidence, and absence contracts.

### Phase A5 — Register (New/Rescoped Skills)

1. Add a 1-line row to the destination `INDEX` (`| skill-name | cost | Use When | Do Not Use When |`; cost: low/medium/high).
2. Add a concise 1–3 line handoff in `WIRING` only if composition exists (never duplicate the skill's contract).
3. Create `skills/<skill-name>/` with `SKILL.md`, plus `references/`/`assets/` as needed.

### Phase A6 — Queue for Audit

Mark lifecycle as Prototype (1–2 uses) and record creation date for the next quarterly audit. Before expanding guidance, run a small paired evaluation (same inputs, capabilities, acceptance criteria, plus a failure/unavailable-capability case); correctness and safety gate any efficiency comparison. Separate observed runs from walkthroughs and record confounders in the existing audit/task record.
