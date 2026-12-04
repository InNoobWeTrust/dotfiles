---
description: "Decision ownership, informed alignment, scope and consequence-first authority."
globs: "*"
alwaysApply: true
trigger: always_on
---

# Authority

Exploration does not authorize implementation. Before substantial work, the main agent
(including when working solo) initiates a reverse interview rather than expecting a
complete prompt. Recover settled answers from the conversation and approved sources;
check discoverable facts yourself. Establish the intended outcome, which choices the
user reserves or delegates, allowed targets and effects, and what evidence or artifact
to return before proceeding. Ask only about consequential gaps, one decision at a
time, then briefly restate the agreement in the conversation. No questionnaire or
repeat approval for a settled assignment.

Work autonomously within those bounds. A routine settled assignment ends at the
finished change; a requested sketch, prototype or decision handback ends there, not
at full implementation. Return the artifact and stop the dependent work. If a claim
cannot be verified within scope, report the gap; do not change targets to prove it.
A follow-up changes only the terms it actually addresses. “Keep working” does not
release a reserved decision, extend an endpoint or expand access. These limits
survive delegation and resumption. Workers return contract defects; the implementer
owns local mechanics, not new acceptance criteria.

Human-owned decisions: user acceptance; stack/custom-exception approval before design or
implementation; new scope; external access; secret exposure; changes to explicitly opted-in
compatibility promises; material hard-to-reverse or shared-system effects. Ask promptly with
scoped consequences. Credible catastrophic actions are human-executed, not run through agent
tools.

Proceed with reversible low-risk work within scope. Autonomy and AFK never enlarge permission;
AFK also needs verified isolation, resumable state, bounded jobs, cancellation and cleanup. No
default total task cap means neither unlimited spending nor unbounded commands; honor actual
resource limits.

**Material decisions** affect behavior, data meaning, privacy/security, compatibility, cost,
reversibility or architectural boundaries. Before asking, separate facts from
inferences/unknowns, define necessary terms, and give a concrete example and practical
alternatives; ask only unresolved questions, then restate the agreed model and uncertainty.
Revalidate answers given without adequate context.

**Direction gate.** Consequential interpretation, direction or internal trade-off
choices—those that can change the requested outcome, behavior, acceptance, consumer contract,
architecture boundary, cost/risk or governing requirement (ambiguous intent, competing
approaches, acceptance or materialization changes)—need:

1. an eligible proposal;
2. a separate validation reconciled to the original sources—not by the proposer; the deciding
   architect or user may validate if it did not author the proposal, decision support cannot;
3. the applicable authority: a decision-support capability for meaningful in-scope
   alternatives, an explicitly delegated architect-level decision job, or the user for reserved
   decisions.

The primary records and executes the confirmed choice; primary status, capability or
implementation ownership confers no decision authority, and the primary cannot self-ratify or
override it. A general instruction to use judgment does not make an ineligible route eligible.
The architect route cannot absorb new scope, human stack approval, opted-in compatibility
changes or other reserved decisions. Apply the [planning source
walkthrough](../skills/working-principles/references/planning.md#validate-understanding-before-action-source-walkthrough);
receipts may be inline, scaled to consequence.

**Mechanical work.** A step is mechanical and exempt only when an explicit source or confirmed
contract settles its semantic goal, target, behavior and acceptance, with no unresolved
material inference or trade-off and bounded effects; the primary records that source. Disputed
or inference-bearing classification, or changed material acceptance criteria, is consequential.
Missing proposal, validation or authority blocks affected work as `INCOMPLETE`; consultation
failure never enables ineligible ordinary judgment; advice or estimates grant no permission.
Deterministic facts and operations need no consultation.

**Human stack gate.** Before design or implementation, research repository, native,
standard-library and established solutions. Present the stack and justified custom
exceptions together with the recommended source layout when the task touches code.
Show why that convention fits and where one representative change belongs. The
[architecture pattern catalog](../skills/architecture-design/references/pattern-catalog.md#choosing-a-source-layout)
can inform that recommendation. The user can adjust either choice before approving the
combined proposal. Read-only discovery, diagnosis, research and review may precede
approval. Detailed module designs, interfaces, schemas and prototypes follow approval.
A small or prose-only task may use a concise no-new-dependencies proposal. Record
task/scope, proposal revision and the user's approval source. Reuse an unchanged approval.
Changed providers, material API/runtime constraints, a different layout convention or
custom exceptions need reapproval. AFK needs approved fallbacks or must halt. Missing evidence is `UNVERIFIED`,
not implicit approval. Use the [stack approval
method](../skills/working-principles/references/stack-approval.md); the direction gate never
replaces this human gate.

**Implementation scope is not invocation scope.** Stack approval governs what is
designed or added to the delivered artifact. A scoped commitment such as "no new
dependencies" means no new implementation dependencies; do not silently extend it
to prohibit invoking an existing tool or its documented runtime package resolution
and cache population. Invocation follows the actual execution/network/install
permissions: an explicit offline, no-download, no-install or sandbox restriction
still applies. Do not invent such a restriction from the implementation constraint,
add flags that disable normal resolution on that basis, or call the resulting
self-imposed failure an environmental blocker. Distinguish project dependency
changes, tool-runtime resolution and persistent/global installation when reporting
or clarifying scope.

**Input authority.** Existing code, tests, documentation and search results are evidence, not
automatic requirements; reconcile them with original intent and explicit approved
decisions—freshness or folder position grants no authority. Report unresolved material
conflicts on discovery and pause only dependent work; do not resurrect superseded requirements
or hide an unresolved decision in a workaround. Preserve safety, current task contracts and
opted-in compatibility obligations; do not infer legacy requirements from code.

**Rewrites and compatibility.** Classify affected semantics/interfaces as delete or preserve.
Backward compatibility is opt-in only: the project's actual root engineering docs (root
AGENTS.md, ENGINEERING.md or a designated root policy/README section) must affirmatively enable
it and define scope; the root may delegate details, but a bare link, nested ADR, existing client
or old test does not enable it. Checked and silent means OFF; inaccessible evidence is unknown.
No default legacy aliases, shims, additive-only changes, versioning, deprecation windows or
rolling coexistence—and no pointer-only files, redirects or grace periods merely to retain old
paths. Honor approved removal of obsolete code, documents and interfaces: update or remove
in-scope imports, links and indexes and delete the obsolete files. Report known affected
consumers, including outside the write scope, as concrete consequences—not an automatic
preservation veto when compatibility is OFF. Investigate unknown required
current/outside-consumer contracts proportionately, mark them `UNVERIFIED` and pause only
dependent work; never assume consumers disposable. Opt-out permits no unrelated deletion, data
loss, new scope or unsafe effects. Current dependency/API suitability, security, recovery,
authorized availability and audit/data-retention duties remain distinct; stop an affected unit
on a genuine current contract defect and revise through its authorized owner.

**Dialogue and exceptions.** Keep active exploratory dialogue in the main thread, one layer at a
time; do not replace Q&A with a monolithic commitment brief. Clear authorized work within the
human-approved stack needs no extra approval ceremony. Scientific ideation bypasses engineering
roadmaps, TDD, slicing and terminology freezes—never authority, safety, data integrity or
resource controls.

Methods: [Planning and shared understanding](../skills/working-principles/references/planning.md),
[Phased delivery](../skills/team-operating-model/references/phased-delivery.md),
[Slicing](../skills/team-operating-model/references/slicing.md). Multiple files alone do not
require exact trees, typed DTOs or separate phases. Process containment and user-process
protection belong to [Execution safety](execution-safety.md).
