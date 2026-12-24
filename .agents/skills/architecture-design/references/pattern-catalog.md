# Architecture Pattern Catalog & Search Guide

Queryable architecture pattern database, decision trees, and anti-pattern guardrails.

## 1. Skill Boundary Matrix

| Concern | Owner | Scope |
|---|---|---|
| Presentation & source layout | `architecture-design` | MVC, MVVM, MVP, VIPER, feature placement |
| Macro / System Topology (C4 L1–L3) | `architecture-design` | Hexagonal, Modular Monolith, Microservices, CQRS, Event Sourcing, Outbox, Sagas, Strangler Fig, Gateway, BFF, ACL |
| Storage & Schema | Schema-design | PK strategies, 1NF–3NF, indexes, constraints, safe migrations, audits |
| Data Access & Sessions | Data-access | Unit of work, repository/session lifecycle, parameterized SQL, idempotency |
| Code Craft (C4 L4) | Implementation | Function/class/struct patterns, types, local concurrency, idioms |

## 2. Query Contract

Query CSVs under this skill's `assets/` using any authorized BM25 or CSV-aware tool (`sqlite3`, DuckDB, Nushell, BM25 CLI, or configured MCP). Inspect header first; retrieve a few matching rows with IDs/locators; check exclusions/trade-offs (relevance ≠ approval). Never load entire CSV files, install tools, upload catalogs, or modify source CSVs. Keep temp indexes disposable.

| Domain | Asset CSV | Purpose |
|---|---|---|
| Patterns | [architecture.csv](../assets/architecture.csv) | System topologies, feature org, presentation patterns |
| Decisions | `architecture-reasoning.csv` | Operational requirements → candidate architectures |
| Traps | `architecture-traps.csv` | Macro anti-patterns (distributed monolith, 2PC, shared domain bags) |

## 3. Offline Quick Reference

### Choosing a source layout

Inspect project structure rules, framework file discovery, and a comparable feature. Recommend the convention letting a maintainer predict the next change's home, citing the exemplar/rule and showing one representative change with paths/responsibilities.

- **UI:** Query `architecture.csv` for `paradigm=Presentation` (MVC, MVVM, MVP, VIPER — adapted from [Rails](https://guides.rubyonrails.org/getting_started.html#crud-actions), [.NET MAUI](https://learn.microsoft.com/en-us/dotnet/architecture/maui/mvvm), [GWT](https://www.gwtproject.org/articles/mvp-architecture.html), [VIPER](https://www.objc.io/issues/13-architecture/viper/)).
- **Headless service / CLI / library:** Start with feature/capability placement when open (e.g., Go CLI: `cmd/invoice/main.go` calling `internal/invoice/total.go`). Single-file utilities stay in one file.

### System and feature patterns

- `arch-vsa` **Vertical Slice** (co-locate feature handlers/DTOs/queries) · `arch-hex` **Hexagonal / Ports & Adapters** (isolate domain from infra) · `arch-mod-mono` **Modular Monolith** (bounded contexts, single deployable, strict public API) · `arch-clean` **Clean / Onion** (domain-centric inversion) · `arch-microservices` **Microservices** (autonomous deployables, private DBs) · `arch-event-driven` **Event-Driven Pub/Sub** · `arch-cqrs` **CQRS** (separate read/write models) · `arch-event-sourcing` **Event Sourcing** (immutable event log) · `arch-outbox` **Transactional Outbox** (atomic DB + publish) · `arch-saga-orch` **Saga (Orchestrated)** · `arch-saga-choreo` **Saga (Choreographed)** · `arch-strangler` **Strangler Fig** (incremental legacy migration) · `arch-api-gateway` **API Gateway / BFF** · `arch-acl` **Anti-Corruption Layer**.
