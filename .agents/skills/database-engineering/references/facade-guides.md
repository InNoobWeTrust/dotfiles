# Facade Guides

Each DB access facade has distinct operational risks—never conflate transaction, constraint, or lifecycle semantics across facades.

## Tracked ORM / Data Mapper
*SQLAlchemy ORM, Hibernate/JPA, EF Core, ActiveJDBC (explicit session)* — Session/entity manager tracks loaded objects and flushes changes on flush/commit.

| Risk | Mitigation |
|---|---|
| **Stale cache after bulk update** (`session.execute(UPDATE ...)`) | Call `session.expire_all()` or reload affected objects |
| **N+1 lazy loading** | Eager-load (`joinedload`, `selectinload`, `fetch = EAGER`) |
| **DetachedInstanceError** (lazy access post-close) | Map to DTO inside session scope; never return live entities |
| **Implicit autoflush before SELECT** | Be explicit about flush points; consider `autoflush=False` for complex UoWs |
| **`session.merge()` ≠ upsert** | Use explicit upsert SQL (`ON CONFLICT DO UPDATE`) |
| **Cross-session entity sharing** | `expunge` before sharing or convert to DTO |

Refs: [SQLAlchemy session](https://docs.sqlalchemy.org/en/20/orm/session_state_management.html), [Hibernate lifecycle](https://docs.jboss.org/hibernate/orm/6.4/userguide/html_single/Hibernate_User_Guide.html#pc), [EF Core tracking](https://learn.microsoft.com/en-us/ef/core/change-tracking/).

## Active Record
*Django ORM, Rails ActiveRecord, Eloquent, Sequelize (model mode)* — Each model instance is the persistence unit; `.save()`/`.create()`/`.update()`/`.delete()` write directly.

| Risk | Mitigation |
|---|---|
| **Implicit per-op autocommit** | Wrap multi-step writes in `transaction.atomic()` (Django) or equivalent |
| **Signal/callback side effects** (`post_save`, `after_create`) | Keep idempotent; move external side effects (emails) to post-commit hooks |
| **Bulk ops bypass lifecycle** (`bulk_create`, `.update()`, `.delete()`) | Document that `save()`, signals, and validators are skipped |
| **`select_for_update()` locking scope** | Always run inside active transaction (`transaction.atomic()`); verify backend lock support in Data Access Contract |
| **N+1 related managers** | Use `prefetch_related` / `select_related` |

Refs: [Django transactions](https://docs.djangoproject.com/en/stable/topics/db/transactions/), [Django bulk](https://docs.djangoproject.com/en/stable/ref/models/querysets/#bulk-create).

## Query Builder
*Knex.js, jOOQ, SQLAlchemy Core, LINQ-to-SQL, Kysely* — Constructs SQL programmatically with no identity map or lazy loading.

| Risk | Mitigation |
|---|---|
| **No optimistic locking** | Add `WHERE version = $current_version` and check affected row count |
| **No change tracking** | Re-query or use `RETURNING` / `OUTPUT` |
| **String interpolation = SQL injection** | Parameterized bindings only (`.where("id = ?", id)`) |
| **Manual transaction scope** | Explicitly use `knex.transaction()`, `jOOQ.transaction()` |
| **Untyped rows (JS/TS)** | Prefer Kysely / jOOQ generated types or map to interfaces immediately |

Refs: [Knex transactions](https://knexjs.org/guide/transactions.html), [Kysely](https://kysely.dev), [jOOQ transactions](https://www.jooq.org/doc/latest/manual/sql-execution/transaction-management/).

## Raw SQL
*psycopg2/3, asyncpg, `database/sql` (Go), JDBC* — See `raw-sql-bulk-and-native-operations.md`. Key risks:
- **SQL injection:** Parameterized placeholders only (`%s`, `$1`, `?`); never f-strings/concatenation.
- **Untyped rows:** Map immediately to typed DTOs/structs.
- **Manual transactions / pool leaks:** Context managers (`with pool.acquire() as conn:`) or `try/finally` + deferred rollback.

## Document DB / ODM
*Mongoose, Motor, Beanie, Firestore, DynamoDB DocumentClient*

**No assumed relational semantics.** Do not assume multi-document atomicity, FK constraints/cascade deletes, relational JOINs, or row-level locking. If required, **stop and require an explicit capability contract**—never silently invent app-level workarounds.

| Risk | Mitigation |
|---|---|
| **Cross-document atomicity** | Prefer single-doc atomic ops; multi-doc needs replica-set tx (MongoDB 4.0+) or declared saga/outbox |
| **Schema drift** | Enforce via ODM (Mongoose schema, Beanie `BaseDocument`) |
| **No cascade deletes** | Manage refs explicitly or embed child data |
| **Manual optimistic locking** | `version`/`_etag` field + `findOneAndUpdate` version predicate |
| **Mongoose `.save()` semantics** | Verify declared ODM version/config in contract; for partial updates prefer `findOneAndUpdate` with `$set` + concurrency predicate |
| **Beanie/Motor missing `await`** | Lint with `asyncio` type checking |

Refs: [MongoDB tx](https://www.mongodb.com/docs/manual/core/transactions/), [Mongoose tx](https://mongoosejs.com/docs/transactions.html), [Mongoose `.save()`](https://mongoosejs.com/docs/api/document.html#Document.prototype.save()), [Beanie](https://beanie-odm.dev/), [DynamoDB tx](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html).

## Analytical / Columnar (OLAP) — Boundary
Transactional facades (ORMs, ODMs) are for OLTP; never hydrate 100k+ rows into ORM objects (10–50× memory bloat, row-by-row bottleneck, brittle SQL strings). For analytical workloads, settle a separate analytical dataflow contract (e.g., columnar vectorized engine such as **DuckDB** + typed query builder such as **Ibis**, not an implied selection here).
