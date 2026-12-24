# Code Craft Pattern Catalog & Guide

Ground code patterns in verified engineering blueprints and anti-pattern guardrails.

## 1. Skill Boundary Matrix

| Concern Level | Owner | Scope |
|---|---|---|
| Macro / System Topology (C4 L1–L3) | Architecture-design | Hexagonal, Modular Monolith, Microservices, CQRS, Outbox, Sagas, Gateway, ACL |
| Storage & Schema | Schema-design | Keys, normalization, indexing, constraints, safe migrations, audit tables |
| Data Access & Sessions | Data-access | Unit of work, repository/session lifecycle, parameterized SQL, sync/idempotency |
| Code Craft (C4 L4) | `code-craft` | Function/class/struct patterns, types, local concurrency, idioms, model traps |

## 2. Query Contract

Optionally query for blueprints, trade-offs, or traps; the simplest direct implementation remains valid.

### Querying the Catalog

Query the CSVs under this skill's `assets/` directory using any authorized BM25 or CSV-aware tool (`sqlite3`, DuckDB, Nushell, BM25 CLI, or configured MCP). Inspect the CSV header first; retrieve a few matching rows with IDs and source locators. Never load entire CSV files into context, install tools, upload catalogs, or mutate source CSVs. Keep temporary DBs/indexes disposable.

## 3. Code-Craft Domains

| Domain | Asset CSV | Use When |
|---|---|---|
| Code Patterns | `design-patterns.csv` | Result, Typestate, Functional Options, Builder, Strategy, Specification, Value Object, Discriminated Union, Constructor DI |
| Concurrency & Resilience | `resilience.csv` | Retries, rate limits, worker pools, TaskGroup, deadline propagation |
| Stacks | `stacks.csv` | Idiomatic blueprints for Go, Rust, Python, TypeScript, C#, Java |
| Model Traps | `model-traps.csv` | Observable defects: over-abstraction, god files, buckets, cross-feature reach, lost error context, class bloat |
| Structure Gates | `structure-gates.csv` | Stack-specific linters & thresholds for complexity, length, boundaries, duplication, dead code, ratchets |
| Decisions | `code-reasoning.csv` | Concrete trade-offs (exceptions vs Result, typestate vs flags, closures vs ABCs, adapters) |

## 4. Offline Quick Reference

Use only if querying is unavailable (state retrieval limitation; never load entire CSVs):

- **Patterns:** `pat-result` (Result/Railway), `pat-typestate` (compile-time states), `pat-functional-options` (variadic `WithOption`), `pat-builder` (type-safe construction), `pat-specification` (composable predicates), `pat-value-object` (branded primitives), `pat-strategy` (closures/protocols), `pat-decorator` (middleware chain), `pat-discriminated-union` (exhaustive tagged union), `pat-constructor-di` (explicit DI).
- **Concurrency:** `concur-worker-pool` (bounded pool + graceful drain), `concur-task-group` (structured concurrency), `concur-git-lockfile` (`O_CREAT|O_EXCL` + temp `.lock` + atomic `rename`, see [lock-patterns.md](lock-patterns.md)), `concur-exponential-backoff` (`min(max, base*2^attempt)*rand()`), `concur-circuit-breaker` (3-state fail-fast), `concur-deadline-propagation` (propagate `ctx.Done()`).
- **Traps:** Avoid generic ABCs/monads for simple functions; never swallow exceptions to `None`; prefer interfaces/functions over redundant TS classes; avoid Python mutable defaults; validate at external boundaries; wrap Go errors with `%w`; avoid channels for basic mutexes; don't blindly `.clone()` in Rust.
