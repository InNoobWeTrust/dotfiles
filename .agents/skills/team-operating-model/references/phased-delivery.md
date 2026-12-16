# Proportionate Phased Delivery

This method can be used independently by a solo agent or another skill. Reading
this reference does not activate the Team Operating Model or require a team.
Follow the actual task's authority and runtime restrictions.

## Select the smallest useful delivery shape

- A bounded change can keep its outcome, scope, checks and implementation contract in one section of an existing scoped document. An existing accepted section can suffice as written.
- For several dependent steps, keep an Active Milestone Packet: the current
  outcome, must-ship scope, non-goals, invariants, dependencies, approved choices,
  verification, and unresolved decisions. Detail only the active milestone.
- Add a roadmap for multiple milestones; keep later milestones outcome-level.
- Use separate phase files for independently delegated or resumable units when
  shared state needs them, not as a universal artifact requirement.

## Product change planning

At intake, resolve the project or subproject’s `docs/` glossary and formal ontology. Follow their relevant fact sources and guardrails through the active request, including during lightweight discovery. In production-bound work link those sources and executable checks to the affected requirement and milestone. Recheck research evidence and pending interpretations before adopting them into the accepted product spec.

Start with the owner's intent, the current product promise, the proposed change and who may approve it. In a planning prompt, name the permitted research and draft locations; code, the current spec and the approval record are not planning outputs. If asked only to plan, return the proposal and stop. For an authorized repair of an already specified defect, use the existing requirement rather than reopening the product decision.

### From conversation to owner verification

Before dispatching implementation or making its first code edit, the agent makes the governing files discoverable from the owning change, spec section or study note and shows the owner the relevant paths. Reuse current sources. When the conversation introduces a new requirement or correction, the agent writes the draft there first. Reuse the requirement ID and the project’s brief or numbered change proposal. Summarize the requirement for the project’s readers, preserving the actors, units, exceptions and boundaries the owner specified. Keep the original source in its authorized scope. Record ideas as ideas. If two plausible readings change the outcome, show the distinguishing case and leave just that decision open.

1. **Draft the rule.** Give the requirement an observable acceptance example. Where membership, a relationship, eligibility or a constraint determines the answer, author the proposed machine-readable delta alongside the change or in the project’s existing draft revision. Reuse stable domain identifiers. Use an RDFS axiom in Turtle for what follows, a SHACL shape for what a supplied record must satisfy, or a SPARQL query for the question being answered. A qualitative goal can stay in the brief with its review method. At a planning-only return point, supply the formal draft in the authorized proposal or inline.
2. **Prepare the owner's check.** In that same proposal, link the requirement and story or scenario to the exact model revision and named rule. Supply ready-to-run synthetic inputs, the command with its graph and inference setting, and expected versus observed results for a positive case and a case that should produce a different answer. Name the records the check covers and any open exception. Show the case that distinguishes old and new readings. Run the available checks. If evidence or a validator is missing, supply the draft and replay instructions with the affected result marked `UNVERIFIED`. Use separate behavior tests to verify that the running product implements the rule.
3. **Ask for a decision on meaning.** At the existing review point, show the plain-language change, formal diff, and the outcome that would change for a user. The owner verifies the interpretation, can rerun or vary a case, and may accept that revision, correct it, reject it or defer it. Track tool results and the owner's decision separately. Keep the decision pending until the owner responds. Record an owner-run check only when the owner reports it. Acceptance of meaning grants only the authority the owner actually gave.

A requirement can fit in one row of the proposal.

| Requirement and source wording | Candidate rule and scenario | Agent evidence | Owner decision |
|---|---|---|---|
| RF-1 · “It must be below 1000.” | Change C17 r2 · `shop:RefundShape`, amount `sh:maxExclusive 1000` · refund of exactly 1000 | Same input conforms under r1 and violates the limit under r2. Link both shapes, the shared input, commands and reports. | Pending audit of r2 |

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
| Functional Requirements Document (FRD) | `docs/product/requirements.md`, FRD section | User goals, workflows and use cases. Link the accepted rule and the capability scenario for each modeled decision. |
| Software Requirements Specification (SRS) | `docs/product/requirements.md`, SRS section | Release obligations for behavior, interfaces, data, performance and security. Link each modeled criterion to its reviewed definition and relevant product test. |
| User story | In the owning capability spec or change proposal | Who needs the change, what they want and why, with observable acceptance criteria. Reuse an existing scenario rather than copying it into a second backlog. |
| Roadmap | `docs/product/roadmap.md` | Open with a fenced Mermaid `timeline`: one `ID : short user outcome` entry per milestone (e.g. `M1 : Reopen saved work`). Match the IDs and order to the milestone details below. Give the active milestone an observable exit condition and link the changes that deliver it; leave later milestones at outcome level. |
| Capability spec | `docs/product/capabilities/exports.md` | Current accepted behavior and scenarios. A failing implementation does not redefine the promise. |
| Change proposal | `docs/product/changes/C17-cancel-export.md` | Why, current requirement and revision, proposed delta, non-goals, and the decision. Use only the relevant `ADDED`, `MODIFIED`, `REMOVED` or `RENAMED` requirements; a modification identifies the resulting requirement and each retained scenario. For a modeled clause, reference the proposed formal revision. |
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

Use the same requirement ID wherever the decision affects delivery. The FRD records business intent. For a modeled rule, the accepted formal source owns the precise definition. The FRD, SRS and capability scenarios refer to its identifier and revision. Keep release obligations and the tests of actual behavior in the spec. The proposed change holds the delta and audit evidence. Link that change from the active milestone or board card when its scope, exit condition or status is affected. A small project can keep these as sections of one document.

The product board answers “what is happening to C17?” The session board tracks agent assignments and requests. Do not copy retries, transcripts or private approval records into product docs or make a second spec for a tool.

### Deliver, adapt and sync

- **Build against the agreement.** On dispatch, identify the unit, shared entry and revision, permitted effects, exclusions and required check. The builder and reviewer open that entry and the relevant linked sources. On resume, confirm the revision is still authorized and reopen changed sources before affected work. Reuse unchanged approval; no approval for this unit means no implementation. A different reviewer compares the actual effects and observed behavior to the original request and that revision. A passing happy path does not settle the retry scenario above.
- **Defect or internal workaround:** the reviewer returns the failing case; the primary coordinates a bounded repair and independent recheck. An alternative mechanism is fine if it preserves the promise *and* approved technical constraints. A scheduling change updates the forecast and board, not the capability spec.
- **Changed promise or constraint:** pause only the affected work. Revise the proposal against its baseline and keep the earlier decision with its revision. For a correction to a modeled rule, keep its ID, update the draft wording, formal artifact and affected scenarios together, and rerun the distinguishing cases. Show the options and impact on the active milestone or card. Reuse unaffected work, recheck affected evidence and obtain the owner’s decision on the material delta. Return only decisions the owner reserved or blockers the team cannot safely resolve, not every failed check.
- **Verified is not accepted.** After owner acceptance and authority to sync, the product/delivery lead reconciles the approved delta with the current capability spec, updates any affected FRD or SRS sections and linked stories, and updates the milestone and card. Include the accepted formal delta in that sync. Check the text and model against their baselines before writing, then rerun the linked checks. Update affected glossary or knowledge-base pointers to the accepted revision. Preserve unrelated edits. If the baseline has since changed incompatibly, surface the conflict rather than overwriting it. The builder does not change the agreement to pass review.

## Lifecycle

1. **Frame:** Establish the problem, actual reader/user outcome, declared delivery phase and exposure (prototype, MVP/first real users, production, or explicitly unknown), core real-user outcomes and non-goals, scope and authority. Phase calibrates depth; it never waives the Never Defer obligations below. Do not infer prototype or production from silence; ask only for missing phase/exposure that changes the current decision.
2. **Discover:** Verify constraints and important unknowns before committing.
3. **Roadmap:** Order independently useful milestones only if needed.
4. **Calibrate:** Separate must-ship, may-defer, and never-defer requirements.
5. **Slice:** Choose the thinnest usable end-to-end outcome; see [Slicing](slicing.md).
6. **Deliver:** Implement, verify against prior criteria, review and correct.
7. **Learn:** Record observed gaps and decide KEEP, ADJUST (one bounded delta), ADVANCE, STOP, REDIRECT or DISCARD. `DISCARD` closes the branch; it does not silently retain downstream work.

Never defer evidence-backed core outcomes, safety/privacy/security obligations,
data integrity, legal constraints, recovery promises or approved public contracts.
Hypothetical scale, elegance and speculative extension points are not invariants.
Do not prebuild future milestones' infrastructure.

Start from core real-user use cases; add engineering structure as evidence and declared obligations require. For a genuine scope-versus-risk trade-off, an available decision-support capability or a bounded PM/PO/QA lens may advise; no panel is required and its absence is not a blocker.

## Formal artifacts are independent choices

| Artifact | Positive reason to use it |
|---|---|
| PRD (durable product-intent artifact from an available product-owner capability, or a brief in the shared change record) | Contested product outcome, scope or stakeholder priorities need durable agreement. |
| TRD (durable technical-constraint artifact from an available architecture capability, or a contract section in the shared change record) | Cross-system technical or operational coordination needs durable contracts. |
| BDD (executable behavior/acceptance examples from an available behavior-spec capability, or examples in the shared change record) | Ambiguous, public or safety-relevant behavior benefits from explicit executable examples. |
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
