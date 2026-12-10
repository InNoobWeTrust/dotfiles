# Planning Dispatch Payload and Preflight

Read this reference before dispatching planning work. The orchestrator selects the depth and next target; the planner does not decide what to drill into next. The plan file is shared state across calls.

Before any solution-design planning (interfaces, schemas, modules or prototypes),
require the researched stack proposal and explicit human receipt: task/scope,
proposal revision, approval source and custom exceptions. Without it, dispatch
only bounded read-only discovery/diagnosis/research/review, not L0/L1 design under
another label. Primary/architect/tool approval is not the human gate. Concise
native-tool/standard-library or Markdown-only proposals are not exempt.

## Depth levels

Choose a depth suited to the uncertainty. Use these levels for large plans; a bounded plan can go directly to one actionable unit without ceremonial intermediate levels.

| Level | Scope | Output |
|---|---|---|
| L0 — Strategic Outline | Full goal, first pass | Numbered sections with one-to-three-sentence goal statements; no functional units. |
| L1 — Section Decomposition | One named L0 section | Subheadings marked `[ATOMIC]` or `[NEEDS L2]`. |
| L2 — Atomic Unit Specification | One selected subheading | Dispatchable units with scope, settled affected consumer contracts, acceptance evidence, dependencies and cleanup. Exact file deltas/signatures and separate phase files are conditional on ownership, consumer or resumption needs. |

## Required payload

Set every applicable field before launch:

1. **Depth level:** L0, L1, or L2.
2. **Plan location:** existing scoped plan, change or study note. A planning-only reply can stay inline. Persist the governing unit in an authorized shared file before implementation or dispatch to a builder.
3. **Target:** the named section or subheading for L1/L2 only.
4. **Goal context:** the full goal for L0; only the target slice and cross-cutting constraints for L1/L2.
5. **Out of scope:** what this pass must not expand into.
6. **Stop conditions:** do not expand beyond the selected target, depth or authority.
7. **Materialization constraints:** existing stack/dependencies, explicit user requirements and relevant language/pattern guidance. Research may propose unresolved choices, but design at every depth and implementation wait for explicit human stack approval. L0/L1 retain approved choices without prematurely specifying units. Any dispatchable `[ATOMIC]` or L2 unit carries human-approved [materialization choices](implementation-payload-and-preflight.md#materialization-choices--part-of-the-implementation-contract): libraries/APIs, current runtime/version suitability, rationale/sources, dependency surface, exceptions, reuse evidence and human receipt. Do not defer provider selection to learned patterns. Reuse unchanged same-task approval; changed providers/material API/runtime constraints/custom exceptions need reapproval. No approved tool available means return a gap, not custom fallback authority.

## Stop-before-dispatch conditions

Do not dispatch with an ambiguous target/depth, omitted writable boundary, unresolved affected consumer contracts or missing acceptance evidence. Link the relevant plan section and review results before expanding detail. A planning-only reply may stay inline. Before assigning implementation, persist the unit and its checks in the existing scoped record.

## Preflight

- [ ] The decision gate permits delegation.
- [ ] Desired depth and one coherent target are explicit.
- [ ] The plan location or planning-only inline return point is explicit.
- [ ] L1/L2 names exactly one target.
- [ ] Context matches the selected level; L1/L2 include only the target slice and cross-cutting constraints.
- [ ] Settled materialization choices survive decomposition; dispatchable units carry the concrete capability/provider contract, and unresolved choices remain blockers to implementation rather than implicit worker discretion.
- [ ] Every design/implementation unit carries the current human stack receipt (task/scope, proposal revision, approval source); N/A new selections does not bypass it. Missing receipt permits only bounded read-only discovery/research/review.
- [ ] Dispatchable units settle affected consumer signatures/schema where needed; implementation cannot invent business semantics.
- [ ] In/out-of-scope paths and cleanup are explicit; exact file deltas are used where disjoint ownership needs them.
- [ ] Separate phase files are used only where persistent or independently resumable handoffs benefit.
- [ ] Out-of-scope boundary and stop conditions are explicit.
- [ ] Allowed and forbidden actions, output contract, and surgical context are present.
