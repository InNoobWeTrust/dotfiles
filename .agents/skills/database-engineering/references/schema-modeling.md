# Database Schema Modeling & Normalization

## 1. Normalization (1NF–3NF)
OLTP relational models must follow **3NF** unless benchmarking justifies denormalization.

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : referenced_in
```

- **1NF:** Atomic columns (no CSV strings, lists, or array blobs replacing FKs).
- **2NF:** Non-key columns depend on the *entire* PK (no partial deps on composite PKs).
- **3NF:** No transitive deps (non-key columns depend *only* on the PK).

### When a Quantity Becomes a Hot Row
Keep a single quantity row if conditional updates already meet load. When interchangeable units must be held across a round trip (e.g., payment), separate:
- **Stock ledger:** authoritative owned qty (only completed **claim** deducts sale).
- **Available unit rows:** bounded subset ready to reserve (counting them ≠ stocktake).
- **Outstanding holds:** temporary buyer rights; claim consumes hold + deducts ledger together; release/expiry ends right without sale.

Race check (claim vs. expiry): only one terminal transition wins; retries never double-deduct or double-release. Pooled units + active holds ≤ ledger stock (refill preserves invariant). See [reserving any eligible unit](concurrency-locking.md#reserving-any-eligible-unit).

## 2. Primary Key Selection Matrix

| PK Type | Use Case | Pros | Risks |
|---|---|---|---|
| **UUIDv7** (default) | Distributed, public APIs, multi-tenant | Time-sortable, global, index-friendly | 16 bytes |
| **ULID** | Public APIs needing lex sort | 128-bit, URL-safe, time-ordered | Needs extension or `binary(16)` |
| **BigInt Auto-Inc** | Internal lookups/dimensions | 8 bytes, fast joins | Enumerable; poor multi-region writes |
| **Composite PK** | InnoDB units claimed by stable partition `(tenant, item, location, unit_id)` | Locking lookup hits clustered index directly | Wider secondary entries ([locking reads](indexing-performance.md#locking-reads-in-innodb)) |
| **UUIDv4 (random)** | **FORBIDDEN as PK** | — | Severe B-tree fragmentation/page thrashing |

## 3. Foreign Key Hygiene
- **Index every FK** (prevents full scans on `JOIN` and parent `DELETE`).
- **Explicit `ON DELETE`:** `RESTRICT`/`NO ACTION` default; `CASCADE` only for weak dependent children; `SET NULL` only when genuinely optional.

## 4. Anti-Patterns
- **JSONB dumping:** Reserve JSONB for dynamic, unsearchable tenant/3rd-party metadata.
- **Polymorphic FKs:** Avoid `parent_id` + `parent_type` for live relations (use concrete junction tables or exclusive FKs + `CHECK`).
- **Exception — Append-only audit tables:** Polymorphic `target_id` (UUID) + `target_type` with no live FK is standard for cross-entity audit logs (immutable snapshots; see [state & audit history](state-auditing-history.md) §2).
