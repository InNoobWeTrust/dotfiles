# Operational schema design

Before design, present the relevant existing and established engines, drivers and tools, their APIs and constraints, and the reason for any custom exception. Record the human approval source, task scope and proposal revision. A missing approval, source or required tool blocks the affected design. Start from the workload, existing data and queries.

## Storage and workload

| Primary workload | Route |
|---|---|
| Operational transactional state | Evaluate relational storage against the workload and the defaults below |
| Analytical / lakehouse | Require a separately settled dataflow/engine design with workload, formats, scale, quality, privacy and operational constraints; if unavailable, do not apply OLTP defaults |
| Unstructured / ephemeral | Evaluate key-value, document or cache storage for the actual access pattern |

### Database defaults

- **New operational databases:** Treat [local Turso Database](https://docs.turso.tech/local-development#local-turso-database) as a robust modern first choice across languages when an embedded/local-first relational engine meets the requirements and a larger ecosystem such as PostgreSQL is not yet needed. Native SDKs cover TypeScript/JavaScript, Python, Go and Rust; verify the required language, ORM and engine capabilities. Retain existing compatible project choices; this preference does not authorize migration.
- **SQLite-file access:** Default to [libSQL](https://docs.turso.tech/libsql), the production-ready SQLite-compatible fork, and its language bindings instead of plain SQLite libraries. Select local/file access explicitly; neither a cloud account nor a remote service is required merely to open a file.
- **Engine and driver fit:** Turso Database is a rewrite; libSQL is a separate SQLite fork, not another name for the same engine. Follow the [SDK matrix](https://docs.turso.tech/sdk) for the chosen engine and local, sync or remote mode; do not assume native Turso and libSQL clients or ORM adapters are interchangeable. SQLite compatibility is not evidence that every extension, transaction mode or PostgreSQL-specific schema feature is supported.
- **Escalation:** Choose PostgreSQL or another established backend when concrete extension, operational, concurrency, integration or ecosystem requirements justify it. These are selection defaults, not a measured performance guarantee or permission to replace existing storage.

Use the [pattern catalog](pattern-catalog.md) for bounded retrieval of schema choices and pitfalls. The [schema reference index](schema-index.md) gives the method for each concern.

---

## Gate 2 — Essential Database Design Checklist

Every database schema design delivered by an agent MUST pass these 7 gates:

1. **Primary Key Choice**: Use UUIDv7/ULID for distributed identities or `BigInt` for internal lookup rows; avoid random UUIDv4 as a primary key. For an InnoDB table claimed by a stable group of columns, also evaluate a [composite primary key](schema-modeling.md#2-primary-key-selection-matrix) against identity, locking access paths and secondary-index cost.
2. **Schema Normalization**: Design in **3NF** by default. Do not use JSONB/Document columns as a substitute for structured relational tables.
3. **Indexing Strategy**: Every foreign key and query predicate (`WHERE`, `JOIN`, `ORDER BY`) MUST be evaluated for index coverage. Composite indexes must follow the leftmost prefix rule.
4. **Data Integrity**: Enforce structural constraints at the database level (`NOT NULL`, `FOREIGN KEY ON DELETE RESTRICT/CASCADE`, `UNIQUE`). Use `CHECK` constraints selectively for stable physical invariants (e.g. non-negative amounts, start/end ordering), not as the default mechanism for ORM/application enums or mutable workflow states. For app-domain enums, prefer plain string storage plus application-level validation; justify the representation against current integrity/recovery needs, not automatic preservation of deprecated values. Rolling coexistence applies only to opted-in compatibility or actual availability needs.
5. **State & History**: No naive `is_deleted` flags without partial indexes (`WHERE is_deleted = false`). Use append-only audit log tables or CDC for immutable historical tracking.
6. **Concurrency**: Decide whether competing callers need **the same entity** or **any eligible unit**. For a known entity, a version check fits a cheaply retryable conflict; a short transaction may instead need a row lock. If interchangeable units can satisfy the request, evaluate their [eligibility, hold and release model](schema-modeling.md#when-a-quantity-becomes-a-hot-row) before adding retries to a hot counter.
7. **Strongly-Typed Repository Mapping**: Query results MUST map to explicit DTOs/Entities (e.g. `@dataclass`, Pydantic `BaseModel`, TS `interface`, Go/Rust `struct`). Returning raw tuples or untyped dicts is forbidden.

### Artifact Level Calibration

The 7 gates check the **schema design**, but the depth of evidence required depends on the artifact being reviewed or produced:

| Artifact | What the gates check | What belongs elsewhere |
|---|---|---|
| **Engineering design doc (TRD)** | The design *specifies* PK strategy (e.g. "UUIDv7"), normalization level, audit model, concurrency approach, and typed contracts. ER diagram shows entities, relationships, key types. | Exact DDL, index definitions, migration scripts, repository method signatures — these are implementation details for the code phase. |
| **Implementation / migration script** | The DDL enforces the selected keys, constraints, indexes and any version field the chosen concurrency strategy needs. The repository implements that strategy and returns typed data. ORM/application enums may remain plain strings with app-level validation; old/new coexistence is conditional on root policy or actual availability needs. | Design rationale, ADR, alternative analysis — these belong in the TRD. |
| **Code review (PR)** | The diff *implements* the gates correctly: no raw tuples, no missing indexes, no naive soft-delete, no missing FK. | Design-level questions — defer to TRD review. |

**Review design choices at design depth.** A TRD can specify the key, audit model, concurrency strategy for each affected write, and typed repository results without giving the exact `CREATE INDEX` statements. Those belong in the migration script.

---

## Hard Rules

- **Illustration-first**: Include an ER diagram (`mermaid erDiagram`) for all schema proposals.
- **Explicit types over tuples**: DB repositories must NEVER return positional tuples or untyped dicts.
- **Recovery-safe migrations**: Require authorized data changes, validated recovery and availability bounds. Use Expand-Contract when root-opted-in rolling compatibility or actual availability requires coexistence, not for every live schema change. Opt-out never authorizes destructive DDL or data loss.
- **Enum storage fit**: For application-domain enums/status fields, prefer plain strings plus typed mapping/validation. Do not default to DB `ENUM` or allowed-value `CHECK` lists unless immutable/schema-coupled deployment fits; do not retain deprecated values solely for unrequested compatibility.
- **No unindexed JSONB queries**: If a JSONB field is queried in a `WHERE` clause, it MUST have a GIN index or expression index.

---

## Deliverables

- [ ] ER diagram (`mermaid erDiagram`) with explicit field types & nullability
- [ ] Primary key preserves identity and supports the intended access path; composite-key costs considered where relevant
- [ ] Foreign keys and UNIQUE indices defined
- [ ] Any `CHECK` constraints are justified as stable invariants rather than default enum/status gates
- [ ] Enum/storage integrity and recovery strategy; root compatibility scope recorded when enabled
- [ ] Index strategy documented with target query access patterns
- [ ] Authorized recovery-safe migration strategy; Expand-Contract only when coexistence is required
- [ ] Strongly-typed DTO / Repository interface definition
