# Indexing Strategy & Query Performance

## 1. Index Selection & Leftmost Prefix Rule

Indexes are written to serve specific query patterns. Never add indexes randomly.

```mermaid
graph TD
    Query["Target Query Pattern"] --> Check{Predicate?}
    Check -->|"Equality (tenant_id = X)"| Left["Column 1 in Composite Index"]
    Check -->|"Range / Sort (created_at > Y)"| Right["Column 2 in Composite Index"]
```

### Composite Index Column Order
For queries matching multiple columns (`WHERE tenant_id = 'abc' AND status = 'ACTIVE' ORDER BY created_at DESC`):
1. **Equality Columns First**: Put exact match columns (`tenant_id`, `status`) at the front of the index definition.
2. **Range & Sorting Columns Last**: Put range/ordering columns (`created_at`) at the end.
3. **Leftmost Prefix**: An index on `(tenant_id, status, created_at)` can serve queries filtering by `(tenant_id)` or `(tenant_id, status)`, but NOT queries filtering only by `(status)`.

### Locking reads in InnoDB

For `SELECT ... FOR UPDATE`, compare **which index records are locked**, not just which index makes the `SELECT` fast. An exclusive lookup through a secondary index also locks the corresponding clustered records. If every reservation filters by the same tenant, item and fulfillment group, a primary key starting with that prefix and ending in a unique unit identifier may avoid the second lookup.

Compare both key shapes with the same data, predicates, isolation and competing request. Inspect the plan; while the transaction is open, use a separate session to inspect `INDEX_NAME`, lock type and mode in [`performance_schema.data_locks`](https://dev.mysql.com/doc/refman/8.4/en/performance-schema-data-locks-table.html). Compare the hot-key and empty-range cases, wait time and write cost. An empty wait list can mean locks were skipped, not that none were held. A reduction from two record locks to one on one lookup is not a target for other access paths. InnoDB also [stores primary-key columns in secondary entries](https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html): check index size and the effect on other queries before widening the key.

---

## 2. Partial (Filtered) Indexes

Use partial indexes for queries that filter on specific low-cardinality status subsets:

```sql
-- Efficient partial index for active jobs
CREATE INDEX idx_pending_jobs ON jobs (created_at) WHERE status = 'PENDING';

-- Efficient partial index for non-deleted records
CREATE INDEX idx_active_users_email ON users (email) WHERE is_deleted = FALSE;
```

---

## 3. Covering Indexes (`INCLUDE`)

Eliminate table heap lookups by including non-predicate payload columns in the index:

```sql
-- Allows Index-Only Scan for user profile lookups
CREATE UNIQUE INDEX idx_users_email_covering ON users (email) INCLUDE (first_name, last_name, status);
```

---

## 4. JSONB & Text Search Indexing

- **GIN Indexes**: Use GIN indexes for JSONB containment (`@>`) or array operations:
  ```sql
  CREATE INDEX idx_users_metadata_gin ON users USING gin (metadata);
  ```
- **Expression Indexes**: If querying a specific JSON field frequently, index that specific path:
  ```sql
  CREATE INDEX idx_users_stripe_id ON users ((metadata->>'stripe_customer_id'));
  ```

---

## 5. Indexing Anti-Patterns
- **Over-indexing**: Creating indexes on high-churn tables without verifying query usage (degrades `INSERT`/`UPDATE` throughput).
- **Indexing Low-Cardinality Standalone Columns**: Standalone index on a boolean column (e.g. `is_active`) is ignored by the optimizer; use partial composite indexes instead.
