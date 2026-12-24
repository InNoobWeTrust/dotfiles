# Application Access

Use the accepted schema, invariants, and typed mapping. Select detailed methods from [application access index](access-index.md).

## Phase 1 — Capability Contract Discovery
Before coding, verify engine, driver, operating mode, and facade support the required operation. For SQLite files, check [engine/driver guidance](schema-design.md#database-defaults). Follow [capability contract](capability-contract.md) for guarantees and missing-capability protocol. For authorized live inspection, use [hsql inspection](hsql-inspection.md); if read-only + timeout can't be enforced, report the gap.

## Phase 2 — Facade Identification
Load only the relevant section of [facade guides](facade-guides.md): Tracked ORM/Data Mapper, Active Record, Query Builder, Raw SQL (`+ raw-sql-bulk-and-native-operations.md`), Document DB/ODM, or Bulk/Native (`raw-sql-bulk-and-native-operations.md`).

## Phase 3 — Write Contract & State Lifecycle
Verify before coding any write:
1. **UoW boundary:** Application service owns UoW by default; never introduce a UoW abstraction without explicit vertical declaration.
2. **Entity/DTO boundary:** ORM entities, lazy proxies, and session-bound objects must not escape persistence adapters unless declared.
3. **Aggregate sync:** Reconcile by stable key (default); replacement requires declared domain semantics.
4. **Idempotency:** No automatic write retries. Retries require explicit idempotency policy, error classification, and fresh-UoW replay.
5. **Concurrency:** Specific record vs. [any eligible unit](concurrency-locking.md#reserving-any-eligible-unit). Specific → version/expected-state check or short lock per [write contract](write-contracts-idempotency-and-concurrency.md#optimistic-concurrency). Interchangeable → verify eligibility and claim distinct rows together.

## Phase 4 — Implementation
- **Core:** session/context lifecycle, state transitions, write correctness, query parameterization.
- **Optional extensions (only if declared):** tenancy/authz, soft delete/audit hooks, replica routing, pool/timeout/cancellation, observability. See [testing and extensions](testing-and-extensions.md).

## Phase 5 — Self-Verification
- [ ] Capability contract read; no unverified capabilities assumed
- [ ] Facade lifecycle risks addressed (`facade-guides.md`)
- [ ] All writes have a declared UoW boundary
- [ ] No ORM entities/lazy proxies escape adapters (unless declared)
- [ ] Parameterized queries only (no string-concatenated SQL)
- [ ] Aggregate sync is reconcile-by-key or declared replacement
- [ ] No automatic retries; retries have idempotency policy + fresh UoW
- [ ] Document store: no assumed relational semantics without contract
- [ ] CLI DB exploration used `hsql --read-only --timeout <sec>`
- [ ] Write-path & integrity verified on real target engine (mocks don't prove query/constraint/rollback/concurrency/engine behavior; unavailable/unsafe = `UNVERIFIED`)

## Stop Conditions
- **S1 — Missing capability contract** for destructive sync, multi-record write, cross-doc change, unsupported guarantee, or retry path → **stop and ask**.
- **S2 — Document store with assumed relational semantics** (multi-doc atomicity, FK cascade, joins) → **stop** and require explicit contract.
- **S3 — Entity escape without declaration** → **stop** and declare boundary first.
- **S4 — Automatic retry without idempotency policy** → **stop** and require policy + error classification + fresh-UoW replay.
- **S5 — Facade/project contract conflict** → **stop** and report; never invent a policy.

## Anti-Patterns
| Temptation | Correct Path |
|---|---|
| Return ORM entity from repo | Return DTO/value object; keep entity inside adapter |
| Ad-hoc CLI queries without bounds | `hsql --read-only --timeout <sec>` |
| Assume doc store has multi-doc tx | Check contract; single-doc atomic op or declared saga |
| Retry write without idempotency | Declare idempotency key + error classification + fresh UoW |
| Bulk ORM update, assume cache fresh | Expire/evict or reload affected objects |
| Unrequested UoW class | Service owns UoW by default |
| String-concatenated SQL | Parameterized queries only |
| `commit()`/`rollback()`/`close()` inside repo/adapter | Caller/service owns tx lifecycle (explicit `flush()` allowed if justified) |
| Active Record `.save()`/`.create()` outside outer tx | Wrap multi-step writes in `transaction.atomic()` or eq. |
| Silent aggregate replacement | Reconcile by stable key unless declared |
| Unrequested tenancy/soft-delete/replica logic | Declare in Data Access Contract first |
| Lazy-loaded relations across boundary | Eager-load within session |
| Heavy OLAP via transactional ORM | Separate analytical dataflow contract (e.g., Ibis + DuckDB) |

## Composition Boundaries
- **Schema/migration design:** Separately settled schema, invariants, indexes, migration compat, typed contract.
- **Architecture/dataflow:** Settled boundary + OLTP-vs-OLAP classification.
- **Implementation:** Simplest working adapter + authorized verification.
- **Independent review:** Separate source-backed review against changed contract.
