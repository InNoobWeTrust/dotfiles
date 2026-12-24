---
name: architecture-design
description: "Design or audit architecture, boundaries, ADRs, and TRDs covering API, data, security, MCP servers, distributed compute, and storage choices."
---

# Architecture Design

Modular-first, illustration-first architecture across design, docs, audit, and evolution. Read [working principles](references/working-principles.md#architecture) first; separate proposals from authorized implementation.

**Pre-design human gate:** Read-only discovery may identify repo/stdlib/established tools, APIs, alternatives, and custom insufficiency. For source work, recommend a [layout convention](references/pattern-catalog.md#choosing-a-source-layout) with one example placement. Wait for explicit human approval (task/scope, proposal revision, receipt) before interfaces, schemas, module plans, or prototypes. Primary/architect/tool approval never substitutes. Layout/provider/API/custom-exception changes need reapproval. Missing receipt/source/tool = `UNVERIFIED`. **Backward compatibility is OFF** unless root docs enable it with scope.

Apply [structural integrity](references/structural-integrity.md) before module selection and against realized design for changed boundaries, placement, or dependencies.

## Reference Router

| Need | Load |
|---|---|
| Gate 2 C4, Gate 3 illustrations, patterns, hard rules, TRD & artifact calibration | `references/design-gates.md` |
| Pattern catalog / CSV queries | `references/pattern-catalog.md` |
| Pattern categories | [Pattern index](references/patterns/INDEX.md) |
| Modular Monolith & bounded contexts | `references/patterns/modular-architecture.md` |
| Analytical/scientific pipeline stack | `references/dataflow-stack-selection.md` |
| Parallel/distributed compute (provisional) | `references/parallel-compute-selection.md` |
| Distributed storage/sync/CRDT/ledger (provisional) | `references/distributed-integrity-selection.md` |
| C4 Mermaid diagrams | `references/visualization/c4-mermaid-templates.md` |
| ADR writing | `references/adr-templates.md` |
| Tradeoffs / fitness functions | `references/analysis/fitness-functions.md` |
| MCP/JSON-RPC servers | `references/mcp-server-architecture.md` |
| Plugin lifetimes / cleanup / streaming | `references/lifecycle-composition.md` |

DB schema design requires a schema-design capability; distributed ops require an operations capability. If unavailable, mark those decisions unresolved.

## Gate 1 — Scope Check

| Question | Action |
|---|---|
| Existing arch docs? | Read first; audit before rewriting. |
| DB schema needed? | Route to schema-design or mark unresolved. |
| Micro code / class patterns? | Hand off settled boundaries; do not write code. |
| No arch impact? | STOP — skill not needed. |
| Code review? | Independent reviewer; authors never self-validate. |

**Phase & exposure:** State delivery phase (prototype/MVP/production/unknown), exposure (local synthetic/private/public-sensitive), user outcomes, non-goals, and obligations (safety/privacy/data/legal/recovery/contracts). Phase calibrates depth; never waives obligations.

**Multi-level planning:** Author worker → independent reviewer per level (**architecture → structure → slice**). Reviewers receive original sources; lower levels wait for parent approval. No self-review; missing delegation/reviewer = `INCOMPLETE`. Details: [design gates](references/design-gates.md).

## Gates 2–3 & Hard Rules

- **C4 (Gate 2):** Canonical docs use L1–L3 (single/multi-service) or L1–L4 (enterprise); milestone notes skip mandatory L3.
- **Illustrations (Gate 3):** One concern per Mermaid diagram (~10–15 node heuristic); meet canonical minimums.
- **Defaults:** Modular Monolith; Hexagonal where real ports exist; explicit DTOs across real boundaries (no tuples/untyped dicts); server layering (incl. MCP); evidence over aspiration ("Target State"). Full contract: [design gates](references/design-gates.md).

## Workflow Routing

| Scenario | File (`references/workflows/`) |
|---|---|
| Greenfield | `greenfield.md` |
| Brownfield docs (default) | `brownfield.md` |
| Architecture audit | `architecture-audit.md` |
| ADR (consequential, hard-to-reverse) | `adr-writing.md` |
| Migration | `migration.md` |
| Integration / gateway / BFF | `integration.md` |
| Security / STRIDE | `security-review.md` |
| Performance / SLO | `performance-redesign.md` |
| API / contract-first | `api-design.md` |
| Data architecture | `data-architecture.md` |

## Deliverables

- [ ] Human stack/layout receipt precedes design; Gate 1 passed
- [ ] Artifact level calibrated (milestone note / TRD / canonical / migration)
- [ ] C4 & illustration budget met (canonical) or milestone note complete
- [ ] Modular Monolith / bounded contexts & DTO boundaries specified where needed
- [ ] Schema ER/constraints/typed contract present, or marked unresolved
- [ ] ADR only for consequential, hard-to-reverse choices with competing options

Index: [references/INDEX.md](references/INDEX.md).
