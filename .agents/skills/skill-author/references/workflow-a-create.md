# workflow-a-create

## Workflow A — Create or Modify a Skill

For an existing skill, confirm the gap and preserve its intended contract; do not
repeat new-skill justification or registration unless scope/routing changes.

### Phase A1 — Validate Need for a New Skill

Check the destination skill catalog for a workflow that already covers the task.
Extend it when appropriate. Create a skill for a recurring task where specific
knowledge, a reliable procedure or a consequential failure justifies reuse.
Handle one-off tasks directly.

When two entries attract the same requests, compare the deliverables and the authority each needs. If one entry can distinguish the cases, route by requested result in `SKILL.md`, link each case to its own method, and keep shared checks in one place. Test a request for each branch and a nearby request that belongs elsewhere. When retiring a name, check installation manifests, direct links and actual discovery.

### Phase A2 — Define Skill Scope

Choose a unique lowercase kebab-case name. Identify the reader, the task that
should trigger the skill, its inputs and its observable outcome. Identify nearby
requests that should take another route when the distinction matters. Declare
required capabilities, authority, evidence and what to do if a prerequisite is
missing. Use the [reader contract](portability-and-reader-contract.md) for
product-specific requirements and cross-domain handoffs.

### Phase A3 — Design the Workflow

Specify the steps whose order affects the outcome, where work must stop, and
how the reader can verify completion. Include an example or corrective action
when it helps prevent a concrete mistake. If another agent uses the interface,
apply the [ACI checklist](aci-checklist.md). Record the ACI evidence in the
design outline or handoff if work pauses.

For comparisons, reuse a suitable [searchable choice catalog](portability-and-reader-contract.md#searchable-choice-catalogs).
Keep retrieval instructions and essential constraints in the workflow.

### Phase A4 — Write SKILL.md

Start with YAML `name` and `description`. Lead the description with the
deciding trigger and include a nearby exclusion if it improves routing. Put the
inputs, reader assumptions, authority, procedure, output and missing-capability
behavior where the reader needs them. Choose headings, examples or checklists
to suit the task.

Put artifact-maintenance records—not only their dates—in the frontmatter
`metadata` map: lifecycle/status, creation/revision, source-inspection snapshots,
retrospective ACI/test results and their limits, review triggers, owners and
follow-up tasks. Preserve existing fields and distinct event associations. Use
string values: quoted scalars or indented YAML literal blocks (`|-`) for longer
notes. Classify statements individually: operational instructions, safety
limits, substantive citations, historical records and teaching examples remain
in the body; do not bury required reader contracts in metadata. Remove empty
maintenance headings and align authoring templates with this convention.

For agent-facing interfaces, give usable path roots, input/output shapes and
failure behavior. Resolve host-specific paths at runtime. Link bundled resources
from an explicit root and use upstream citations where needed. Keep deployment
records separate from portable operational guidance.

**Length guideline**: Aim for a router under ~150 lines; 500 lines is the upper guideline, not a target. Move relevant deep methods and variants to `references/`, not unrelated deployment details. Before delivery, check the native-capability, configured-integration and unavailable-capability scenarios and read the workflow without its author chat. Report walkthroughs separately from executed behavior.

Check the entire directory copied alone: Markdown, templates, scripts and catalog
paths must close inside it unless they are explicit runtime inputs or upstream
products. Test a sibling rename in scratch; it must not require operational edits
in other skills. Inspect the semantic diff so removing a link preserves the
required input/output, authority, evidence and absence contract.

### Phase A5 — Register the Skill

1. **Add to INDEX**: New row in the routing table:
   ```
   | `skill-name` | cost | Use When: [from trigger phrases] | Do Not Use When: [exclusion criteria] |
   ```
   Cost: low (simple), medium (multi-phase with tooling), high (multi-agent/external).

2. **Add to WIRING**: If the skill composes with others, add composition patterns and handoff points.

   INDEX/WIRING are installation-layer targets in the destination pack, not
   resources every standalone skill must ship or read. Discover the destination's
   equivalent registry; absence does not justify creating an unrelated framework.

3. **Create directory**: `skills/<skill-name>/` with `SKILL.md`, optionally `references/` and `assets/`.

### Phase A6 — Queue for Audit

Mark the new skill for maintenance rotation:
- **Lifecycle stage**: Stage 1: Prototype (1-2 uses). Track first usage in whatever audit system the org maintains.
- Register the creation date as a known point for the next quarterly audit cycle.

Before expanding guidance, use a small paired evaluation on representative tasks:
compare the current guidance with the proposed revision under the same inputs,
capabilities and acceptance criteria. Include a failure/unavailable-capability case.
Correctness and safety are gates; only then compare unnecessary edits, completion
time and user corrections. Keep evaluation notes in the existing audit/task record,
not an always-on checklist or new benchmark framework. Separate observed runs from
walkthroughs, record confounders, and report missing evidence instead of inventing
improvement metrics. After the first 1–2 real uses, retain, revise or remove the
guidance based on those observations.

---
