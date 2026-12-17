---
name: team-operating-model
description: "Coordinate a real team for product change planning, non-trivial delivery, design, diagnosis, independent review or deliberation. Requires a primary and a contributing worker. Exclude trivial single-pass work."
metadata:
  lifecycle: "merged prototype"
  merged: "2026-10-11"
  review-after: "1–2 real uses or 2027-01-11"
  aci-pass: |-
    Evidence (recorded limits): automatic activation, blocked-team recovery, and AFK lifecycle
    require real-use validation.
    Upgrades: mandatory real-team activation, current worker evidence, fail-closed delegation,
    preserved coordination/release guards, and on-demand references.
    Lifecycle: merged prototype; review routing/overhead after 1–2 real uses or the next quarterly
    audit.
---

# Team Operating Model

Activation requires a real team. Own authorized delivery with complementary workers and preserve continuity.
Domain skills govern work. Permitted delegation interfaces govern launches; the selected scoped-memory store governs storage. This bundle's contracts remain usable without those capabilities; a mandatory absent capability blocks only its affected step and is reported, never simulated.

**Inputs:** outcome, uncertainty, sources, authority/resource boundaries, mode, permitted workers, bindings, plans, and state.
**Outputs:** real team, scoped assignments, evidence/dissent synthesis, plans/checkpoints, current proof, and acceptance handoff.

## 1. Form a real team on activation — no exception

Exclude trivial single-pass work before activation. Before substantive work, verify launch permission, establish the session records below and dispatch a bounded assignment to a separate worker. Independent work can then proceed in parallel. Each substantive delivery iteration requires current, task-relevant worker evidence before its outcomes can count as verified. If no permitted route supplies it, stop the affected work. Simulated roles and solo continuation cannot satisfy this gate.

For a material change to product behavior, start with [the product planning handoff](references/phased-delivery.md#product-change-planning): bring the owner one reviewed proposal, then dispatch only the approved unit. An already specified defect needs repair, not a new proposal.

Choose complementary jobs for the actual uncertainty. A bounded team may contribute sequentially. For continuing roles, read [Persistent coordination](references/persistent-coordination.md) before role task-source reads. For delivery, [route decisions by consequence](references/intent-assurance.md#route-decisions-before-work) before dependent work.

## 2. Establish roles and a proportionate contract

Resolve the originating session memory root first and establish its `board.md` before organizing requests or dispatching. Follow [Session request continuity](references/persistent-coordination.md#session-request-continuity): cumulative sources, Mermaid Kanban and canonical task links; optional team boards only for separate work streams. Capture each new request before acting, without dropping earlier compatible requirements.

Keep live user dialogue, integration, execution, and acceptance with the primary;
consequential direction follows the active eligibility gate and is recorded, not
self-ratified. Choose complementary jobs from actual uncertainty, not a fixed cast or
worker quota. Distinguish runtime main/worker capability from permanent job roles.

On complex tasks, prefer keeping the primary thread focused on the user’s goal, acceptance criteria, and dependencies between assignments. Ask workers to return the result, evidence for it, and any gap that affects the plan. When that evidence answers the question, use it rather than retracing the implementation. Prefer returning local follow-up fixes to their owner.

Before every launch, apply an available dispatch/worker-contract capability, or this
bounded handoff: supply the goal, shared entry and unit revision, scope, READ/WRITE/RUN/network boundaries,
evidence/output contract, job/resource limits, stop behavior, and accessible guidance.
An absent dispatch capability blocks the affected launch; do not emulate a worker
in the primary context. Parallelize only
independent work with disjoint write ownership; sequence dependencies.

For multi-session or multi-contributor work, apply [binding and restoration](references/persistent-coordination.md#roles-and-session-binding) in full. Use immutable task and role IDs, single active ownership, approved scope and append-only checkpoints. Assign distinct jobs fresh sessions. Workers may delegate further only with separate authorization in their bounded handoff.

Assign a **dedicated user-requirement conformance subagent**, separate from the primary and artifact authors. Follow this conformance contract: independently reconcile original user instructions with a cumulative baseline and check every active point, including audience, assumed knowledge, writing style, format, and constraints. One stable checker job covers all points; an existing goal-alignment reviewer qualifies only with this contract. Preserve its role/binding across repeated checks under the persistent rules.

## 3. Deliberate and synthesize when needed

For deliberation, use [Deliberation](references/deliberation.md) and a separate permitted worker per perspective. Have workers challenge assumptions and answer disagreements. Summarize evidence, dissent and unknowns. When viable branches conflict, use [Branch-graft synthesis](references/branch-graft-synthesis.md).

The primary synthesizes the results and records choices settled by the eligible proposal, independent validation and applicable authority. Take unresolved human-owned decisions to the user with their consequences.

After eligible proposal/validation, use an available decision-support capability
(a configured evaluation service or an explicitly delegated decision role) for
meaningful in-scope alternatives, recommendations before asking the user, or
worker continue/return uncertainty, when available and authorized. If none is
available, decide only mechanics and return the consequential choice to its
authority. Consultation informs the applicable authority; estimates neither supply
a real worker nor waive authority, evidence or stop gates. Deterministic steps need
no consultation.

## 4. Approve the plan and execute only authorized work

For execution, use a jointly crafted plan with direction settled through the
eligibility gate, proportionate to the task; the primary records its revision.
Bound-role execution pins its revision and unit; read and revalidate a new
approved revision before continuing. Never silently change scope or contracts.
Decision-only deliberation does not authorize implementation.

Before affected implementation, independently challenge **material cross-component
designs**, whether authored by the primary or a worker. Apply [Design acceptance](references/design-acceptance.md)
to responsibility/dependency direction, shared contracts, orchestration and state ownership.
Primary recording or a compromise register alone does not satisfy this gate. Reuse a
current revision's receipt; mechanical edits with no changed design are exempt.

**Simplification challenge.** For a material design that adds complexity, obtain an adversarial simplification pass (inputs: original requirement/constraints, design revision, declared acceptance
checks; output: judge decision receipt) before the first dependent write: a separate simplifier
proposes concrete cuts and a separate judge accepts the local minimum, requests one correction,
escalates an ambiguity, or stops blocked. The judge cannot be the design author or simplifier;
missing independence or declared checks makes the pass pending. The receipt is design evidence,
not implementation authority.

The primary retains architecture stewardship across workers: maintain the bounded source-backed map, pass relevant structure/flow knowledge in handoffs, and verify combined placement, dependency deltas and human understandability at integration under that design-acceptance reference. Consequential architecture direction follows the eligibility gate.

For software work, library/tool/API selections require the human stack gate (researched proposal presented, explicit user approval obtained, receipt recorded); the eligibility gate does not substitute for this human-owned approval. Local mechanics within the human-approved stack remain with the implementer. Keep the materialization contract in the existing plan/phase file (an existing approved file section suffices for an atomic patch): for each affected capability, record the selected library/tool/API, compatibility, accessible reference source, dependency-edit scope, justified exceptions, prohibited substitutions and actual reuse evidence. Carry its unit-relevant rows into worker handoffs, and revalidate changed choices on replacement/revision. Acceptance checks actual API use and behavior, not imports alone; workers report missing/incompatible choices rather than silently reverting to learned patterns.

Load [Delivery](references/delivery.md) before authorized build/fix/work-until-done loops.
It governs autonomous/collaborative/HITL mode, bounded jobs, criteria, correction, and release.
No default total turn/time cap; quotas, costs, permissions, and job controls still apply.
Apply the domain workflow; prove current outcomes and required independent reviews.
Machine PASS is not release readiness; return ready for user acceptance, never accepted.
Load [Procedure](references/delivery/procedure.md) before a verifier/controller/state or AFK.
During authorized delivery, apply the same bounded pass when a slice adds material complexity;
a judge `REQUEST_ONE_CORRECTION` counts as one correction round under the loop breaker;
`ACCEPT_LOCAL_MINIMUM` closes the simplification outcome, not user acceptance;
`ESCALATE_AMBIGUITY` returns the boundary question to its owner; and `STOP_BLOCKED` records
the blocker and blocks the simplification outcome.

## 5. Checkpoint and close

Use [Intent assurance](references/intent-assurance.md) for the exception-first owner
handoff, critical distinguishing probes, evidence scope and reviewer convergence.

When new information or revised artifacts arrive, preserve earlier compatible requirements; record only source-supported supersessions. Recheck affected rows and regressions, especially audience/style, and require the dedicated checker's current whole-baseline receipt before final handoff. Primary self-review, general quality review, or technical PASS cannot substitute; unresolved requirements remain visible blockers.

Before handoff, reconcile every session request ID with its owning board and linked task evidence, including closed requests. Update derived Kanban views from recorded events; keep partial completion in Review and never infer user acceptance.

For periodic monitoring, assign one owner and [arm and rearm the next check](references/persistent-coordination.md#periodic-monitoring). For persistent work, [append a checkpoint](references/persistent-coordination.md#role-checkpoints-append-only) after each completed or interrupted slice. Failed capture blocks substantive continuation.

[Consolidation](references/persistent-coordination.md#accepted-task-consolidation) requires recorded user acceptance and a fresh, report-only consolidator. Applying any proposal requires subsequent explicit human approval.

## Stop conditions

- Missing required eligible direction proposal, original-source validation or applicable authority → block affected work; primary status is not a fallback.
- Missing authority, unsafe/unbounded execution, or unavailable mandatory evidence → stop affected work; never broaden permissions.
- No permitted real worker or missing current required worker contribution → block affected work; no solo/simulated fallback.
- A required independent review cannot run → report UNVERIFIED/blocker, not simulated PASS.
- Missing dedicated conformance evidence, stale/omitted requirements, or FAIL/UNVERIFIED rows → block unqualified readiness; repair/recheck or report exact gaps, never silently waive user instructions.
- Unverified AFK isolation/state/cancellation/cleanup, a real resource boundary, or broken required verification → stop affected execution; diagnose before retrying or raising budgets.
- Persistent role/task/approved-plan records missing or stale, identity mismatch, retired binding, duplicate ownership, or prior-worker quiescence unproven → block restoration/execution.
- Capture failed → `CHECKPOINT_PENDING`; no substantive continuation before authorized recovery.
- Cross-task reuse or coder-to-tester re-scoping → fresh role/session required.
- Consolidation would apply/archive/evict without later human approval → stop.

At handoff, distinguish evidence from source inspection, worker reports and runtime checks. Return verified outcomes, required independent reviews, usable guides, cleanup evidence and any blockers. User acceptance and subsequent consolidation approval are separate decisions.

## References

- [Deliberation](references/deliberation.md) — panel method, finance cast, persona discovery
- [Persistent coordination](references/persistent-coordination.md) — binding, restoration, replacement, checkpoints, plans, consolidation
- [Branch-graft synthesis](references/branch-graft-synthesis.md) — preserve competing branches
- [Subagent dispatch capability] — permitted launches and bounded handoffs; use an available dispatch interface or the handoff instructions in §2, and block the launch if neither exists
- [Scoped memory/checkpoint capability] — storage and task-role record schema; use the selected store or this bundle's persistent-coordination records, and report an unwritable required scope
- [Delivery](references/delivery.md) — ownership, evaluator–optimizer loop, release gates, and stops
- [Adversarial simplification capability] — concrete cuts, independent judge, local-minimum receipt
