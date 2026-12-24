# Greenfield System Design

New system, major subsystem, or domain service with no existing architecture. Record [phase, exposure and obligations](../../SKILL.md#gate-1--scope-check) inline before choosing design depth.

## Phases

1. **Domain & Requirements Discovery:** Lightweight domain discovery/Event Storming. Identify only applicable NFRs (availability, latency, retention) and compliance boundaries driven by declared phase/exposure. Record unknown scale as unknown — never invent a default horizon.
2. **C4 Context & Container Modeling:** For canonical docs, draw C4 L1 (Context) + L2 (Container) via `../visualization/c4-mermaid-templates.md`. For prototypes/milestone notes, use one focused sketch only if interaction is unclear.
3. **Pattern Selection:** Load `../patterns/INDEX.md`, match tags, pick category file. Write an ADR only for consequential, hard-to-reverse choices with competing options (e.g., monolith vs microservices, sync vs async, data store, API protocol).
4. **Architecture Spike:** Time-boxed PoC only for a named riskiest assumption blocking a declared-phase decision. Stop once supported or falsified.
5. **Document & Conditional ADR:** Canonical docs include C4 L1, L2, L3 (if multi-service), data ownership table (`Entity | Owned By | Schema Location | Access Pattern`), API contract strategy, ADRs, and explicit non-goals. Milestone notes use only the applicable subset.

## Pitfalls & Approvers

- **Pitfalls:** Premature microservices (start Modular Monolith); hype-driven tech; under-specified or invented NFRs; unbounded spikes; speculative 2×/10× over-engineering.
- **Approvers:** Canonical: Principal Architect, Eng Director, Security Lead, PM. Prototype/MVP milestone: accountable owner + applicable safety/data owner.
