# Proportionate Phased Delivery

Standalone method—reading this reference does not activate Team Operating Model or require a team. Follow actual task authority and runtime limits.

## Select the smallest useful delivery shape

- **Bounded change:** outcome, scope, checks, and contract in one section of an existing scoped doc.
- **Dependent steps:** Active Milestone Packet (outcome, must-ship, non-goals, invariants, dependencies, approved choices, verification, unresolved decisions). Detail only the active milestone.
- **Multiple milestones:** add a roadmap; keep later milestones outcome-level.
- **Separate phase files:** only for independently delegated or resumable units needing shared state.

## Product change planning

At intake, resolve project/subproject `docs/` glossary and formal ontology; follow relevant fact sources and guardrails. In production-bound work link them and executable checks to the affected requirement and milestone.

Start with owner intent, current product promise, proposed change, and approval authority. In a planning prompt, name permitted research/draft locations (code, current spec, and approval record are not planning outputs). Planning-only requests stop at the proposal. Already-specified defect repairs use the existing requirement.

### From conversation to owner verification

Before dispatching implementation or making the first code edit, make governing files discoverable from the owning change/spec/study note and show the owner the relevant paths. Write new conversation requirements/corrections there first (reusing requirement ID and proposal). Record ideas as ideas; if two plausible readings change the outcome, show the distinguishing case and leave just that decision open.

1. **Draft the rule:** give an observable acceptance example. Where membership, relationship, eligibility, or constraint determines the answer, author the proposed machine-readable delta (Turtle RDFS axiom, SHACL shape, or SPARQL query) reusing stable domain IDs.
2. **Prepare the owner's check:** link requirement and scenario to exact model revision and named rule. Supply ready-to-run synthetic inputs, command (graph + inference setting), and expected vs. observed results for positive and distinguishing cases. Run available checks; mark missing evidence/validator `UNVERIFIED`. Use separate behavior tests for runtime code.
3. **Ask for a decision on meaning:** show plain-language change, formal diff, and user-facing outcome delta. Track tool results and owner decision separately; keep pending until owner responds. Acceptance of meaning grants only the authority actually given.

| Requirement and source wording | Candidate rule and scenario | Agent evidence | Owner decision |
|---|---|---|---|
| RF-1 · "It must be below 1000." | C17 r2 · `shop:RefundShape`, `sh:maxExclusive 1000` · refund of 1000 | Conforms under r1, violates under r2; link shapes, input, commands, reports. | Pending audit of r2 |

### Bring the owner one proposal

- **Business analyst:** user problem, rule, concrete example, nearest wrong outcome; unanswered questions stay questions.
- **Coach architect:** feasibility, viable options, one recommendation, disconfirming evidence.
- **Product/delivery lead:** change + exclusions, priority, milestone exit condition, affected capabilities/dependencies, roadmap/board upkeep (never assumes owner decision rights).

Someone other than the author checks the combined proposal against the original request and current spec. Record the **actual approval source, change revision, and unit** in the handoff; a draft, checked box, card move, or agent claim is never owner approval.

File layout, artifact table, example requirement delta, and deliver/adapt/sync workflow → [Product change artifacts](product-change-artifacts.md).

## Lifecycle

1. **Frame:** problem, reader/user outcome, delivery phase/exposure (`prototype`, `MVP/first real users`, `production`, or `unknown`), core outcomes/non-goals, scope, authority.
2. **Discover:** verify constraints and unknowns before committing.
3. **Roadmap:** independently useful milestones only if needed.
4. **Calibrate:** separate must-ship, may-defer, and never-defer.
5. **Slice:** thinnest usable end-to-end outcome ([Slicing](slicing.md)).
6. **Deliver:** implement, verify against prior criteria, review, correct.
7. **Learn:** `KEEP`, `ADJUST` (one bounded delta), `ADVANCE`, `STOP`, `REDIRECT`, or `DISCARD` (closes branch without retaining downstream work).

**Never defer:** evidence-backed core outcomes, safety/privacy/security, data integrity, legal constraints, recovery promises, approved public contracts. Do not prebuild future milestones' infrastructure.

## Formal artifacts are independent choices

| Artifact | Positive reason |
|---|---|
| PRD | Contested product outcome, scope, or stakeholder priorities need durable agreement. |
| TRD | Cross-system technical/operational coordination needs durable contracts. |
| BDD | Ambiguous, public, or safety-relevant behavior needs executable examples. |
| ADR | Consequential, hard-to-reverse architecture choice has competing viable options. |

Default FRD/SRS/stories require none of these extras; never generate a document cascade.

## Delivery contract

```text
Objective and observable outcome:
Delivery phase & exposure (prototype/MVP/production/unknown); core outcomes & non-goals:
Must ship / may defer / never defer:
In-scope & out-of-scope boundaries; prerequisites:
Acceptance criteria and required evidence:
Hard invariants and recovery/compatibility obligations:
Approved behavior, affected consumer interfaces, materialization choices:
Current unit, authority owner, stop conditions:
Review/corrective-pass budget and escalation:
```

Track material cross-slice compromises in the packet (ID, decision, benefit, protected invariant, impact/guardrail, owner/authority, revisit trigger, target, status).

## Bounded review

Predeclare review budget per slice (typically 1 acceptance pass + predeclared specialist checks + 1 corrective pass + 1 targeted recheck). When invalidated or exhausted, explicitly `ADJUST` or escalate—never reset an unchanged loop. Safety and required evidence cannot be waived to fit a budget. Green checks mean ready for user acceptance, not accepted.
