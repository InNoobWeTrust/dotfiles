# Planning and Shared Understanding

Lightweight discovery/planning guide. Does not activate formal specs, a delivery workflow, or a real team; exploration ≠ implementation permission. Scale effort to uncertainty and consequence.

Start in the active scope's `docs/`: read the taxonomy/glossary, formal ontology, sourced knowledge-graph facts, and guardrails (draft local glossary/ontology on new/nested projects when authorized). State any unresolved layer before relying on it.

## Start with a reverse interview

Start from settled decisions. For open consequential choices, present concrete alternatives and ask the smallest discriminating question—no intake forms. For execution boundaries, name target and effects (not just the tool). Close with a short readback: fixed, variable, permitted scope, return point. Never reopen settled choices.

- **Socratic & operational definitions:** clarify before asking *"why?"*. Define fuzzy terms by observable checks with two-sided counterexamples (false exclusions & inclusions).
- **Behavior ambiguity:** show the case where alternatives differ visibly and record the owner's decision in the governing requirement before coding/testing/dispatching.
- **Formal deltas:** when requirements define/change relationships, eligibility, or limits, draft the machine-checkable form (RDFS/Turtle, SHACL, SPARQL) plus a discriminating case and replay path; keep unresolved exceptions open and suggestions labeled.

### Customer-facing documents at new product kickoff

Ask once if not chosen: *BRD, wireframes/prototype, meeting minutes, or none?* Record the choice (including "none") in the brief and reuse it. Minutes only for real meetings. Internal FRD/SRS/user stories remain defaults for new products.

## Validate understanding before action (source walkthrough)

Reconcile working understanding with original sources—not the plan's restatement:

1. At intake, reconcile request + corrections with owning spec/change/study note; record affected requirement, source paths, and status before coding. Keep compatible prior constraints active.
2. Separate objective/hard invariants from proposed mechanism; define success & failure.
3. Verify factual claims and source versions (files, docs, interfaces, environment); log missing evidence as a gap.
4. For reused capabilities/patterns, justify fit and name what was rejected (familiarity ≠ fit).
5. Run a disconfirming check: strongest source-backed reason the interpretation/approach is wrong, including conflicts and affected consumers.
6. Fix the plan before acting; if new facts invalidate a settled choice, stop the affected unit and revise via its owner.

For consequential interpretation/direction: eligible proposal → separate validation against **original sources** (not just primary summary) → applicable authority. Record choice, revisions, conditions/invariants, uncertainty, pivot trigger, and validation evidence. Mechanical steps need only source ref + acceptance. This validates understanding/authority, not human-reserved permissions.

## Primary Planning

Before design/implementation, follow [Human stack approval](stack-approval.md) and (when artifacts could be mistaken for intent) [Source integrity](source-integrity.md).

- Establish problem, consumers, current → desired state, constraints, non-goals, authority, and observable success before picking a solution.
- Research accessible facts first; separate evidence, inference, reversible assumptions, and unresolved decisions.
- **Outside-view estimates:** anchor effort/timeline/risk in comparable historical outcomes before local adjustment; label missing base rates `UNVERIFIED`.
- Prefer the simplest adequate approach and existing capabilities. Explain consequential choices plainly (facts, unknowns, concrete example, alternatives, consequences). After stack approval, clear authorized work inside that unchanged stack needs no ritual re-gate.
- Primary retains intent, cross-boundary coherence, and settled record; workers return contract defects. New scope, public breaks, and reserved decisions require human approval. AFK adds no authority.

## Tactical Planning

- Trace files, symbols, and consumers first. Plan thin, independently useful outcomes with observable acceptance (incl. failure/recovery), ordered by verified dependencies.
- State scope, non-goals, behavior, checks, cleanup, and exit criteria. Use a short checklist for clear bounded tasks; add exact file deltas/roadmaps only when consumers, disjoint ownership, risk, or resumption need them.
- Make integration risks and reversible assumptions visible; leave local details to implementers. A handoff must cost less than the work it enables.

## Discovery and consumer boundaries

Work one consequential layer at a time, outside-in (3–5 high-impact questions is a ceiling, not a quota). Respect existing glossaries; resolve conflicting business meaning, not every variable name.

For rewrites, classify old semantics/interfaces as **delete** or **preserve**. Check root engineering docs: compatibility is OFF unless root explicitly enables it with scope (bare links, nested docs, or old tests are not opt-in; missing root = unknown, not OFF). Report caller-visible consequences; no reflex shims. Pause only dependent work when external contracts are unknown. Scope, safety, data, and recovery still apply when compat is OFF. Stop only the affected unit if evidence invalidates a plan/contract; verify against user-grounded criteria, not self-derived tests alone.
