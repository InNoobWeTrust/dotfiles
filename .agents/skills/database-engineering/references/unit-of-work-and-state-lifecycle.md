# Unit of Work and State Lifecycle

## Unit of Work Ownership

### Default: Application Service Owns the Boundary
- Service opens UoW (tx/session context), repos run queries inside it, service/context manager commits or rolls back on exit.
- Repositories/adapters **must not** call `commit()`, `rollback()`, or `session.close()`.
- `flush()` inside a repo is allowed only for an explicit reason (e.g., generated PK or early constraint error) and does not commit.
- Active Record: `.save()`/`.create()` inside a service-owned outer tx (e.g., Django `transaction.atomic()`) is allowed; independently establishing the commit boundary is not.

```python
with self.uow:
    order = Order.create(cmd)
    self.order_repo.add(order)
    self.inventory_repo.reserve(cmd.items)
    return order.id  # __exit__ commits; exception rolls back
```

If a reservation survives a payment round trip, end the `reserve` UoW **before** waiting for payment; complete in a second short tx (consume active hold + deduct ledger together). Timeouts/cancellations/duplicate webhooks must never both release and claim the same units ([hold lifecycle](schema-modeling.md#when-a-quantity-becomes-a-hot-row)).

### Explicit UoW Abstraction (Opt-In)
Only add a `UnitOfWork` class when explicitly declared per repo/vertical slice. It wraps session acquisition/release, exposes repos as attributes, commits/rolls back on exit, and hides the raw session.

## ORM Session / Entity State Machine
```text
new → [add/persist] → pending → [flush/commit] → persistent
persistent → [expunge/evict] → detached → [merge] → persistent (re-attach, NOT upsert)
persistent → [delete] → deleted → [commit] → removed
```
- Lazy access after close → `DetachedInstanceError` / `LazyInitializationException`.
- Never return persistent entities from adapters (session-bound leak).
- After `bulk_update()`/`execute()`, expire/evict in-memory objects (stale cache).
- `session.merge()` re-attaches; use explicit upsert SQL for insert-or-update.
- `flush()` writes without committing.

## Entity / DTO Boundary
**Default:** Keep ORM entities, lazy proxies, and session-bound objects inside adapters; return DTOs/value objects. An explicit project contract may permit entities to escape to a named layer (document justification).

## Session Context Patterns
- **Context manager (preferred):** `async with AsyncSession(engine) as s: async with s.begin(): ...`
- **Scope-per-request (web):** close at request end; never share via module/class vars; never mix sync and async sessions.

## Document Stores
No persistent-entity state machine: no dirty tracking (re-fetch after write), no lazy relations (embed/reference explicitly), no `expunge`/`merge`, manual version/ETag optimistic locking. See `facade-guides.md` § Document DB / ODM.
