---
name: team-operating-model
description: "Coordinate a real team (primary + worker) for product change planning, non-trivial delivery, design, diagnosis, review or deliberation. Skip trivial work."
metadata:
  lifecycle: "merged prototype"
  merged: "2026-10-11"
  review-after: "1–2 real uses or 2027-01-11"
---

# Team Operating Model

Requires a **real team** (primary + ≥1 separate worker). Domain skills govern work; delegation interfaces govern launches; scoped memory governs storage. A missing mandatory capability blocks only its affected step—never simulate.

## 1. Real-team activation

Skip trivial single-pass work. Before substantive work: verify launch permission, resolve session records below, and dispatch a bounded assignment to a separate worker. Every substantive delivery iteration requires current worker evidence before verification. **No solo continuation or simulated roles.**

Material product-behavior change → [Product change planning](references/phased-delivery.md#product-change-planning) (one reviewed proposal; dispatch only the approved unit). Continuing roles → [Persistent coordination](references/persistent-coordination.md). Delivery → [route decisions](references/intent-assurance.md#route-decisions-before-work).

## 2. Roles, continuity, and handoff

Establish `SESSION_DIR/board.md` before organizing requests or dispatching ([continuity](references/persistent-coordination.md#session-request-continuity)): cumulative sources, Mermaid Kanban, task links. Primary owns dialogue, integration, execution, and acceptance; consequential direction follows the eligibility gate.

Every launch supplies: goal, entry/unit revision, scope, `READ`/`WRITE`/`RUN`/network bounds, output/evidence contract, job/resource limits, stop behavior, and accessible guidance. Parallelize only disjoint writes. Multi-session work → [binding/restoration](references/persistent-coordination.md#roles-and-session-binding): immutable `task_id`+`role_id`, single active owner, append-only checkpoints, fresh sessions for distinct jobs.

**Dedicated conformance checker:** assign a read-only subagent separate from primary and authors to check every active cumulative requirement (audience, assumed knowledge, style, format, constraints). Preserve its binding across rechecks.

## 3. Deliberate and synthesize

Use [Deliberation](references/deliberation.md) with one separate worker per perspective; conflicting branches → [Branch-graft synthesis](references/branch-graft-synthesis.md). Primary synthesizes; unresolved human-owned choices go to the user with consequences.

## 4. Plan, challenge, and execute

Jointly craft plans with eligibility-gated direction; pin revision/unit. Decision-only deliberation never authorizes implementation.

- **Design acceptance:** independently challenge material cross-component designs ([Design acceptance](references/design-acceptance.md)).
- **Simplification challenge:** when material complexity is added, run separate simplifier + separate judge before first dependent write (`ACCEPT_LOCAL_MINIMUM`, `REQUEST_ONE_CORRECTION`, `ESCALATE_AMBIGUITY`, `STOP_BLOCKED`). `REQUEST_ONE_CORRECTION` = 1 round under the 3/5 loop breaker.
- **Human stack gate:** library/tool/API choices need researched proposal + explicit user approval + receipt. Carry materialization rows into handoffs; verify actual API use.

Load [Delivery](references/delivery.md) before build/fix loops (no default total turn/time cap; quotas/permissions/job controls apply) and [Procedure](references/delivery/procedure.md) before verifier/controller/state or AFK. Machine `PASS` ≠ release readiness; return **ready for user acceptance**.

## 5. Close and stop conditions

Use [Intent assurance](references/intent-assurance.md) for exception-first handoffs. Before final handoff: require current whole-baseline conformance receipt and reconcile all session request IDs. Monitoring → [arm/rearm](references/persistent-coordination.md#periodic-monitoring). Slices → [append checkpoint](references/persistent-coordination.md#role-checkpoints-append-only). [Consolidation](references/persistent-coordination.md#accepted-task-consolidation) needs user acceptance + fresh report-only consolidator; applying proposals needs later human approval.

**Stop if:** missing direction/validation/authority; unsafe/unbounded execution; no real worker or worker evidence; required review unavailable (`UNVERIFIED`); missing/stale/failing conformance rows; unverified AFK isolation/cleanup or broken verifier; invalid/stale/duplicate binding or unproven quiescence; failed capture (`CHECKPOINT_PENDING`); cross-task/coder-to-tester reuse; consolidation mutating without approval.

## References

[Delivery](references/delivery.md) · [Procedure](references/delivery/procedure.md) · [Loop patterns](references/delivery/loop-patterns.md) · [Delegation](references/delivery/delegation-integration.md) · [Phased delivery](references/phased-delivery.md) · [Slicing](references/slicing.md) · [Design acceptance](references/design-acceptance.md) · [Intent assurance](references/intent-assurance.md) · [Deliberation](references/deliberation.md) · [Branch-graft](references/branch-graft-synthesis.md) · [Persistent coord](references/persistent-coordination.md)
