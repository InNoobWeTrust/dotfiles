# Migration Planning

For monolith→microservices, cloud platform, or DB engine migrations. Use a recovery-safe plan tied to explicit availability requirements (not a universal zero-downtime rule). **Backward compatibility is OFF** unless root engineering docs enable it with scope; coexistence, dual-running, shims, and soak windows are conditional on opted-in compat or availability needs. Approved offline replacement is valid when safe. Require human stack approval before designing migration machinery.

## Phases

1. **Target Architecture:** Evaluate pattern (Strangler Fig, DB-per-service, re-platform vs re-architect), target state, success criteria, non-negotiable NFRs, deadlines/compliance drivers.
2. **Domain Decoupling:** Map bounded contexts and data ownership. Keep writes sharing an invariant under one transactional owner when possible; use CDC/outbox for separate consumers.
3. **Coexistence & Dual-Running (conditional):** Group mutually consistent mutable records into one cutover cohort with **one authority per cohort/phase**. Shadow computes comparisons only; only the authority returns results or triggers external effects. Compare outcomes (row counts alone can hide lost edits). Backfill untouched durable records.
4. **Cutover Execution:**
   - *Immutable content:* verify real-route retrieval against trusted manifest (incl. fallback).
   - *Mutable state:* cut over an independently routed cohort first. **Drain outgoing writes or block stale commits** → reconcile receiving store → transfer sole authority (stop on mismatch). Pause/resume an in-flight old write during handoff to prove stale commits cannot overwrite the new owner.
   - **Test switchback before relying on it** (same outgoing-writer check in reverse). If fallback missed writes, reconcile or recover forward.
5. **Decommissioning:** End dual writes only after outstanding work is reconciled and rollback window has closed (quiet soak alone ≠ proof). Shut down legacy and remove shims, flags, and redirect layers.

```mermaid
flowchart LR
    H[Handoff cohort] --> D[Drain outgoing writes / block stale commits]
    D --> V{Reconciled & ready?}
    V -->|Yes| A[Transfer sole authority]
    V -->|No| S[Stop & reconcile]
```

## Deliverables & Pitfalls

- [ ] Target blueprint, write ownership, cross-boundary event schemas
- [ ] Dual-run proxy/reconciliation (only if availability or root compat requires)
- [ ] Cutover runbook with stop criteria, verified rollback prerequisites, stale-fallback recovery
- [ ] Proportionate phase sequence (separate files only for independently delegated/resumable units)
- [ ] Decommissioning sign-off & cleanup verification

**Pitfalls:** Do not split a DB through one invariant; never treat a routing flag as data recovery; always reconcile during dual-run. **Approvers:** Migration Lead, Data Engineering Lead, SRE, Product.
