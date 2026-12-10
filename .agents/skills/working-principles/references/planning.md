# Planning and Shared Understanding

Use this reference alone for lightweight discovery or planning. It does not
activate formal specifications, a delivery workflow or a real team. Scale effort
to uncertainty and consequence, not file count. Exploration and planning do not
authorize implementation; scientific exploration needs no software contract freeze.

Start each project request in the active scope’s `docs/`. Read the relevant taxonomy/glossary, formal ontology, sourced knowledge-graph facts and guardrails. On a new or nested project the agent drafts the required local glossary and ontology when writing is authorized. A research note can point to parent definitions, list the available observations and describe an open check. State where a layer is unresolved before relying on it.

## Start with a reverse interview

The builder should not have to anticipate every field in a brief. Start with what
they already decided. If a consequential choice remains open, give the concrete
alternatives and ask the smallest question that separates them. Use their answer
to choose the next question; do not make them fill in an intake form.

For example: “Cancelling could discard the edits or keep a draft for next time.
Which should the user see on reopening?” If the interaction itself is uncertain,
offer a choice of return point: “Would you like one working flow to try before I
extend it to the other screens?” For an execution boundary, name the target and
effects, not just the tool. A container network change does not change the host
access boundary. Close with a short readback: what is fixed, what the agent can
vary, where it may act, and what comes back. Do not reopen settled choices; if
there is no material gap, proceed to the agreed endpoint.

**Socratic sequencing & operational definitions:** Ask clarification questions before *"why?"* (which triggers defensiveness); probe assumptions, evidence, rival perspectives, implications, and meta-questions only where they move the decision. When a conclusion depends on a fuzzy term (*"fast"*, *"clean"*, *"loyal"*), define it by observable criteria and test it with two-sided counterexamples (false exclusions and false inclusions).

For a material behavior ambiguity, open the governing requirement or scenario
with the authorized reader. Show the case where the alternatives produce
different visible outcomes. Record the owner’s decision there before putting
the affected behavior into code, tests or worker assignments. Continue settled
work within the agreed endpoint.

When the owner states or corrects a project requirement, the agent writes the proposed wording and acceptance example in the existing brief, study note or change proposal. If a relationship, eligibility rule or limit determines the answer, draft its machine-checkable meaning using the project’s formal notation, such as an RDFS axiom in Turtle, SHACL constraint or SPARQL query. Add a case where a plausible reading gives a different result. Give the owner the proposed revision and a way to replay the check. Keep an unresolved exception open and a suggestion labeled as a suggestion.

### Customer-facing documents at new product kickoff

If the owner hasn't already chosen, ask once when starting a new product project:

> Which customer-facing materials do you want: a Business Requirements Document
> (BRD) about the business goals, users and scope; wireframes or a prototype to
> review the user flow; meeting minutes to capture decisions and actions; or none?
> You can choose more than one.

Record the selection, including “none,” in the project brief. Reuse it for later
features and fixes; don't produce materials the owner didn't select. If minutes
are selected, write them only for meetings that actually took place, using the
decisions made and actions assigned. This menu does not opt the project in or
out of internal functional requirements (FRD), software requirements (SRS) or
user stories with acceptance criteria: those are defaults for new products.

## Validate understanding before action (source walkthrough)

Before substantial implementation or a consequential choice, reconcile the
working understanding with sources, not with the plan's own restatement:

1. At intake, reconcile the request and later corrections with the owning spec, change or study note. Record the affected requirement, source paths and decision status before coding. On routine continuation, open that shared revision. Consult the necessary original wording for an uncaptured instruction, dispute or independent source audit. Keep earlier compatible constraints active.
2. Separate the objective and hard invariants from the proposed mechanism; state
   what would count as success and failure.
3. Check the factual claims and source versions the plan depends on: current
   files, documentation, interfaces, behavior and applicability to this revision
   and environment. Record unavailable evidence as a gap.
4. For reused capabilities, patterns or prior decisions, state why they fit this
   problem and what was rejected; familiarity is not fit.
5. Run a disconfirming check for the strongest source-backed reason the
   interpretation or approach is wrong, including conflicting requirements and
   affected consumers.
6. Correct the understanding and plan before the affected action or code. If new
   information invalidates a settled choice, stop the affected unit and revise
   through its owner.

When the interpretation or direction is consequential, apply the active
direction-eligibility policy: an eligible proposal, a separate validation
reconciled to the original sources (or the deciding authority's own validation
when it did not author the proposal), then the applicable authority. The
validator receives the original sources and the proposal, not the primary's
summary alone. Record the confirmed choice, source revisions, conditions and
invariants, uncertainty, what would change it and validation evidence in existing
task or project record. A section in the shared unit is sufficient. A mechanically settled step needs
no separate direction round; its explicit source reference and acceptance are
enough. This is bounded decision validation, not team activation; use the
applicable dispatch contract for the roles. It validates understanding and
decision authority, not permission; human-reserved decisions still require the
user.

## Primary Planning

Before solution design or implementation, follow [Human stack approval](stack-approval.md) for permitted discovery and approval or reuse of the same task’s unchanged stack.

When current artifacts could be mistaken for requirements, apply
[Source integrity](source-integrity.md) within this walkthrough: reconcile authority,
status and scope before dependent work, not after a large delivery is generated.

- Establish the problem, affected people/consumers, current behavior, desired
  outcome, constraints, non-goals, authority and observable success before choosing
  a solution. A plan request does not mean the solution is settled.
- Research available facts before asking questions only the user can answer.
  Distinguish evidence, inference, reversible assumptions and unresolved decisions.
- **Outside-view estimates:** Anchor effort, timeline, and risk expectations in comparable historical outcomes (*outside view*) before adjusting for local specifics rather than summing idealized step durations (*inside view*); label unavailable base rates `UNVERIFIED`.
- Prefer the simplest adequate approach and existing capabilities. Respect real
  code, conventions, bounded contexts and data models; avoid hypothetical scale.
- Explain consequential choices in plain language: relevant facts and unknowns,
  terms, a concrete example, alternatives and practical consequences. Ask only
  unresolved questions, then summarize the chosen model and uncertainty. Revalidate
  agreement if important context was missing; after human stack approval, clear
  authorized work inside that unchanged stack needs no repeated ritual gate.
- Retain intent, cross-boundary coherence and the settled record with the primary.
  Consequential interpretation or direction follows the active eligibility policy;
  workers return contract defects to that owner. New scope, broken public promises
  and reserved decisions still require human approval. AFK adds no authority.

## Tactical Planning

- Trace existing files, symbols and consumers before prescribing changes. Plan
  thin, independently useful outcomes with observable acceptance, including relevant
  failure/recovery behavior. Order dependencies so later work builds on verified results.
- State scope, non-goals, affected behavior, checks, cleanup and exit criteria.
  Use a short checklist in the existing record for a clear bounded implementation task. Add exact file deltas, concrete
  interfaces, a roadmap or separate phase files only when consumers, disjoint
  ownership, risk or resumption need them—not for ordinary helper choices.
- Make integration risks and reversible assumptions visible. Leave local details
  to implementers within agreed scope and contracts; avoid speculative features
  and abstractions. A handoff should cost less than the independent work it enables.
- For milestones and dependencies that need that detail, use an available phased-delivery capability or a phase/slice section in the shared plan covering outcome, independently useful units, writable ownership, observable acceptance, dependency order, stops and continuation state. Both routes are usable without team activation.

## Discovery and consumer boundaries

Discuss one consequential layer at a time, outside-in. A small set of high-impact
questions is usually better than an exhaustive interview; three to five is a
ceiling for a deep round, not a quota. Respect an existing glossary and resolve
conflicting critical business meaning, not every variable name.

For rewrites, classify old semantics/interfaces as **delete** or **preserve**.
Check root engineering docs: compatibility is OFF unless the root explicitly
enables it and names its scope; a bare link, nested document or old test is not
opt-in. Missing root evidence is unknown, not OFF. Report affected consumers and
caller-visible consequences; do not add shims or retain old behavior by reflex.
Investigate unknown required current/outside-consumer contracts proportionately
and pause only dependent work. Scope, safety, data and recovery still apply when
compatibility is OFF. After stack approval, agree on required current signatures,
errors and schema before independent implementation where coordination needs them.

If evidence invalidates a plan or contract, stop only the affected unit, explain
the defect and revise through its owner. Verify outcomes against user-grounded
criteria, not solely tests derived from the implementation. Report missing evidence
instead of treating a plan, specification or status label as proof of delivery.
