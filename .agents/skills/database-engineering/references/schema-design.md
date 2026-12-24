# Operational Schema Design

Before design, present existing/established engines, drivers, and tools, their APIs/constraints, and reasons for any custom exception. Record human approval source, task scope, and proposal revision (missing approval/source/tool blocks affected design). Start from workload, existing data, and queries.

## Storage & Workload

- **Operational transactional (OLTP):** Evaluate relational storage below.
- **Analytical / lakehouse:** Require a separately settled dataflow/engine design (workload, formats, scale, quality, privacy, ops); never apply OLTP defaults.
- **Unstructured / ephemeral:** Evaluate KV, document, or cache for actual access pattern.

### Database Defaults
- **New operational DBs:** [Local Turso Database](https://docs.turso.tech/local-development#local-turso-database) is a strong embedded/local-first default across TS/JS, Python, Go, Rust when PostgreSQL isn't yet needed (keep existing compatible choices; no implied migration).
- **SQLite-file access:** Default to [libSQL](https://docs.turso.tech/libsql) over plain SQLite libs (local/file mode needs no cloud account).
- **Engine/driver fit:** Turso Database (rewrite) ≠ libSQL (SQLite fork). Check [SDK matrix](https://docs.turso.tech/sdk) for engine + local/sync/remote mode; don't assume clients/ORM adapters are interchangeable or every PG feature works.
- **Escalation:** Use PostgreSQL or another established backend when concrete extension, concurrency, ops, integration, or ecosystem requirements justify it.

Use [pattern catalog](pattern-catalog.md) and [schema reference index](schema-index.md).

## Gate 2 — 7 Essential Design Gates

1. **Primary key:** UUIDv7/ULID (distributed) or `BigInt` (internal lookups); **never** random UUIDv4 as PK. For InnoDB claimed by stable group columns, also evaluate a [composite PK](schema-modeling.md#2-primary-key-selection-matrix).
2. **Normalization:** **3NF** by default; don't substitute JSONB/Document columns for relational tables.
3. **Indexing:** Evaluate every FK and `WHERE`/`JOIN`/`ORDER BY` predicate for index coverage; composite indexes follow leftmost prefix rule.
4. **Data integrity:** DB-level `NOT NULL`, `FOREIGN KEY ON DELETE RESTRICT/CASCADE`, `UNIQUE`. Use `CHECK` selectively for stable physical invariants (non-negative amounts, start/end order), not default app/ORM enums. Prefer plain string + app validation for mutable enums.
5. **State & history:** No naive `is_deleted` flags without partial indexes (`WHERE is_deleted = false`). Use append-only audit logs or CDC for immutable history.
6. **Concurrency:** Same entity (version check or short row lock) vs. [any eligible unit](schema-modeling.md#when-a-quantity-becomes-a-hot-row) (eligibility, hold, release model).
7. **Typed mapping:** Map results to explicit DTOs/Entities (`@dataclass`, Pydantic `BaseModel`, TS `interface`, Go/Rust `struct`); never return raw tuples/untyped dicts.

### Artifact-Level Calibration
- **TRD:** Specifies PK strategy, normalization, audit model, concurrency approach, typed contracts, and ER diagram (exact DDL/indexes belong in migrations).
- **Migration / implementation:** DDL enforces keys, constraints, indexes, and version fields; repo returns typed data.
- **PR review:** Verifies diff implements gates (no raw tuples, missing indexes, naive soft-delete, or missing FK); defer design debates to TRD review.

## Hard Rules
- **Illustration-first:** Include `mermaid erDiagram` for all schema proposals.
- **Explicit types over tuples:** Never return positional tuples or untyped dicts.
- **Recovery-safe migrations:** Authorized data changes, validated recovery, availability bounds. Use Expand-Contract only when rolling compatibility or availability requires coexistence (opt-out never authorizes destructive DDL/data loss).
- **Enum storage fit:** Plain strings + typed mapping/validation by default (no DB `ENUM` / `CHECK` lists unless immutable/schema-coupled).
- **No unindexed JSONB queries:** JSONB columns in `WHERE` need a GIN or expression index.

## Deliverables
- [ ] `mermaid erDiagram` with field types & nullability
- [ ] PK preserving identity & access path (composite-key costs checked where relevant)
- [ ] FKs, `UNIQUE` indices, and justified `CHECK` invariants
- [ ] Enum/storage integrity & recovery strategy (root compat scope if enabled)
- [ ] Index strategy tied to query patterns
- [ ] Recovery-safe migration strategy (Expand-Contract only if coexistence required)
- [ ] Strongly-typed DTO / repository interface
