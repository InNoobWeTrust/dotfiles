# Migration Planning

## When
Triggered when planning monolith-to-microservices decomposition, cloud platform
migration or database engine migration. Use an authorized recovery-safe plan with
explicit availability requirements, not a universal zero-downtime commitment.
Root engineering docs must affirmatively enable backward compatibility with scope;
otherwise it is OFF (unavailable evidence is unknown). Coexistence, dual running,
shims, soak windows and incremental cutover below are conditional techniques for
that opted-in scope or an actual availability requirement, not mandatory phases
for every migration. Approved offline replacement can be appropriate; data-loss,
security, recovery and destructive-operation approval gates still apply. Research
and obtain human stack approval before designing any migration machinery.

---

## Phase 1 — Target Architecture Definition
```mermaid
flowchart LR
    A[Monolith] -->|Strangler Fig| B[Target Microservices]
    A -->|Re-platform| C[Cloud Native]
```
**Do:**
- Evaluate migration patterns (Strangler Fig, Database-per-service, Re-platform vs Re-architect).
- Define target state architecture, success criteria, and non-negotiable NFRs.
**Ask:**
- What are the hard deadlines, legacy constraints, or compliance drivers for migration?

---

## Phase 2 — Domain Boundary Decoupling
```mermaid
flowchart LR
    M[Monolith DB] -->|CDC / Outbox| E[Event Bus] --> S[Target Service DB]
```
**Do:**
- Map bounded contexts and define clear data ownership boundaries.
- Identify which writes must commit together. Keep one transactional owner for those writes when possible; use CDC or an outbox when a separate consumer needs committed events.
**Ask:**
- Which domain boundaries have clean separation with low direct database dependencies?

---

## Phase 3 — Coexistence & Dual-Running
```mermaid
sequenceDiagram
    Client->>Gateway: Request
    Gateway->>Legacy: Primary Processing
    Gateway-->>Target: Shadow Traffic / Dual-Write
```
**Do:**
- For mutable state, group records that must agree into one cutover cohort. Name **one authority per cohort and phase**. A shadow may record a decision for comparison; only the authority can return it to the caller or trigger external effects.
- Compare outcomes for the same requests: which succeeded, what changed, and what state remained. Matching row counts can hide a lost change; different IDs can be equivalent when either resource satisfies the request. Investigate unexplained differences before promotion and measure latency separately.
**Ask:**
- Which existing records will never be copied by new writes? Short-lived in-progress operations can drain if they remain honored; durable, untouched records need a backfill or another verified source of history.

---

## Phase 4 — Cutover Execution

If both sources serve **immutable content** and there is no mutable state to transfer, check retrieval through the real routes against the trusted manifest, including the fallback route. There is no writer to drain. For **mutable state**, apply the following handoff in either direction:

```mermaid
flowchart LR
    H[Handoff cohort in either direction] --> D[Drain outgoing writes or block stale commits]
    D --> V{Receiving store reconciled and ready?}
    V -->|Yes| A[Transfer sole authority and route traffic]
    V -->|No| S[Stop handoff and reconcile]
```
**Do:**
- Cut over an independently routed cohort first. Finish or retry work started before handoff; verify the caller gets the promised result once. For example, an inventory hold created in the old store must still be claimable in the new one, and a retry must not deduct stock twice.
- Check an **outgoing write already in flight**: pause it before commit, start the handoff, then resume it as a conflicting update reaches the new owner. Verify the permitted ordering: the old write drains before transfer or its stale commit is blocked. Redirecting new requests does neither.
- **Test switchback before relying on it.** Make a change under the new owner and check that the returning store honors it. Apply the same outgoing-writer check on the way back. If the fallback missed writes, stop and reconcile or recover forward.
**Ask:**
- Which correctness, divergence or latency signal stops the rollout, and what evidence makes the fallback safe at that point?

---

## Phase 5 — Decommissioning
```mermaid
flowchart LR
    R[Reconcile outstanding work] --> W[Confirm rollback window closed and consumers moved] --> S[Shut down legacy] --> C[Remove shims and flags]
```
**Do:**
- End temporary dual writes only after outstanding operations are accounted for, reconciliation is clean, and the agreed rollback window has closed. A quiet soak period alone cannot establish those facts.
- Remove migration shims, temporary feature flags, and proxy redirect layers.
**Ask:**
- Have all downstream consumers successfully shifted off legacy migration shims?

---

## Deliverables
- [ ] Target architecture blueprint & pattern ADRs
- [ ] Write ownership and any event schemas needed across the boundary
- [ ] Dual-running proxy/reconciliation only where the approved availability or root compatibility contract requires it
- [ ] Cutover runbook with stop criteria, verified rollback prerequisites and a recovery path if the fallback is stale
- [ ] Scope boundary with contracts settled proportionately to consumer/handoff need, and cleanup noted
- [ ] Cutover implementation phases proportionate to delegation need (separate phase files only for independently delegated or resumable units, otherwise inline sequence)
- [ ] Legacy decommissioning sign-off & cleanup verification

## Pitfalls
| Temptation | Mitigation |
|---|---|
| Unplanned cutover | Choose authorized offline or staged cutover from availability, recovery and root-opted-in compatibility requirements |
| Splitting a database at a service boundary that cuts through one invariant | Trace a failure between writes; retain one transactional owner or specify how the split recovers |
| Treating a routing flag as data recovery | Check operations spanning cutover in both directions before promising a rollback |
| No data reconciliation | Implement continuous background diff tooling during dual-run |

## Approvers
Migration Lead, Data Engineering Lead, SRE, Product Stakeholders
