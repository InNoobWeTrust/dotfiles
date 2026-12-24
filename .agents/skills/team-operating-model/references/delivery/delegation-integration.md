# Delegated research, building, and release evaluation

Before every launch, apply the handoff contract in §2 of the main skill or an available dispatch capability. Real workers are mandatory (primary + ≥1 separate worker with current task-relevant evidence); apply [Persistent coordination](../persistent-coordination.md). Missing delegation/evidence blocks affected work—no solo/simulated fallback.

## Division of responsibility

Primary owns outcome, decision authority, bounded contracts, integration, evidence, and handoff. Give workers accessible guidance pointers—never assume inherited conversation.

| Work | Worker contract | Primary action |
|---|---|---|
| Research | Bounded question, permitted sources/network, evidence/uncertainty; no edits | Compare evidence, record rationale |
| Implementation | One approved slice, exact contracts/files, human-approved materialization choices + API sources | Integrate, verify actual API reuse; reapprove contract defects |
| Execution/E2E | Fixed checks/journeys, authorized isolated environment/controls | Validate receipts; forbid silent assertion edits |
| Independent review | One perspective (different instance from primary & implementers), declared rubric, read-only. Include goal-alignment reviewer for substantial work. If ambiguous, default to independent generalist reviewer (never skip); `STOP_INPUT_AMBIGUOUS` only if specialist judgment is required and unavailable. | Challenge findings, resolve blockers, recheck changed surface |

Parallelize only after confirming disjoint write ownership and behavior contracts. Freeze shared contracts; name hidden shared surfaces (manifests, registries, exports, migrations, ontology/glossary, ports, databases); run combined-tree integration checks. Pre-merge worker `PASS` is stale for shared effects. No nested delegation without separate authorization.

## Research-to-build handoff

Keep outcome/invariants fixed while researching. Workers encountering an unworkable contract return `INCOMPLETE: CONTRACT_DEFECT`. Product decision notes go in product docs; execution packets/checkpoints go in task memory.

**Human stack gate:** before **any design or implementation** (incl. prose/no-new-deps proposals), research existing/native/stdlib/established tools/APIs and obtain explicit **human approval** with recorded receipt. Primary/architect approval never substitutes. Link the materialization contract in the approved unit (task/scope, proposal revision, human approval source/conditions, capability → tool/library/API, version/runtime suitability, accessible sources, dependency-edit scope, custom exceptions, prohibited substitutions, reuse evidence). Carry applicable rows into handoffs/atomic patches/fallbacks. Missing approved tool → stop affected work (no custom/mock fallback). Evaluators check actual API calls and behavior, report every library-free unit and numerical reuse-policy deductions.

## Evaluator-to-optimizer handoff

Predeclare artifact/contract revision, journeys, machine proof, rubric, and `PASS`/`FAIL`/`UNVERIFIED` mapping in `TASK.md`:
- Machine `PASS` is necessary for required machine criteria, never sufficient for release.
- Reviewer `PASS` needs criterion-linked evidence; unexamined journeys remain `UNVERIFIED`.
- `FAIL` returns specific requirement, failure, and bounded correction ([authority-based stop test](procedure.md#7-release-evaluation)).
- `UNVERIFIED` requires missing evidence or honest blocker, never a vote.
- Independent challenge uses different instances (one instance = one perspective; no simulated panels).

## Crowd deliberation

Load [Deliberation](../deliberation.md); its challenge/design/security gates remain binding. Workers stay read-only where contracted; primary alone applies approved suggestions. Same release rubric, per-job bounds, freshness, and user acceptance boundary apply across transports.
