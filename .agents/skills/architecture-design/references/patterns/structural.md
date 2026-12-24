# Structural Patterns

Search tags with `rg`.

### Microservices
<!-- tags: microservices, distributed, domain-driven-design, decoupling, service-oriented -->
`Client → API Gateway → Service A (DB A) / Service B (DB B)`.
- **Use when:** Independent team scaling, distinct domain boundaries, HA isolation. **Skip:** Small teams, early stage, fluid domains.
- **Tradeoffs:** Independent deploy/scale vs network latency & ops cost. **Key decision:** Bounded contexts minimizing sync cross-service calls.

### Monolith
<!-- tags: monolith, single-deployment, simple, unified-codebase -->
`UI → Monolithic App → DB`.
- **Use when:** Early stage, small team, simple domain, fast iteration. **Skip:** Conflicting scaling or autonomous multi-team deploys.
- **Tradeoffs:** Simple test/deploy vs single failure domain. **Key decision:** Internal modularity to prevent spaghetti.

### Modular Monolith
<!-- tags: modular-monolith, monolith, modules, isolation, clean-boundaries -->
`Router → Module A (Public API → Schema A) / Module B (Public API → Schema B) inside shared DB`.
- **Use when:** Single-deploy efficiency needed with domain complexity requiring separation. **Skip:** Distinct physical scaling or polyglot runtimes required.
- **Tradeoffs:** Low ops cost + strict boundaries vs shared runtime failure domain. **Key decision:** Explicit public APIs & isolated schemas.

### Hexagonal Architecture
<!-- tags: hexagonal-architecture, ports-and-adapters, ddd, decoupling, testability -->
`HTTP Adapter → Inbound Port → Core Domain → Outbound Port → DB Adapter`.
- **Use when:** Domain logic must be isolated from frameworks/DBs/APIs. **Skip:** Simple CRUD where abstraction adds boilerplate.
- **Tradeoffs:** Testability & framework independence vs extra interfaces/mapping.

### Clean / Onion Architecture
<!-- tags: clean-architecture, onion-architecture, dependency-rule, entities, use-cases, ddd -->
`UI/DB/Infra → Use Cases / App Services → Domain Services → Entities (Core)`.
- **Use when:** Complex enterprise business rules requiring strict framework independence. **Skip:** Rapid prototypes or thin CRUD.
- **Tradeoffs:** Tech-independent core vs boilerplate/mapping/learning curve. **Key decision:** Dependencies point inward only.

### Layered (N-Tier)
<!-- tags: layered, n-tier, tier, traditional, presentation-layer -->
`Presentation → Business → Data Access → DB`.
- **Use when:** Traditional web/enterprise apps with clear separation. **Skip:** Complex domains where layers become pass-through boilerplate.
- **Tradeoffs:** Familiar vs tight layer coupling. **Key decision:** Open vs closed layers.

### Plugin (Microkernel)
<!-- tags: plugin, microkernel, extensibility, core-engine, dynamic-loading -->
`Plugins → Registry API → Core Engine`.
- **Use when:** Third-party or runtime extensions needed. **Skip:** Static, known feature set.
- **Tradeoffs:** Dynamic extensibility vs plugin lifecycle & API stability complexity. **Key decision:** Stable interface & isolation contract.
