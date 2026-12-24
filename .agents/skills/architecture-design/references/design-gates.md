# Architecture Design Gates, Pattern Rules & Calibration

Detailed gate criteria extracted from `SKILL.md`. Read the section relevant to the current artifact or decision.

## Multi-Level Planning Contract

For non-trivial or multi-level work, do not author and approve consequential design alone. Run level-by-level:
1. **Architecture boundaries** (contexts, trust boundaries, data ownership, contracts)
2. **Structure** (module placement, layers, public surfaces, dependency edges)
3. **Slices** (bounded implementation units and observable checks)

Each level uses a **separate author worker** and a **separate independent reviewer** (no self-review). Give reviewers the original sources and acceptance criteria. Do not start a lower level before its parent passes and is approved. If delegation or an independent reviewer is unavailable, mark the level `INCOMPLETE`; do not proceed solo.

## Gate 2 — C4 Level Calibration & Modular Boundaries

Gate 1 phase/exposure calibrates this table. Canonical architecture docs still follow the table; a prototype or MVP milestone note does not trigger mandatory canonical C4 L3 unless a canonical architecture artifact is actually required. Project size alone does not establish production maturity.

```mermaid
graph LR
    A["Project Size"] --> B{Complexity?}
    B -->|"Single service / Monolith"| C["L1-3: Context + Container + Component (Modular Monolith)"]
    B -->|"Multi-service"| D["L1-3: + Component boundaries per service"]
    B -->|"Enterprise"| E["L1-4: + Code for critical domain models"]
```

| Project Size | Default C4 Depth (canonical docs) | Mandate |
|---|---|---|
| Single service / monolith | Level 1–3 (Context + Container + Component) | Mandatory C4 L3: Modular Monolith bounded contexts & public module APIs |
| Multi-service / microservices | Level 1–3 (+ Component per service) | Component boundaries & inter-service contract DTOs per deployable |
| Enterprise / platform | Level 1–4 (all levels) | Enterprise domain contexts, trust boundaries & data ownership |

## Gate 3 — Illustration Budget & Diagram Scoping

Canonical architecture docs that are walls of text fail. Minimum diagrams:

| Artifact | Minimum Illustrations |
|---|---|
| Architecture overview | 1× system context + 1× container + 1× component/bounded context |
| Migration plan | 1× current state + 1× target state + 1× transition sequence |
| Data & Schema architecture | 1× component data flow + 1× ER diagram (schema-specific decisions need schema-design contract) |
| Security review | 1× trust boundary diagram (STRIDE overlay) |
| ADR | 1× options comparison diagram (optional) |

**One concern per diagram:** A diagram covers one of system context, container boundaries, component internals, data flow, deployment topology, sequence/interaction, or decision tree — never multiple at once.
- **Scannable heuristic (~10–15 nodes):** Approaching ~10–15 nodes signals checking for mixed concerns (heuristic, not hard cap).
- **Split dense/multi-concern diagrams:** Replace one overloaded diagram with focused sub-diagrams plus an overview-first orientation naming/linking each.
- **Anti-patterns:** mixing runtime data flow with static ownership; sequence diagrams with deployment swim-lanes; C4 component nodes overloaded with data schema details (use ER diagram).

## Pattern Selection (Modular Monolith Default)

1. Default to **Modular Monolith** with DDD Bounded Contexts (`references/patterns/modular-architecture.md`) before breaking into premature microservices.
2. Load [Pattern index](patterns/INDEX.md) to explore categories.
3. Query the architecture CSV catalog with BM25 search or CSV-aware query tooling per [pattern catalog](pattern-catalog.md). Retrieve bounded candidates and check constraints; do not load entire CSV files.
4. Enforce **Hexagonal Architecture (Ports & Adapters)** where a real domain component/port boundary exists — domain logic must not depend on databases, HTTP frameworks, or third-party SDKs. Do not invent ports/adapters in a throwaway/local prototype with no real boundary.
5. Enforce **Explicit Contract DTOs** across real component interfaces and module boundaries — positional tuples and untyped dicts across those boundaries are forbidden. Local prototypes with no such boundary need no invented DTO layer.

## Hard Rules

- **Modular Monolith default:** In-process bounded contexts with explicit interfaces over premature microservices.
- **Mandatory Component Breakdown (C4 L3):** Canonical docs must not leave a single service as a black box.
- **Illustration-first (canonical docs):** Every canonical section has at least one Mermaid diagram; milestone notes use the lighter rule below.
- **Explicit types over tuples:** Inter-component interfaces use explicit DTO types.
- **Server layering:** Keep bootstrap/transport, routing, endpoints, middleware, contracts, and streaming channels separate (including MCP servers). Protocol ceremony stays at the boundary.
- **Evidence over aspiration:** Document what IS; label aspirational targets "Target State".
- **Locked Plan Core Parts:** Settle scope and approved behavior clearly; settle concrete code interfaces/file boundaries only where real consumer/handoff coordination needs them. Use separate phase files only for independently delegated/resumable units.
- **Informed alignment:** Before asking non-trivial choices, reconcile request with source/constraints; separate outcome from mechanism, check consumers, compare options/consequences, state unknowns/disconfirming evidence. Ask only unresolved questions.

## Technical Specifications (TRD)

A TRD/spec request is a design assignment, not implementation authority. Start from requested outcome, existing evidence, and constraints; do not invent requirements if product intent is unresolved.

- **Constraints & options:** current state, intended change, scope/non-goals, limits, alternatives, trade-offs, why proposed approach fits; ADRs for consequential hard-to-reverse choices.
- **Boundaries & contracts:** component responsibilities, data ownership/invariants, caller-visible inputs/outputs/errors/compatibility. No manufactured file trees or DTO lists for unspecified helpers.
- **Operational quality:** measurable performance/capacity/reliability targets with workload/conditions, observability, failure propagation, recovery, migration/rollback. Unknown targets stay open.
- **Security & privacy:** trust/privilege boundaries, sensitive data/retention, validation, secrets/config, dependency trust, fail-open/fail-closed. Explain inapplicable items; request separate security assessment when material.
- **Verification & unresolved decisions:** how contracts/targets are checked, missing evidence, owner for blocking choices. Escalate hard-to-enumerate failure modes to formal verification.

Deliver a narrow engineering note unless a formal TRD is requested. Stop affected design on contradictory constraints or missing consequential consumer decisions. Do not attach an automatic implementation plan or phase files. Spec completion proves neither implementation nor runtime quality.

## Artifact Level Calibration

| Artifact | Required | Out of scope |
|---|---|---|
| **Canonical architecture doc** | Full C4 L1–L3, complete illustration budget, all hard rules | Implementation DDL, code, migration scripts |
| **Milestone architecture note** | Touched boundaries, contracts, invariants, data ownership, failure behavior, one-step runway; 1 diagram only when interaction is unclear | Canonical C4 completeness, unaffected topology, speculative future architecture |
| **Subsystem TRD** | Component diagrams for subsystem scope, ER if schema involved, proportionate contracts, dependency direction, ADR only for consequential hard-to-reverse choice | Full C4 L1/container (reference canonical doc), exact port interfaces, migration DDL |
| **Delivery spec / migration plan** | Current + target + transition-sequence diagrams, proportionate contracts, phase sequence, exit criteria, rollback guidance | Design rationale, component diagrams (defer to TRD) |
| **Code review (PR)** | Dependency direction, typed interfaces, no black-box components | Design-level questions (defer to TRD review) |

Do not fail a subsystem TRD for omitting C4 L1 when a canonical architecture doc already covers it.

## Milestone Architecture Note

Use when architecture is touched during active delivery without justifying a full TRD:
1. **Touched boundaries & contracts** — callers, owners, compatibility expectations.
2. **Invariants & data ownership** — what must stay true, owner of each changed datum.
3. **Failure behavior** — expected failures, propagation/recovery, fail-open/fail-closed.
4. **One-step evolutionary runway** — next credible seam, without prebuilding it.

Add one focused diagram only when prose leaves interaction unclear. High-risk security, data, migration, rollback, and recovery requirements always remain in force.
