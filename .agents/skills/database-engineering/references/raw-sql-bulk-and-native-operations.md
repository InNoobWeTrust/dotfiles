# Raw SQL, Bulk, and Native Operations

## When to Use Raw SQL
Appropriate when: ORM cannot express the query efficiently (window functions, CTEs, `INSERT … ON CONFLICT`), bulk load perf is critical/measurable, or contract explicitly declares a raw-SQL path. Use `hsql --read-only --timeout` to test/`EXPLAIN` safely first ([`hsql-inspection.md`](hsql-inspection.md)). Not a workaround for ORM complexity.

### Batch Reads Within One Request
Preserve each group's identity, filter, ordering, and limit (a global `LIMIT` ≠ per-group limit). For **exclusive allocation**, assign each underlying resource once (`UNION ALL` preserves duplicates—verify distinct assignments, quantities, and locks inside the [claim transaction](concurrency-locking.md#reserving-any-eligible-unit)). Compare batched vs. individual results (incl. empty groups), round trips, and hold time.

## Parameterized Queries — Non-Negotiable
Never concatenate or f-string user input into SQL:
```python
cursor.execute("SELECT * FROM orders WHERE id = %s AND status = %s", (order_id, status))  # psycopg2/3
await conn.fetch("SELECT * FROM orders WHERE id = $1 AND status = $2", order_id, status)  # asyncpg
```
```go
rows, err := db.QueryContext(ctx, "SELECT id, status FROM orders WHERE id = $1", orderID) // pgx; ? for MySQL
```
JDBC: `PreparedStatement` with `?`.

## Result Mapping
Map raw rows/tuples/dicts immediately to typed DTOs/structs inside the repository—never pass raw rows across service boundaries.

## Bulk INSERT / UPDATE
Bulk ops (`session.execute(UPDATE …)`, `executemany()`, Django `.update()` / `bulk_create()`) **bypass** the ORM identity map, model validators, `save()` hooks, and signals (`post_save`, `@PreUpdate`). Call `session.expire_all()` or reload affected objects afterward.

```python
await session.execute(insert(OrderItem), [{"order_id": oid, "sku": i.sku, "qty": i.qty} for i in items])
```

### Upsert (`INSERT … ON CONFLICT`) — Dialect-Specific
Verify dialect support in the Data Access Contract before writing upsert SQL:
- **PostgreSQL / SQLite 3.24+:** `INSERT INTO t (...) VALUES (...) ON CONFLICT (order_id, sku) DO UPDATE SET qty = EXCLUDED.qty;` (SQLAlchemy Core: `from sqlalchemy.dialects.postgresql import insert as pg_insert`, **not** cross-dialect)
- **MySQL / MariaDB:** `ON DUPLICATE KEY UPDATE qty = VALUES(qty)`
- **SQL Server:** `MERGE`
- **Unsupported engines:** `SELECT` + `INSERT`/`UPDATE` in app code

**SQL style:** Reuse caller/project style record (dialect, templater, formatter/version, config, scope). Without a compatible local tool, keep style manual/unverified—no installation or formatter-compliance claims.

## Transactions & Pool Safety (Raw Drivers)
- Always use context managers or deferred rollback (`async with conn.transaction():`, `defer tx.Rollback()` in Go)—never rely on GC.
- Acquire connections for minimum time; never store in module/class attributes.
- Async pools: `async with pool.acquire() as conn:` (discard dirty connections on error, e.g., `pool.release(conn, discard=True)` when in doubt).

Refs: [psycopg3 tx](https://www.psycopg.org/psycopg3/docs/basic/transactions.html), [asyncpg tx](https://magicstack.github.io/asyncpg/current/api/transaction.html), [Go `BeginTx`](https://pkg.go.dev/database/sql#DB.BeginTx), [SQLAlchemy Core insert](https://docs.sqlalchemy.org/en/20/core/dml.html#sqlalchemy.sql.expression.Insert), [PG `ON CONFLICT`](https://www.postgresql.org/docs/current/sql-insert.html#SQL-ON-CONFLICT).
