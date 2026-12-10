# Application access references

Select the reference for the current adapter operation.

| Reference | When to load |
|---|---|
| [capability-contract.md](capability-contract.md) | Phase 1 — before any data-access implementation; missing-capability protocol |
| [unit-of-work-and-state-lifecycle.md](unit-of-work-and-state-lifecycle.md) | Designing UoW boundaries; session state machine; entity lifecycle |
| [write-contracts-idempotency-and-concurrency.md](write-contracts-idempotency-and-concurrency.md) | Any write path — idempotency, conflicting edits to one record, or claims on interchangeable rows |
| [facade-guides.md](facade-guides.md) | Pattern identification (Phase 2) — load the section matching the project facade |
| [raw-sql-bulk-and-native-operations.md](raw-sql-bulk-and-native-operations.md) | Raw SQL queries, bulk INSERT/UPDATE, native driver operations |
| [testing-and-extensions.md](testing-and-extensions.md) | Writing tests for data-access adapters; optional extension patterns |
| [hsql-inspection.md](hsql-inspection.md) | Preferred CLI tool: catalog exploration, schema inspection, headless query verification |
