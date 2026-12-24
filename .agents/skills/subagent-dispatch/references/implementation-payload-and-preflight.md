---
metadata:
  prototype: "2026-10-28"
---

# Implementation Dispatch Payload and Preflight

Read before dispatching a code implementer. Select **one** approved functional unit and link its section in the shared plan or change record.

## Accepted dispatch basis

- **Approved plan / Active Milestone Packet:** cite the specific approved unit.
- **Atomic patch exception:** one coherent, independently verifiable outcome with fully known scope/evidence and no open design/contract decision.

## Required unit payload

Put these fields in the owning spec/plan/change/study note; send path, revision, unit, action limits, evidence, and stops:
1. Approved plan-unit citation or atomic-contract file/section.
2. Unit ID and 1-sentence outcome.
3. Approved writable surface, exclusions, and cleanup (exact file deltas when ownership requires them).
4. Approved behavior + affected consumer contracts (concrete signatures/schema/errors).
5. Prerequisites satisfied.
6. Explicit out-of-scope list.
7. Acceptance criteria and required evidence.
8. Stop conditions.
9. **Human-approved materialization choices & receipt:** task/scope, proposal revision, human approval source, unit-relevant capability/API mapping (`N/A` new choices never waives the current human stack receipt).

## Structural context — part of the unit handoff

For new/changed responsibilities, boundaries, or dependencies, include the current source-boundary slice: capability home paths, public boundary, split-or-keep rationale, allowed dependency direction, proposed edge delta, state/lifetime, consumer/normal-error flow, and source revision/coverage. Workers return actual placement/edge deltas, evidence, unknowns, and invalidated map entries. Architectural defects return to primary—never grow an allowed file to evade them.

## Materialization choices — part of the implementation contract

Research existing/native/stdlib/established options using current sources; obtain **explicit human approval of the presented stack before any design or implementation**. Read-only discovery/research/review may precede it, never interfaces, schemas, module plans, or prototypes.

| Field | Required content |
|---|---|
| Capability → selected provider | Concrete package/tool/platform + required API/entry point (one choice, not a list). |
| Human receipt | Task/scope, proposal revision, explicit human approval source, conditions/fallbacks (primary approval ≠ stack approval). |
| Compatibility | Repo-resolved version/range/runtime constraints from current docs. |
| Basis & guidance | Brief rationale, repo evidence, approved reference section, authoritative API docs/example. |
| Dependency surface | Existing dep or approved addition; allowed manifest/lockfile edits (selection ≠ install/network permission). |
| Exceptions & prohibitions | Approved deviations or `NONE`; forbidden substitutions/reimplementations. |
| Acceptance evidence | Actual call sites using selected APIs + behavior checks (unused import ≠ evidence). |

Missing choices/receipt/sources → `UNVERIFIED`/`INCOMPLETE`; unavailable API/tool → `INCOMPLETE: CONTRACT_DEFECT`. Never silently substitute, vendor, mock, or reimplement. Changed providers/material API/runtime constraints/custom exceptions require **human reapproval**. AFK needs approved fallbacks or halt.

**Rewrites:** classify each old semantic/interface as **delete** or **preserve**. Backward compatibility is **OFF** unless root engineering docs explicitly enable it with scope. Include approved deletion/cleanup (no pointer stubs).

## Stop-before-dispatch conditions

Never dispatch without one coherent approved unit, scope, acceptance evidence, required consumer contracts, and satisfied prerequisites. Return `INCOMPLETE` with continuation state rather than silently substituting, rescoping, or absorbing adjacent work.

## Preflight

- [ ] Decision gate permits delegation; one approved unit + accessible governing file/revision.
- [ ] Exactly one accepted dispatch basis declared.
- [ ] Material cross-component design has current independent challenge receipt (regardless of author), or no material design changed.
- [ ] All 9 required unit-payload fields bounded.
- [ ] Current human stack receipt + materialization choices carried (API sources, dep-edit scope, reuse evidence).
- [ ] Consumer signatures/schema/errors settled; rewrite semantics classified `delete`/`preserve`.
- [ ] Writable scope, disjoint ownership, cleanup, Allowed Actions, out-of-scope, stop conditions agree.
- [ ] Phased Delivery Contract included only when triggered.
- [ ] Five-section output contract and surgical context present.
