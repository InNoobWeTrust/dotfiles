# Testing and Optional Extensions

## Test Strategy for Data-Access Adapters

| Layer | Test Type | Verify |
|---|---|---|
| Repository / adapter | Real DB (target engine) | Query construction, DTO mapping, error translation, constraints |
| Multi-step write path | Integration test (real DB) | UoW boundary, rollback on error, constraint enforcement |
| Full service + adapter | Integration / contract test | End-to-end correctness, idempotency, concurrency |

### Real-Engine Rule
Use real execution against the target engine for **current-system-owned** schema, queries, and adapters (transport/hosting doesn't change ownership). Never substitute a repository fake or mocked ORM session—they cannot prove query, constraint, rollback, concurrency, or engine behavior. Test pure mapping helpers deterministically.
- Stock SQLite in-memory verifies compatible SQLite-targeted logic, **not** libSQL/Turso, file-backed durability/locking/WAL, or PG/MySQL—claim only what actually ran; mark unavailable/unsafe engines `UNVERIFIED`.
- Genuinely external data services (contract defined outside current system) may mock at their external service-contract boundary (still does not verify engine/persistence behavior).

### Required Real-DB Cases
1. **Rollback on failure:** Step 1 succeeds, step 2 fails → verify zero partial state.
2. **Optimistic lock conflict:** Two sessions read version 1; session 1 commits (v2); session 2 commits → raises domain conflict error.
3. **Idempotency:** Same operation applied twice → no duplicates.

Isolate tests via outer rollback fixture (e.g., `async with s.begin(): yield s; await s.rollback()`).

### Test-Double Decision Tree
- Real path runnable within auth/safety? `NO` → report blocker; DB coverage `UNVERIFIED`.
- Actual target engine exercised? `NO` → report exercised engine and leave target `UNVERIFIED`.
- Claims constraints/ORM lifecycle/rollback/concurrency? `YES` → real target-engine DB only.

## Optional Extensions (Only When Declared in Contract)

- **Multi-tenancy / RLS:** Session var (`SET app.tenant_id = 'X'`) + RLS, discriminator column (`WHERE tenant_id = :tenant_id`), or schema-per-tenant. Enforce at adapter layer, not service layer.
- **Soft deletion & audit hooks:** Filter every query on declared marker (`WHERE deleted_at IS NULL`); forbid hard deletes unless declared; append audit logs rather than mutating primary rows for history. Schema decisions (marker, partial index, audit table) are a separate contract—stop if absent.
- **Read replica routing:** Writes → primary; read-only queries outside active write UoW → replica. Never route reads inside an active write tx to a replica (replication lag). Declare routing explicitly.
- **Pool & timeouts:** Set explicit `pool_size`/`max_overflow`/`pool_timeout` (SQLAlchemy), `connectionTimeoutMillis`/`idleTimeoutMillis` (pg/mysql2), and statement/cancellation timeout. Document in Data Access Contract.
- **Observability:** Wrap repo methods in spans (OTel/DataDog); log slow queries above threshold; never log PII/secret params; track query count per request to catch N+1.

## testcontainers (Portable Real-DB Tests)
Use only when deps, container runtime, and image are already available or authorized (no implicit install/network/container authority):
- Python: `PostgresContainer("postgres:16")` ([docs](https://testcontainers-python.readthedocs.io/))
- Node: `new PostgreSqlContainer().start()` ([docs](https://node.testcontainers.org/))
