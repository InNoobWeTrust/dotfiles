# Schema design references

Select the reference for the current schema question.

| Guide | Description |
|---|---|
| [`schema-modeling.md`](schema-modeling.md) | Normalization (1NF–3NF), entity relationships, PK/FK strategies (UUIDv7/ULID vs BigInt) |
| [`indexing-performance.md`](indexing-performance.md) | Index types, composite column ordering, partial indexes, GIN/GiST, and query access patterns |
| [`integrity-constraints.md`](integrity-constraints.md) | Database-level structural constraints (UNIQUE, NOT NULL, FK ON DELETE RESTRICT/CASCADE), selective invariant CHECK usage, and compatibility-safe enum storage guidance |
| [`state-auditing-history.md`](state-auditing-history.md) | Soft deletes vs append-only audit tables vs temporal logging vs CDC outbox |
| [`concurrency-locking.md`](concurrency-locking.md) | Editing a known record vs claiming any eligible row; version checks, row locks and transaction isolation |
| [`migrations-evolution.md`](migrations-evolution.md) | Zero-downtime schema evolution, Expand-Contract pattern, non-blocking DDL |
| [`typed-mapping.md`](typed-mapping.md) | Mapping DB queries/repositories to strongly-typed DTOs (eliminating raw tuples & untyped dicts) |
| [Pattern catalog](pattern-catalog.md) | Bounded searches for schema patterns, decisions and traps. |
