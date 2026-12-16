# Delegated research, building, and release evaluation

Before every worker launch, apply the handoff instructions in §2 of the main skill or an available dispatch capability's worker contract. Real workers are mandatory: primary plus at least one separately executed worker with current task-relevant evidence. Crowd deliberation remains optional within that team, not permission for solo delivery. Apply [Persistent coordination](../persistent-coordination.md). Unavailable delegation or missing required worker evidence blocks affected work; no simulated fallback or permission bypass.

## Division of responsibility

The primary owns the outcome, decision authority, bounded contracts, integration, evidence, and handoff. Delegate checkable slices, not the entire goal without constraints. Workers receive accessible instructions/skill-discovery pointers, not an assumption that they inherited the parent conversation.

| Work | Worker contract | Primary action |
|---|---|---|
| Research | Bounded question, permitted sources/network, evidence and uncertainty; no edits | Compare evidence, decide in-scope choices, document consequential rationale |
| Implementation | One approved slice, exact contracts/files, approved materialization choices and accessible language/API reference sources, existing domain verification requirements | Integrate and verify actual API reuse; reapprove contract defects before redispatch |
| Execution/E2E | Fixed checks/journeys, authorized isolated environment and resource controls | Validate receipts; do not let the executor silently alter assertions |
| Independent review | One distinct perspective (different agent/subagent instance than primary and implementers), declared rubric, current artifact/evidence; read-only. One instance = one perspective; simulated panels not independent. For substantial work, include goal-alignment reviewer with original request/feedback. If perspectives ambiguous, identify candidates and consult independent generalist reviewer by default - do not skip; only STOP_INPUT_AMBIGUOUS if specialized judgment materially required and no qualified reviewer identifiable. | Challenge findings, resolve blockers, recheck changed surface |

Use concurrency only after a fan-out admission check establishes disjoint ownership of writes and the behavior contracts they depend on. Reserve or freeze shared contracts; serialize overlapping writes, mutating runs and dependent tasks. Name hidden shared surfaces in the contract (for example manifests, registries, exports, migrations, glossary/ontology, ports or databases), then run combined-tree integration and duplicate-concept checks. A worker PASS predating merge integration is stale for those shared effects. Bound every worker's actions; no nested delegation unless separately authorized and controlled. Commands still need the sandbox and per-job execution envelope.

## Research-to-build handoff

Keep outcome/invariants fixed while choices are being investigated. The primary records a decision with source/experiment evidence, concrete contract, authority, risks, and validation. For substantial implementation, reference the approved active phase file and scoped file tree required by domain governance. A worker finding an unworkable contract returns `INCOMPLETE: CONTRACT_DEFECT`; the primary revises inside authority or stops only the affected boundary.

Product-facing decision notes go in product docs; execution packets/checkpoints/consensus go in task memory. Do not expose full worker transcripts or ask the user to become integrator.

Before **any design or implementation**, the primary researches and presents the
existing/native/standard-library and established tools/APIs, relevant constraints/
sources, alternatives and custom insufficiency; explicit HUMAN approval is required.
Read-only discovery/research/review may precede it, not schemas/interfaces/module
plans/prototypes. Primary plan approval, architect decisions and consultation cannot
replace it. A concise prose/no-new-dependency proposal still needs approval.
Link the materialization contract from the approved scoped unit. It records task/scope, proposal
revision, human approval source/conditions, capability → tool/library/API, current
version/runtime suitability, accessible sources, dependency-edit scope, justified
custom exceptions, prohibited substitutions and reuse evidence. Link the applicable rows and approval receipt on handoff or replacement, including for atomic patches. Reuse unchanged same-task approval; changed providers/material API/
runtime constraints or custom exceptions require HUMAN reapproval. Missing approved
tool means stop affected work, not custom/mock fallback; AFK needs approved fallbacks
or a halt. Installation/network effects still need scoped authority. Evaluators
compare actual API calls and relevant behavior, not imports or green tests alone,
and report every library-free unit plus numerical reuse-policy deductions directly
to the user, even when custom work is approved.

## Evaluator-to-optimizer handoff

Before iteration, declare artifact/contract revision, user journeys, machine proof, reviewer rubric, and PASS/FAIL/UNVERIFIED mapping in `TASK.md`. Independent reviewers receive these and current receipts. Use distinct first-use/UX, failure/recovery/operations, and relevant safety/compatibility perspectives for substantial release; focus small work proportionately.

- Machine PASS is necessary for machine-required criteria, not sufficient for release.
- Reviewer PASS needs criterion-linked evidence. Agreement without evidence, unavailable E2E, and unexamined user journeys remain UNVERIFIED.
- FAIL returns the specific requirement, observed failure, and bounded correction—not a new wishlist. Apply the authority-based retry/stop test in [Release evaluation](procedure.md#7-release-evaluation): concern labels alone do not forbid evidenced, authorized technical corrections; unresolved authority/safety boundaries require STOP_MANUAL_INTERVENTION.
- UNVERIFIED requires missing evidence or an honest blocker. It cannot be relabeled PASS by a vote.
- Independent challenge uses an available delegation/review capability with different agent/subagent instances than the primary and any implementers (same-agent self-review is not independent; one instance = one perspective; simulated panels not independent). After fixes, recheck affected criteria/current artifact. No endless cosmetic panel cycles.

## If crowd deliberation is selected

Load [Deliberation](../deliberation.md); its challenge/design/security gates remain binding, and this integration does not waive them. Workers stay read-only where their contract requires it; the primary alone applies approved suggestions.

Record a compact decision/evidence handoff to bounded execution rather than copying a second loop/controller into swarm docs. The same release rubric, per-job bounds, state freshness, and user acceptance boundary apply regardless of the chosen worker transport.
