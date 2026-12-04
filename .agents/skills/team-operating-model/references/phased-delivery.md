# Proportionate Phased Delivery

This method can be used independently by a solo agent or another skill. Reading
this reference does not activate the Team Operating Model or require a team.
Follow the actual task's authority and runtime restrictions.

## Select the smallest useful delivery shape

- A bounded coherent change can use an inline outcome, scope, acceptance checks,
  and implementation contract. Multiple files alone do not require phase files.
- For several dependent steps, keep an Active Milestone Packet: the current
  outcome, must-ship scope, non-goals, invariants, dependencies, approved choices,
  verification, and unresolved decisions. Detail only the active milestone.
- Add a roadmap for multiple milestones; keep later milestones outcome-level.
- Use separate phase files for independently delegated or resumable units when
  shared state needs them, not as a universal artifact requirement.

## Product change planning

Start with the owner's intent, the current product promise, the proposed change and who may approve it. In a planning prompt, name the permitted research and draft locations; code, the current spec and the approval record are not planning outputs. If asked only to plan, return the proposal and stop. For an authorized repair of an already specified defect, use the existing requirement rather than reopening the product decision.

### Bring the owner one proposal

| Responsibility | Contribution to the decision |
|---|---|
| Business analyst | Identify the user's problem, the rule that would solve it, a concrete example and the nearest wrong outcome. Mark unanswered questions as questions, not requirements. |
| Coach architect | Check feasibility against the principal engineer's constraints. Compare the viable options, recommend one, and say which evidence would change the recommendation. |
| Product/delivery lead | Assemble the change and its exclusions, propose its priority and milestone exit condition, and name affected capabilities or dependencies. Maintain the roadmap and board; do not assume the owner's decision rights. |

These are jobs, not a required number of personas or separate reports. Someone other than the author checks the combined proposal against the original request and current spec. Resolve routine findings inside the team. The founder/product owner decides vision, priority and scope; the principal engineer validates the technical proposal where that decision is reserved. One person may hold both responsibilities. Record the **actual approval source, change revision and unit** in the work handoff. A draft, a checked box, a card move or an agent's assertion is not owner approval or permission to implement.

### File by product purpose

Use the project's existing owner for each document. If none exists, these are example paths relative to the project root, not a tree to scaffold. Keep names and headings about the product, not the tool used to edit it.

For a new product, maintain the FRD, SRS and user stories by default alongside the roadmap, capability specs, changes, decisions and delivery board. In a small project the FRD and SRS can be two named sections of one requirements document. Split them when readers, owners or approval paths differ. Keep each rule in one place and link to it; no separate file is required per story.

Customer-facing materials are a separate choice. At project kickoff, reuse the owner's selection or ask once which they want: a BRD (business goals and scope), wireframes or a prototype, meeting minutes, any combination, or none. Record the choice in the project brief. Don't repeat the question per feature or generate unselected materials. Write minutes only for meetings that took place.

| Document | Example | What belongs here |
|---|---|---|
| Functional Requirements Document (FRD) | `docs/product/requirements.md`, FRD section | What users can do: workflows, business rules and use cases. Refer to the capability specs that own the detailed behavior. |
| Software Requirements Specification (SRS) | `docs/product/requirements.md`, SRS section | What engineering must deliver and verify: precise behavior, interfaces, data rules, and performance or security constraints that apply to this release. Reference the functional rule; don't invent targets or prescribe an implementation. |
| User story | In the owning capability spec or change proposal | Who needs the change, what they want and why, with observable acceptance criteria. Reuse an existing scenario rather than copying it into a second backlog. |
| Roadmap | `docs/product/roadmap.md` | Open with a fenced Mermaid `timeline`: one `ID : short user outcome` entry per milestone (e.g. `M1 : Reopen saved work`). Match the IDs and order to the milestone details below. Give the active milestone an observable exit condition and link the changes that deliver it; leave later milestones at outcome level. |
| Capability spec | `docs/product/capabilities/exports.md` | Current accepted behavior and scenarios. A failing implementation does not redefine the promise. |
| Change proposal | `docs/product/changes/C17-cancel-export.md` | Why, current requirement and revision, proposed delta, non-goals, and the decision. Use only the relevant `ADDED`, `MODIFIED`, `REMOVED` or `RENAMED` requirements; a modification includes the full resulting requirement and its retained scenarios. |
| Delivery board | `docs/product/board.md` | A fenced Mermaid `kanban` block with one card per change ID; link the ID to its proposal below the block. Move it on an actual event: proposed, approved to build, in progress, in review, verified, accepted. Show blockers; define what starts and finishes work. |

For example, a requester wants to cancel a queued export so an unwanted download is not published. The change proposal can keep that story with its acceptance scenario:

```markdown
## ADDED Requirements
### Requirement: Cancel a queued export
The service SHALL NOT publish a download after it confirms cancellation.

#### Scenario: The export worker retries
- **WHEN** the worker retries an export whose cancellation was confirmed
- **THEN** no download becomes available
```

The product board answers “what is happening to C17?” The session board tracks agent assignments and requests. Do not copy retries, transcripts or private approval records into product docs or make a second spec for a tool.

### Deliver, adapt and sync

- **Build against the agreement.** On dispatch or resume, identify the approved revision, unit, permitted actions and exclusions in the prompt. Reuse unchanged approval; no approval for this unit means no implementation. A different reviewer compares the actual effects and observed behavior to the original request and that revision. A passing happy path does not settle the retry scenario above.
- **Defect or internal workaround:** the reviewer returns the failing case; the primary coordinates a bounded repair and independent recheck. An alternative mechanism is fine if it preserves the promise *and* approved technical constraints. A scheduling change updates the forecast and board, not the capability spec.
- **Changed promise or constraint:** pause only the affected work. Revise the proposal against its baseline, retain the earlier decision, and show the options and milestone impact. Reuse unaffected work; obtain the owner's decision on the material delta and recheck affected evidence. Return only decisions the owner reserved or blockers the team cannot safely resolve, not every failed check.
- **Verified is not accepted.** After owner acceptance and authority to sync, the product/delivery lead reconciles the approved delta with the current capability spec, updates any affected FRD or SRS sections and linked stories, and updates the milestone and card. Preserve unrelated edits. If the baseline has since changed incompatibly, surface the conflict rather than overwriting it. The builder does not change the agreement to pass review.

## Lifecycle

1. **Frame:** Establish the problem, actual reader/user outcome, declared delivery phase and exposure (prototype, MVP/first real users, production, or explicitly unknown), core real-user outcomes and non-goals, scope and authority. Phase calibrates depth; it never waives the Never Defer obligations below. Do not infer prototype or production from silence; ask only for missing phase/exposure that changes the current decision.
2. **Discover:** Verify constraints and important unknowns before committing.
3. **Roadmap:** Order independently useful milestones only if needed.
4. **Calibrate:** Separate must-ship, may-defer, and never-defer requirements.
5. **Slice:** Choose the thinnest usable end-to-end outcome; see [Slicing](slicing.md).
6. **Deliver:** Implement, verify against prior criteria, review and correct.
7. **Learn:** Record observed gaps and decide KEEP, ADJUST, ADVANCE, STOP or REDIRECT.

Never defer evidence-backed core outcomes, safety/privacy/security obligations,
data integrity, legal constraints, recovery promises or approved public contracts.
Hypothetical scale, elegance and speculative extension points are not invariants.
Do not prebuild future milestones' infrastructure.

Start from core real-user use cases; add engineering structure as evidence and declared obligations require. For a genuine scope-versus-risk trade-off, an available decision-support capability or a bounded PM/PO/QA lens may advise; no panel is required and its absence is not a blocker.

## Formal artifacts are independent choices

| Artifact | Positive reason to use it |
|---|---|
| PRD (durable product-intent artifact from an available product-owner capability, or an inline product brief) | Contested product outcome, scope or stakeholder priorities need durable agreement. |
| TRD (durable technical-constraint artifact from an available architecture capability, or an inline technical contract) | Cross-system technical or operational coordination needs durable contracts. |
| BDD (executable behavior/acceptance examples from an available behavior-spec capability, or inline examples) | Ambiguous, public or safety-relevant behavior benefits from explicit executable examples. |
| ADR | A consequential, hard-to-reverse architecture choice has competing viable options. |

The default FRD, SRS and stories don't require any of these additional artifacts.
Choose them independently. Use repository-required formats and requested
specifications; do not generate a document cascade.

## Delivery contract

Record proportionately in the existing task context or packet:

```text
Objective and observable outcome:
Delivery phase and exposure (prototype, MVP/first real users, production, or explicitly unknown); core real-user outcomes and non-goals:
Must ship / may defer / never defer:
In-scope and out-of-scope boundaries; prerequisites:
Acceptance criteria and required evidence:
Hard invariants and recovery/compatibility obligations:
Approved behavior, affected consumer interfaces and materialization choices:
Current unit, authority owner, stop conditions:
Review/corrective-pass budget and escalation:
```

Concrete signatures/schemas are necessary where consumers or independent
implementers need a fixed interface. Exact file deltas are useful for disjoint
write ownership; an authorized directory boundary may suffice for exploration
or tightly coupled implementation. Do not invent unresolved business semantics.

Track material cross-slice compromises in the packet, not a second registry:
ID, decision, delivery benefit, protected invariant, impact/guardrail, owner and
authority, revisit trigger, target and status. Small local notes stay local.

## Bounded review, not endless polishing

Declare the review budget before a slice: ordinarily one acceptance pass plus
predeclared specialist checks, one corrective pass and one targeted recheck.
A small content-only change ordinarily needs one bounded acceptance check.
When evidence invalidates the plan or the budget is exhausted, explicitly ADJUST
the scope/plan or escalate; do not reset an unchanged loop. These are per-slice
job controls, not an aggregate task lifetime limit. Safety and required evidence
cannot be waived to fit a budget. Green checks mean ready for user acceptance,
not that the user has accepted.
