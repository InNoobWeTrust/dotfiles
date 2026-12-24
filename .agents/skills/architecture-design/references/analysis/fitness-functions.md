# Architecture Analysis & Fitness Functions

Objective, continuous mechanisms to measure architectural integrity and evaluate tradeoffs.

## 1. Fitness Functions

| Dimension | Options | Example |
|---|---|---|
| Scope | Atomic vs Holistic | ArchUnit (atomic) vs Load Test + APM (holistic) |
| Execution | Automated vs Manual | GitHub Actions vs ARB review |
| Context | Static vs Dynamic | Complexity limit vs 14-day p95 latency |
| Trigger | Commit / Build / Runtime | Pre-commit hook / CI / Chaos test |

Enforce layer isolation and API rules automatically:
- **Java (ArchUnit):** `noClasses().that().resideInAPackage("..domain..").should().dependOnClassesIn("..infrastructure..")`.
- **JS/TS (Dependency-Cruiser):** forbid `from: "^src/domain"` → `to: "^src/infrastructure"`.
- **OpenAPI (Spectral):** validate RFC 7807 `ProblemDetails` on `4xx`/`5xx` schemas.

## 2. ATAM (Tradeoff Analysis)

`Business Drivers → Architectural Approaches → Quality Utility Tree → Scenario Analysis → Risks / Non-Risks / Tradeoff Points`.
- **Sensitivity point:** affects one quality attribute (e.g., cipher choice → security).
- **Tradeoff point:** opposes two attributes (e.g., encryption proxy → +security, −latency).

## 3. Anti-Patterns & Mitigations

| Anti-Pattern | Symptoms | Mitigation |
|---|---|---|
| Big Ball of Mud | No boundaries, tight coupling, global state | ArchUnit / Dependency-Cruiser + Modular Monolith |
| Golden Hammer | Familiar tech forced everywhere | ADR evaluating ≥ 3 alternatives |
| Cargo Cult | Copying hyperscaler stack | Match current scale (KISS/YAGNI) |
| Resume-Driven Dev | Bleeding-edge tools without need | Production readiness checklist |
| Ivory Tower | Specs detached from code | Architects code 20%+ & review PRs |
| Analysis Paralysis | Overthinking reversible choices | Two-way door heuristic (decide at ~70% info) |

## 4. Systems Thinking & Uncertainty

- **Stocks, flows, delays:** Track accumulating stocks (queues, caches, tech debt), reinforcing (`+`) vs balancing (`-`) loops (retry storms, rework spirals), and delays that cause autoscaler/retry overshoot.
- **Leverage points:** Rules/contracts, information flows, ownership boundaries, and system goals beat tuning numeric parameters (timeouts, pool sizes).
- **Outside view & 3-scenario optionality:** Anchor estimates in reference-class outcomes. Test topologies across **Favorable / Base / Adverse** scenarios; prefer survivable two-way-door moves with observable early warnings.
