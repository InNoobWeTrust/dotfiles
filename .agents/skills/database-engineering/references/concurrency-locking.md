# Concurrency Control & Isolation Levels

## 1. Optimistic Locking for a Known Entity

Use a `version` or expected-state check when the caller wants to change a particular record and can resolve a conflict cheaply. A free alternative is not a substitute for that record. If any matching record would do, use the [eligible-unit decision](#reserving-any-eligible-unit) instead.

```sql
CREATE TABLE accounts (
    id UUID PRIMARY KEY,
    balance_cents BIGINT NOT NULL CHECK (balance_cents >= 0),
    version INT NOT NULL DEFAULT 1
);
```

### Application Lock Pattern
```sql
-- Read initial record
SELECT balance_cents, version FROM accounts WHERE id = '...';

-- Update with explicit version check
UPDATE accounts 
SET balance_cents = balance_cents - 1000, 
    version = version + 1 
WHERE id = '...' AND version = 1;

-- If no row matched, report the conflict or missing account; retry only under the caller's policy.
```

---

## 2. Pessimistic Row Locking (`FOR UPDATE`)

When an operation needs **this particular row**, lock it in a short transaction:

```sql
BEGIN;
-- Lock target row until transaction completes
SELECT balance_cents FROM accounts WHERE id = '...' FOR UPDATE;

UPDATE accounts SET balance_cents = balance_cents - 1000 WHERE id = '...';
COMMIT;
```

### Reserving any eligible unit

**What can be claimed independently?** A resource can appear under several labels or row IDs and still be claimable only once. For an all-or-nothing request, assign distinct underlying resources to every group in one transaction. If one slot accepts A or B and a second accepts only A, choosing A first can make a feasible request look impossible. Roll back a shortfall unless the contract allows partial results.

If a writer **creates claimable units from a shared balance**, test that write separately from the final claim. With one unit left, run both writers together and inspect what is independently claimable **before any consumer runs**. Two views of the same claim are fine; two separately spendable claims are not. One successful consumer cannot prove that the writers respected the balance.

**What does a short read prove?** A bounded or skip-locked lookup reports only what it found. If a valid request is larger than the lookup limit, use an atomic path that can cover the whole request under the same eligibility and ownership rules. For example, seeing ten IDs in a lookup capped at ten cannot distinguish ten available from a hundred. Refuse for insufficient capacity only when an authoritative check establishes that no eligible allocation exists. If that check cannot run, or candidates are busy, defer or return a timeout according to the caller’s contract; do not report exhaustion.

**How does a claim take effect?** On [MySQL 8 InnoDB](https://dev.mysql.com/doc/refman/8.4/en/innodb-locking-reads.html) or [PostgreSQL](https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE), `FOR UPDATE SKIP LOCKED` can select interchangeable rows when skipping is permitted. Change their ready state or move them to a claims table before commit so they stay ineligible after locks release. For strict FIFO, skipping changes the contract. With another engine, verify that one write transaction and conditional updates can enforce the whole claim; check affected rows before committing. Test with two sessions: a peer can claim a different ready row; after rollback the first row is eligible again, after commit it is not.

**Only for a materialized pool:** Refill atomically against the shared authoritative balance, accounting for active claims and units already pooled across all eligibility groups. Size the pool for the largest supported claim or provide the larger path above. Size burst headroom from units consumed during refill; a larger pool costs more to store and scan and cannot fix a sustained refill deficit. Measure wait at depletion and check that independent balances can still make progress. A queue of submitted jobs needs no refiller.

---

## 3. Transaction Isolation Levels

| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Use Case |
|---|---|---|---|---|
| **Read Committed** | Prevented | Allowed | Allowed | Standard web app transactions |
| **Repeatable Read** | Prevented | Prevented | Engine and read mode dependent | Reporting that needs a stable snapshot |
| **Serializable** | Prevented | Prevented | Prevented | Strict sequential invariant enforcement |

[PostgreSQL defaults to `READ COMMITTED`](https://www.postgresql.org/docs/current/transaction-iso.html); [InnoDB defaults to `REPEATABLE READ`](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html). Inspect the deployed setting and access path. InnoDB can lock both secondary and clustered index records on a locking scan; a range lock can also block inserts **when the scan returned no rows**. Observe the locks as another transaction inserts a matching row. If using `READ COMMITTED` for this transaction to reduce gap locking, verify correctness when new matching rows appear; foreign-key and duplicate-key checks can still take gap locks.

After observing the locks in SQL, repeat the check through the application's driver or ORM. Verify that the operation uses the intended isolation level and that the next transaction on the same pooled connection gets its usual isolation level back.

Record the order competing writers acquire shared resources (for example, remove available units **before** inserting holds). Compare a new cancellation, refill or multi-item path against that order, including two callers presenting the same items in opposite order. Fixing one cycle does not prevent a later writer from reintroducing it. If the engine aborts a deadlock victim, replay the whole transaction only under the operation’s retry policy. See [InnoDB locks by access path](https://dev.mysql.com/doc/refman/8.4/en/innodb-locks-set.html) and [deadlock handling](https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks-handling.html).

---

## 4. Database Advisory Locks (Application Mutex via DB)

When you need mutual exclusion across multiple application workers (e.g. running a singleton cron job, batch sync, or migration) and an RDBMS is already available, **do not spin up Redis Redlock or ZooKeeper**. Use the database engine's built-in advisory locks:

### PostgreSQL Advisory Locks

```sql
-- Transaction-level: automatically released at COMMIT / ROLLBACK
SELECT pg_advisory_xact_lock(hashtext('nightly-settlement-job'));

-- Session-level: non-blocking try-lock (returns true if acquired, false otherwise)
SELECT pg_try_advisory_lock(123456789);
-- ... run protected operation ...
SELECT pg_advisory_unlock(123456789);
```

### MySQL Named Locks

```sql
-- Acquire lock with 5-second timeout (returns 1 on success, 0 on timeout)
SELECT GET_LOCK('nightly-settlement-job', 5);
-- ... run protected operation ...
SELECT RELEASE_LOCK('nightly-settlement-job');
```

**Key Advantages:**
- Reuses existing database connection infrastructure (zero extra services to monitor).
- If the worker process crashes or network drops, the database connection terminates and the lock is **automatically released** (zero stale lock hazard).

---

## 5. Quick Decision Framework: Choosing the Right Lock

Never invent complex locking schemes or reach for heavy distributed lock managers when a simpler pattern fits:

```mermaid
flowchart TD
    Start["Need Mutual Exclusion?"] --> Scope{"What is the shared resource?"}
    
    Scope -->|"Local File / CLI / Single-Host State"| GitLock["Git Atomic Lockfile Pattern\n(O_CREAT|O_EXCL + temp .lock + rename + signal trap)\nVerify exclusive acquisition, atomic publication and cleanup"]
    
    Scope -->|"Relational records"| Identity{"Which record does the caller need?"}
    Identity -->|"Any eligible record"| Claim["Claim distinct eligible rows atomically"]
    Identity -->|"Specific record"| Contention{"How should conflicts be handled?"}
    Contention -->|"Cheap to resolve"| Opt["Compare version or expected state"]
    Contention -->|"Must serialize now"| Pess["Short transaction using engine-supported locking"]
    
    Scope -->|"Cross-Worker App Task (DB available)"| Adv["Database Advisory Lock\n(pg_advisory_lock / GET_LOCK)"]
    
    Scope -->|"Multi-Node Fleet (NO shared DB or disk)"| Dist["Distributed Lease with TTL + Fencing Token\n(Redis SET NX PX / etcd)\n-> Strict requirement: verify no RDBMS or shared disk exists first!"]
```

| Context | Recommended Pattern | Reference |
|---|---|---|
| **Local file, CLI, daemon, single-host worker** | Atomic lockfile: exclusive create (`O_CREAT\|O_EXCL`), write a temporary `.lock`, atomically rename, and clean up on exit/signals where supported; stale-lock recovery limits must be explicit | This summary |
| **Specific record; conflicts cheap to resolve** | Compare the version or expected state at update | Section 1 above |
| **Relational DB entity (high-contention row)** | **Pessimistic Row Lock** (`FOR UPDATE`) | Section 2 above |
| **Any eligible row can satisfy a reservation or work claim** | **Lock and skip busy rows** (`FOR UPDATE SKIP LOCKED`, where supported); resolve shortfalls before confirming | Section 2 above |
| **Cross-worker task / singleton job (DB present)** | **Database Advisory Lock** (`pg_advisory_lock`) | Section 4 above |
| **Multi-node distributed (NO shared DB/disk)** | Distributed lease with TTL plus fencing token (e.g. Redis `SET NX PX` or etcd); first verify there is no usable shared RDBMS or disk | This summary |
