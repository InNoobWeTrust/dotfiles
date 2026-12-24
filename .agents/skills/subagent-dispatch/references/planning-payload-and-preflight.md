# Planning Dispatch Payload and Preflight

Read before dispatching planning work. Orchestrator selects depth and target; plan file is shared state across calls.

**Human stack gate:** before any solution-design planning (interfaces, schemas, modules, prototypes), require the researched stack proposal and explicit human receipt (task/scope, proposal revision, approval source, custom exceptions). Without it, dispatch **only** bounded read-only discovery/diagnosis/research/review—never L0/L1 design under another label. Concise native/stdlib or Markdown-only proposals are not exempt.

## Depth levels

| Level | Scope | Output |
|---|---|---|
| L0 — Strategic Outline | Full goal, first pass | Numbered sections with 1–3 sentence goal statements; no functional units. |
| L1 — Section Decomposition | One named L0 section | Subheadings marked `[ATOMIC]` or `[NEEDS L2]`. |
| L2 — Atomic Unit Specification | One selected subheading | Dispatchable units with scope, settled consumer contracts, acceptance evidence, deps, cleanup. |

## Required payload

1. **Depth level:** `L0`, `L1`, or `L2`.
2. **Plan location:** existing scoped plan/change/study note (planning-only replies may stay inline; persist before builder dispatch).
3. **Target:** named section/subheading (`L1`/`L2` only).
4. **Goal context:** full goal (`L0`) or target slice + cross-cutting constraints (`L1`/`L2`).
5. **Out of scope** and **stop conditions:** never expand beyond selected target, depth, or authority.
6. **Materialization constraints:** existing stack/deps, explicit requirements, approved guidance. Dispatchable `[ATOMIC]`/`L2` units carry human-approved [materialization choices](implementation-payload-and-preflight.md#materialization-choices--part-of-the-implementation-contract) + human receipt (missing approved tool = gap, never custom fallback).

## Stop-before-dispatch conditions

Never dispatch with ambiguous target/depth, omitted writable boundary, unresolved consumer contracts, or missing acceptance evidence.

## Preflight

- [ ] Decision gate permits delegation; depth and one coherent target explicit.
- [ ] Plan location (or inline planning-only return) explicit; `L1`/`L2` names one target with matching context.
- [ ] Settled materialization choices survive decomposition; every design/implementation unit carries the current human stack receipt.
- [ ] Dispatchable units settle consumer signatures/schema; writable scope, out-of-scope, cleanup, stop conditions, Allowed Actions, and output contract present.
