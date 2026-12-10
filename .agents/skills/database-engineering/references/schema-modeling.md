# Database Schema Modeling & Normalization

## 1. Normalization Rules (1NF – 3NF)

Every OLTP relational model MUST adhere to 3NF unless explicit performance benchmarking justifies denormalization.

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : referenced_in
```

### Normal Forms Checklist
- **1NF (First Normal Form)**: Atomic values per column. No comma-separated strings, raw lists, or array blobs in place of standard foreign keys.
- **2NF (Second Normal Form)**: All non-key attributes must depend on the *entire* primary key (no partial dependencies on composite keys).
- **3NF (Third Normal Form)**: No transitive dependencies (non-key attributes must depend ONLY on the primary key, not on other non-key attributes).

### When a quantity becomes a hot row

Start with the caller’s entitlement. A named seat cannot be replaced without consent; a request for any two resources in an eligible region can use two different IDs. A global count says nothing about that region. Keep a single quantity row if its conditional updates already meet the workload. A directly stored work queue usually needs only a ready-to-claimed transition.

**Worked example — inventory held during payment.** Here the authoritative balance, the fast selection and the temporary right are different state:

| State | What a change means |
|---|---|
| Stock ledger | Quantity owned at the item/location. In this model only a completed **claim** deducts a sale. |
| Available unit rows | A bounded subset of unheld stock that can be reserved now. A reserve moves eligible units into holds in one transaction. Counting these rows is not a stocktake. |
| Outstanding holds | Temporary rights belonging to a buyer. After payment, claim consumes the active hold and deducts the ledger together. Release or expiry ends the right without a sale. |

Check a claim racing expiry: only one terminal transition may win; retrying either must not deduct stock or release it twice. On a fixture with no other stock movements, pooled units plus active holds may be **less** than ledger stock because the pool is capped, but must never exceed it for that item/location. Refill must preserve that inequality. See [reserving any eligible unit](concurrency-locking.md#reserving-any-eligible-unit) for the locking and shortfall checks.

---

## 2. Primary Key Selection Matrix

| Primary Key Type | Use Case | Benefits | Drawbacks / Risks |
|---|---|---|---|
| **UUIDv7** (Recommended Default) | Distributed systems, public API IDs, multi-tenant DBs | Time-sortable, globally unique, index-friendly (preserves B-tree page locality), safe for public APIs | 16-byte storage (larger than 8-byte INT) |
| **ULID** | Public APIs, microservices requiring lexicographical sorting | 128-bit, URL-safe, time-ordered | Requires custom database type extension or binary(16) |
| **BigInt Auto-Increment** | Internal lookup tables, dimension tables, sequence-heavy DBs | Compact 8-byte storage, fast joins | Exposes sequence enumeration / table volume in APIs; bad for multi-region writes |
| **Composite primary key** | Eligible units claimed by a stable partition such as `(tenant, item, location, unit_id)` | In InnoDB a locking lookup may reach eligible rows directly in the clustered index | Preserve identity and uniqueness; a wider PK enlarges secondary entries. Compare the [actual locking access paths](indexing-performance.md#locking-reads-in-innodb). |
| **UUIDv4 (Random)** | **FORBIDDEN AS PK** | None for PKs | Causes massive B-tree index fragmentation and page thrashing under heavy write load |

---

## 3. Foreign Key Hygiene

- **Always Index Foreign Keys**: Every FK column MUST have an index to prevent full table scans during `JOIN` queries and `DELETE` parent table checks.
- **Explicit `ON DELETE` Policies**:
  - Use `ON DELETE RESTRICT` or `NO ACTION` by default to prevent accidental cascade deletions.
  - Use `ON DELETE CASCADE` only for weak dependent child entities (e.g. `order_items` belonging to `orders`).
  - Use `ON DELETE SET NULL` only when a reference is genuinely optional.

---

## 4. Anti-Patterns to Avoid

- **JSONB Dumping**: Avoid replacing relational schema tables with a single `data JSONB` column. JSONB is reserved for dynamic, unsearchable tenant/third-party metadata.
- **Polymorphic Foreign Keys**: Avoid `parent_id` + `parent_type` columns for live business relationships. Use concrete junction tables or exclusive foreign keys with `CHECK` constraints instead.
- **Exception — Append-Only Audit Tables**: A single `audit_log` table that records changes across many entity types MAY use a polymorphic `target_id` (UUID) + `target_type` (discriminator string) with no DB-level FK constraint. This is the standard pattern for cross-entity audit logs because: (a) splitting into per-entity audit tables fragments the timeline, (b) N nullable FK columns is sparse and error-prone, and (c) audit rows are immutable historical snapshots — referential integrity is enforced by the audit writer, not by live FK constraints. See [state and audit history](state-auditing-history.md) §2 for the full pattern.
