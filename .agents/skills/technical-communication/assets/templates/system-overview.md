# System overview outline

````markdown
# System Architecture: <System Name>

| Property | Value |
|---|---|
| **Domain Boundary** | e.g., Payment Processing & Settlement |
| **Primary Invariant** | Non-negotiable safety or integrity rule |
| **Key Consumers** | Services or callers that interact with this system |

---

## 1. High-Level Topology

```mermaid
flowchart TD
    Client[Client App] --> Gateway[API Gateway]
    Gateway --> Service[Core Service]
    Service --> DB[(Primary Database)]
    Service --> Queue[Event Queue]
```

---

## 2. Component Catalog

| Component | Responsibility | Data Owned | Upstream / Downstream |
|---|---|---|---|
| `OrderService` | State machine for order lifecycle | `orders`, `order_items` | API Gateway → `PaymentService` |
| `PaymentService`| External PSP integration | `payment_transactions` | `OrderService` → Stripe |

---

## 3. Core Decisions & Trade-Offs

| Decision | Chosen Approach | Alternative Rejected | Rationale |
|---|---|---|---|
| Persistence | Postgres JSONB | Mongo DB | ACID transactions needed across relational metadata |
| Sync vs Async | SQS Event Queue | Direct HTTP | Decouple order checkout from webhook delivery latency |

---

## 4. Invariants & Guardrails
- **Idempotency**: All mutating operations must carry an `Idempotency-Key` header.
- **Zero Global State**: Components must receive configuration via dependency injection.
````
