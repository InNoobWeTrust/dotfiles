# State Auditing, History, & Soft Deletes

## 1. Soft Deletes & Partial Unique Indexes
Naive `is_deleted BOOLEAN DEFAULT FALSE` breaks `UNIQUE` constraints (blocks reusing soft-deleted emails) and pollutes every query. Use nullable `deleted_at` + partial unique index:

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    deleted_at TIMESTAMPTZ NULL
);
CREATE UNIQUE INDEX uq_active_user_email ON users (email) WHERE deleted_at IS NULL;
```

## 2. Immutable Audit Log Pattern
Cross-entity audit tables (RBAC, compliance, financial) use a **polymorphic target** (`target_id` UUID + `target_type` string, no live FK) because audit rows are immutable historical snapshots that must survive entity deletion without fragmenting timelines across per-entity audit tables.

```sql
CREATE TABLE rbac_audit_event (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id UUID NOT NULL REFERENCES rbac_user(id) ON DELETE RESTRICT,
    target_id UUID NOT NULL,
    target_type VARCHAR(50) NOT NULL,
    action VARCHAR(50) NOT NULL,
    before JSONB,  -- NULL for creates; changed fields only
    after JSONB,   -- NULL for deletes; changed fields only
    created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp()
);
CREATE INDEX idx_audit_actor  ON rbac_audit_event (actor_id, created_at DESC);
CREATE INDEX idx_audit_target ON rbac_audit_event (target_id, created_at DESC);
CREATE INDEX idx_audit_action ON rbac_audit_event (action, created_at DESC);
```

### Immutability Hardening (Defense-in-Depth)
1. **Repository:** refuse `UPDATE` and `DELETE`.
2. **DB privileges:** `REVOKE UPDATE, DELETE ON rbac_audit_event FROM app_role;`
3. **DB trigger:** reject `UPDATE`/`DELETE` from any role (`RAISE EXCEPTION 'rbac_audit_event is append-only';`).

### Snapshot Convention
- Store **changed fields only** plus immutable human-readable identifiers (email, role_code, dept_code) so reviewers don't need live joins.
- `before` = `NULL` on create; `after` = `NULL` on delete.
- `target_id` is canonical; snapshot strings are denormalized readability metadata.

## 3. CDC & Outbox Pattern
Avoid double-write races for audit logs or event publishing (Kafka, RabbitMQ):
1. Write domain change + outbox event in **one ACID transaction**.
2. Publish asynchronously from the outbox via Debezium / CDC worker.
