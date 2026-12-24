# Concurrency Control & Isolation Levels

## 1. Optimistic Locking (Known Entity)

Use `version` or expected-state check when changing a **specific record** with cheap conflict resolution (for interchangeable records, see [Reserving any eligible unit](#reserving-any-eligible-unit)):

```sql
UPDATE accounts
SET balance_cents = balance_cents - 1000, version = version + 1
WHERE id = '...' AND version = 1;
-- 0 rows matched → conflict or missing account; retry only under caller policy.
```

## 2. Pessimistic Row Locking (`FOR UPDATE`)

Short transaction for a **specific high-contention row**:

```sql
BEGIN;
SELECT balance_cents FROM accounts WHERE id = '...' FOR UPDATE;
UPDATE accounts SET balance_cents = balance_cents - 1000 WHERE id = '...';
COMMIT;
```

### Reserving any eligible unit
- **Distinct underlying resources:** One resource may appear under multiple labels/IDs yet be claimable only once. For all-or-nothing requests, assign distinct resources across groups in one tx (roll back shortfall unless partial results are allowed).
- **Unit creation from shared balance:** Test concurrently with one unit left and inspect independently claimable units **before any consumer runs**—one successful consumer does not prove balance enforcement.
- **Short/bounded reads:** A capped or skip-locked read only reports what it found (10 rows with `LIMIT 10` ≠ 10 total). Refuse for exhaustion only after an authoritative check; if unavailable/busy, defer or time out.
- **Claim effect:** On [MySQL 8 InnoDB](https://dev.mysql.com/doc/refman/8.4/en/innodb-locking-reads.html) / [PostgreSQL](https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE), `FOR UPDATE SKIP LOCKED` picks interchangeable rows (changes strict FIFO contract); mark ready state or move to a claims table before commit. Test with 2 sessions: peer claims a different row; rollback restores eligibility; commit keeps it claimed.
- **Materialized pools only:** Refill atomically against authoritative balance minus active claims/pooled units. Size for largest supported claim + burst headroom during refill. (Submitted-job queues need no refiller.)

## 3. Transaction Isolation Levels

| Level | Dirty Read | Non-Repeatable | Phantom | Use Case |
|---|---|---|---|---|
| **Read Committed** | No | Yes | Yes | Standard web app transactions (PG default) |
| **Repeatable Read** | No | No | Engine-dependent | Stable-snapshot reporting (InnoDB default) |
| **Serializable** | No | No | No | Strict sequential invariants |

- Verify deployed setting and access path ([PG](https://www.postgresql.org/docs/current/transaction-iso.html), [InnoDB](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)). InnoDB locks secondary + clustered index records on locking scans; range/gap locks can block inserts **even when the scan returned 0 rows** (and FK/dup-key checks can still take gap locks under `READ COMMITTED`).
- Repeat SQL lock checks through the actual app driver/ORM and verify pooled connections restore default isolation on the next tx.
- Record shared-resource acquisition order across **all** competing writers (incl. cancellations, refills, opposite-order multi-item requests). Replay deadlock victims whole only under the retry policy ([InnoDB locks](https://dev.mysql.com/doc/refman/8.4/en/innodb-locks-set.html), [deadlocks](https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks-handling.html)).

## 4. Database Advisory Locks

When an RDBMS is already present, use built-in advisory locks for singleton jobs/migrations—never spin up Redis Redlock or ZooKeeper:

```sql
-- PostgreSQL (auto-released at COMMIT/ROLLBACK; or session-level pg_try_advisory_lock / pg_advisory_unlock)
SELECT pg_advisory_xact_lock(hashtext('nightly-settlement-job'));

-- MySQL (5s timeout; returns 1 success, 0 timeout)
SELECT GET_LOCK('nightly-settlement-job', 5);
SELECT RELEASE_LOCK('nightly-settlement-job');
```

Connection loss automatically releases the lock (no stale lock hazard).

## 5. Lock Decision Matrix

| Context | Recommended Pattern |
|---|---|
| **Local file / CLI / single-host worker** | Atomic lockfile (`O_CREAT\|O_EXCL` + temp `.lock` + rename + signal trap; explicit stale-lock recovery) |
| **Specific DB row; cheap conflict resolution** | Optimistic `WHERE version = ...` / expected-state check (§1) |
| **Specific DB row; high contention** | Pessimistic `FOR UPDATE` in short tx (§2) |
| **Any eligible row (work claim/reservation)** | `FOR UPDATE SKIP LOCKED` where supported; resolve shortfalls before commit (§2) |
| **Cross-worker singleton task (DB present)** | Advisory lock (`pg_advisory_xact_lock` / `GET_LOCK`) (§4) |
| **Multi-node fleet (NO shared DB/disk)** | Distributed lease (TTL + fencing token, e.g., Redis `SET NX PX` / etcd) — verify no shared RDBMS/disk first |
