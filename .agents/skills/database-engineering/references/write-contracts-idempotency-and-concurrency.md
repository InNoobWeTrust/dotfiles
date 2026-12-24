# Write Contracts, Idempotency, and Concurrency

## Write Contract Checklist
Answer before writing any write path:
1. **UoW boundary:** service method, explicit UoW class, or declared otherwise?
2. **Idempotency:** natural key / client-generated ID / token table?
3. **Partial failure:** rollback, compensating tx, or saga?
4. **Conflict protection:** edit a specific record vs. claim any eligible record?
5. **Aggregate sync mode:** reconcile-by-key (default) or declared replacement?

## Idempotency & No Automatic Retries
- **Key patterns:** Natural business key (`order_id + line_item_sku`, best); client-generated UUID/ULID header; separate idempotency token table.
- **Automatic write retries are prohibited** unless all 3 hold:
  1. Idempotency key + error classification policy declared in contract.
  2. Error is classified transient/safe to replay (e.g., connection reset, **not** unique-key violation).
  3. Retry runs in a **fresh unit of work** (never retry inside the failed session/tx).

```python
for attempt in range(max_retries):
    try:
        async with UnitOfWork() as uow:  # fresh session each attempt
            await uow.orders.add(order)
        break
    except TransientDBError:
        if attempt == max_retries - 1: raise
        await asyncio.sleep(backoff(attempt))
```

## Optimistic Concurrency
Use a version or expected-state predicate for a **known record** with cheap conflict handling (for interchangeable records, see [eligible-unit claims](concurrency-locking.md#reserving-any-eligible-unit)).
- Assume the version field already exists (schema changes need an approved schema contract). Read current value, include in `WHERE`, verify affected rows, and raise a **domain-level conflict error** (never swallow mismatches or leak raw DB exceptions).
- **SQLAlchemy:** `__mapper_args__ = {"version_id_col": version}` → catches `StaleDataError` → raise domain error.
- **TypeORM:** `@VersionColumn() version: number;`
- **MongoDB:** `find_one_and_update({"_id": id, "version": v}, {"$set": {...}, "$inc": {"version": 1}})` → `None` raises conflict error.
- **Raw SQL / query builder:** `UPDATE orders SET status = $1, version = version + 1 WHERE id = $2 AND version = $3` → `rowcount == 0` raises conflict error.

## Aggregate Synchronization
- **Default — Reconcile by stable domain key** (not surrogate PK): load current members, compare incoming DTOs, insert new, update changed, delete removed.
- **Replacement (opt-in only):** delete-all-then-insert requires declared domain semantics (intentionally destructive, caller owns full state, concurrent edits impossible/acceptable to lose).

## Isolation Levels
| Level | Reads | Writes | Use for |
|---|---|---|---|
| `READ COMMITTED` (typical default) | Sees committed rows | Allows phantoms | Most OLTP |
| `REPEATABLE READ` | Consistent snapshot for tx | No non-repeatable reads | Financial aggregations in one tx |
| `SERIALIZABLE` | Full isolation | No phantoms; higher contention | Critical invariants (inventory, seats) |

Document deviations from project default. Most document stores lack multi-doc isolation unless explicitly declared (e.g., MongoDB `SESSION.start_transaction()`).
