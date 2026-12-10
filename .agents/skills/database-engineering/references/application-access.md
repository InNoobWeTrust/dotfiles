# Application access

Use the accepted schema, invariants and typed data mapping for this operation. Select detailed methods from the [application access index](access-index.md).

## Phase 1 — Capability Contract Discovery

**Before writing any data-access code**, establish what the project's data layer actually supports.

Verify that the project's selected engine, driver, operating mode and facade support the required operation. For SQLite-file access, consult the [engine and driver guidance](schema-design.md#database-defaults). Follow the [capability contract](capability-contract.md) to find the project's declaration, record its guarantees and apply its missing-capability protocol. For live inspection with permission, use the [bounded database inspection guide](hsql-inspection.md). If the available tooling cannot enforce read-only access and the timeout, return the gap.

## Phase 2 — Pattern and Facade Identification

Identify which database access patterns apply to the current task. Load only the relevant section of [facade guide](facade-guides.md).

| Pattern | Guide section |
|---|---|
| Tracked ORM / data mapper (SQLAlchemy, Hibernate, EF Core) | `facade-guides.md` § Tracked ORM / Data Mapper |
| Active Record (Django ORM, Rails AR, Eloquent) | `facade-guides.md` § Active Record |
| Query builder (Knex, jOOQ, SQLAlchemy Core) | `facade-guides.md` § Query Builder |
| Parameterized raw SQL | `facade-guides.md` § Raw SQL + `raw-sql-bulk-and-native-operations.md` |
| Document DB / ODM (Mongoose, Motor, Beanie) | `facade-guides.md` § Document DB / ODM |
| Bulk / native operations | `raw-sql-bulk-and-native-operations.md` |

---

## Phase 3 — Write Contract and State Lifecycle

For any write operation, verify before coding:

1. **Unit-of-work boundary**: Is the UoW owned by the application service (default)? Is an explicit UoW abstraction declared for this vertical? Do not introduce a UoW abstraction without explicit declaration.
2. **Entity/DTO boundary**: ORM entities, lazy proxies, and session-bound objects must not escape persistence adapters unless the contract explicitly permits it.
3. **Aggregate synchronization mode**: Use reconciliation by stable key (default). Use replacement only when domain semantics are declared.
4. **Idempotency**: No automatic write retries. Retries require an explicit idempotency policy, error classification, and replay in a fresh unit of work.
5. **Concurrency**: Does the caller need this specific record or [any eligible unit](concurrency-locking.md#reserving-any-eligible-unit)? For a specific record, use the [write contract](write-contracts-idempotency-and-concurrency.md#optimistic-concurrency) to choose a version/expected-state check or a short lock. For interchangeable records, verify eligibility and claim the required distinct rows together.

---

## Phase 4 — Implementation

Implement using the verified contract. Keep cross-cutting concerns out of core scope:

- **Core**: session/context lifecycle, state transitions, write correctness, query parameterization.
- **Optional extensions** (only if declared in contract): tenancy/authorization, soft deletion/auditing hooks, replica/read routing, pool/timeout/cancellation configuration, observability instrumentation.

Load [testing and extensions](testing-and-extensions.md) for test-double strategy and optional extension patterns.

---

## Phase 5 — Self-Verification

- [ ] Capability contract was read; no missing capabilities are assumed
- [ ] Facade-specific lifecycle risks addressed (see `facade-guides.md`)
- [ ] All write paths have a declared UoW boundary
- [ ] No ORM entities/lazy proxies escape persistence adapters (unless contract permits)
- [ ] Parameterized queries only — no string-concatenated SQL
- [ ] Aggregate sync mode is reconciliation-by-key or has declared replacement semantics
- [ ] No automatic retries; retry paths have idempotency policy + fresh UoW
- [ ] Document store: no assumed relational capabilities without explicit contract
- [ ] If CLI database exploration or query verification was performed, preferred tool `hsql` was used with `--read-only` and `--timeout`
- [ ] Relevant write-path and data-integrity behavior is verified against the owned adapter and target engine where authorized. Prefer real execution for current-system-owned code; mocks do not establish query, constraint, rollback, concurrency or engine behavior. If real execution is unavailable or unsafe, report that coverage UNVERIFIED. Repository/adapter leaf-unit suites are not a mandatory deliverable; other internal checks remain temporary unless explicitly approved.

---

## Stop Conditions

**S1 — Missing capability contract for risky operation**
If the required contract or capability is not declared AND the operation is any of: destructive sync, multi-record write, cross-document change, operation requiring unsupported guarantee, or retry path — **stop and ask** before writing. Safe reads and basic local work may continue.

**S2 — Document store with assumed relational semantics**
If a document store is in use and the task requires multi-document atomicity, foreign-key-style cascade, or join-style cross-collection query — do not silently fall back to a lowest-common-denominator approach. Stop and require an explicit capability contract.

**S3 — Entity escape without declaration**
If ORM entities or session-bound objects would escape the persistence adapter and no contract explicitly permits this — stop, declare the boundary in the contract, then proceed.

**S4 — Automatic retry without idempotency policy**
If code would add write retries without a declared idempotency key, error classification, and fresh-UoW replay guarantee — stop and require the policy first.

**S5 — Facade / project contract conflict**
If an existing local convention conflicts with the confirmed decisions in this skill — stop and report rather than inventing a policy.

---

## Anti-Patterns

| Temptation | Why Wrong | Correct Path |
|---|---|---|
| Return ORM entity from repository method | Leaks session-bound state; breaks after session closes; couples callers to ORM | Return DTO or value object; keep entity inside adapter boundary |
| Run ad-hoc exploratory queries without read-only bounds or timeout | Accidental state mutation or hanging query in automated/agent sessions | Use `hsql --read-only --timeout <sec>` for safe headless inspection and query verification |
| Assume document store supports multi-doc transactions | MongoDB/Firestore/DynamoDB have limited or no cross-document atomicity by default | Check capability contract; use single-document atomic operations or declared saga pattern |
| Retry write on transient error without checking idempotency | Non-idempotent writes create duplicates; partial retries leave inconsistent state | Declare idempotency key + error classification first; replay in fresh UoW |
| Use ORM bulk update then assume in-memory state is current | ORM session cache does not know about bulk updates; stale state causes silent corruption | Expire/evict affected objects from session or reload after bulk operation |
| Introduce Unit of Work class without project declaration | Adds complexity, conflicts with existing service-boundary ownership | Application service owns UoW by default; only add UoW abstraction if declared per-vertical |
| String-concatenate SQL with user input | SQL injection; no query plan reuse | Parameterized queries only, always |
| Call `commit()`, `rollback()`, or `session.close()` inside a repository/adapter method | Silently ends or replaces the caller-owned UoW; the service can no longer roll back atomically | Repository/adapter executes queries only; the service or UoW context manager owns commit/rollback/close. A `flush()` inside the UoW is permitted when the reason is explicit (e.g. obtaining a generated DB value or surfacing a constraint error early). |
| Call Active Record `.save()` / `.create()` outside a service-owned outer transaction | Each `.save()` auto-commits when no transaction is active, leaving partial state on failure | Wrap all multi-step Active Record writes in `transaction.atomic()` (Django) or equivalent; `.save()` inside an outer transaction is permitted. |
| Silently replace aggregate on sync | Destroys untracked concurrent edits | Default is reconcile-by-stable-key; replacement needs declared domain semantics |
| Add tenancy/soft-delete/replica logic without contract | Out-of-scope; creates implicit coupling; violates optional-extension boundary | Declare in Data Access Contract first; implement only when declared |
| Use lazy-loaded relations across request boundary | N+1 queries; relation access after session close raises error | Eager-load required relations within the session; design queries to fetch what's needed |
| Stretch transactional ORMs/cursors for heavy analytical aggregations | Severe memory bloat (hydrating thousands of ORM entities), slow row-by-row fetching, thread blocking | Obtain a separately settled analytical dataflow design and implementation contract; columnar options such as **Ibis + DuckDB** may fit, but selection is not implied here |

---

## Composition Boundaries

| Concern | Required input or handoff |
|---|---|
| Schema/migration design | Separately settled schema, invariants, indexes, migration compatibility and typed data contract; implement access only against the approved contract |
| Architecture/dataflow | Settled data-access boundary and OLAP-vs-OLTP classification; analytical code needs its own selected stack and constraints |
| Implementation | Simplest working adapter implementation and authorized verification; a separate maintainability assessment follows only after working behavior |
| Independent review | Separate source-backed review against the changed contract; security or boundary questions require matching evidence and reviewer independence |
