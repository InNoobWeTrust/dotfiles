---
name: code-craft
description: "Implement non-trivial changes, fixes, approved refactors and post-lock cleanup, or specify behavior and acceptance. Includes OpenSpec-style requirement deltas and spec sync. Excludes formatting and config-only edits."
metadata:
  structure-revision: "2026-10-30: structure-first plan, structure standard with global defaults/project override, test-flight → lock → mandatory cleanup; replaced report-only deferral of structural findings."
  feedback-loops-revision: "2026-12-18: added observable feedback-loop guidance to references/testing.md from delegated research; paired evaluation pending."
---

# Code Craft

Get to working behavior fast, inside a sound structure. Speed comes from small
**scope**, never from skipping structure: a test-flight slice is narrow, not messy.
Discard an unhelpful approach early.

**Ostrich principle:** In a prototype or MVP, make the agreed user journey work
first. Extra guards, fallbacks and tests must earn their runtime and maintenance
cost: which current caller, supported input or deployment reaches the failure,
and what breaks? A bug report or reproduction from real use is the strongest
evidence; a credible current scenario with a meaningful consequence suffices.
Without one, leave the special case out. If a clear
error or safe manual retry meets the need, use it instead of building recovery
machinery. Protect actual trust boundaries, real data and promised behavior;
those don't need a prior incident.

**Inputs:** desired behavior, relevant source, writable scope, consumer constraints,
the human stack-approval receipt and agreed failure-handling scope, the governing
structure standard and authorized checks. **Outputs:** working change, gate and check evidence, change map, and the
cleanup result or pending status.

Before a build or fix, open the owning requirement, change or study note and its linked `docs/` glossary, ontology, relevant facts and guardrails. Record any new requirement, correction or missing source there within the authorized write scope before the first dependent code edit. The primary shows the user the governing paths and revision before coding. A delegated builder reports its sources to the primary. If existing files already settle the change, cite and reuse them. A fresh or resumed implementer reads the same files and checks that the unit and revision are authorized. Missing or conflicting sources block only the affected work.

## Specifications

For a proposal to change specified behavior, a requirement delta, or a request to sync or archive that change, use [Spec-driven changes](references/spec-changes.md). For acceptance criteria and BDD examples, use [Behavior and acceptance](references/testing.md#behavior-and-acceptance). Stop at the requested spec unless implementation is authorized.

## Tool-assisted understanding and edits

Prefer **available LSP/programming tools (built-in or MCP) → terminal programming
tools → plain file reads and targeted edits/writes**. Discover the actual supported
interfaces; select by task fit, not transport, and do not force an unsuitable tool.

- **Understand before changing:** use symbols, definitions, references, hover/type
  information and call hierarchy where supported to locate behavior and affected
  consumers. Check diagnostics; follow relevant wiring and normal/error paths.
- **Edit with semantic support:** prefer supported rename, code actions and scoped
  refactors over textual replacements when symbol identity or cross-file references
  matter. Preview the affected files and keep changes inside the approved scope;
  do not accept unrelated workspace-wide fixes.
- **Terminal fallback:** use existing scoped search tools (for example `rg`), AST
  queries/transforms, repository refactoring commands, formatters and checks when
  higher-level tools are unavailable or unsuitable. Literal/path searches need not
  go through LSP. Use structural tools for syntax-aware changes when practical.
- **Plain-file fallback and confirmation:** read the necessary source context when
  tool results are insufficient; use targeted edits for remaining changes, reserving
  full-file writes for new files or intentional rewrites. Do not dump whole files
  or hand-rewrite cross-file symbols when suitable programming tools can do the job.
- Tool availability does not authorize installation, reconfiguration or new access.
  On missing/failed capabilities, state the limitation and use the next suitable
  authorized option; stop affected work if safe understanding or editing is blocked.
  Search/reference results are not completeness proof. Inspect the actual diff and
  run relevant diagnostics and behavior checks after edits; tool success alone is
  not verification.

## 1. Establish the outcome and the structure

**Gate — before any design or implementation:** require a recorded human approval of
the researched stack, source layout where applicable and any custom exceptions
(task/scope, proposal revision, approval source). Read-only discovery, diagnosis
and review may precede it. Interfaces, schemas, module plans and prototype code
follow approval. No primary, architect
or tool approval substitutes. A different layout convention, changed providers,
material API/runtime constraints or custom exceptions need reapproval. Missing
evidence is UNVERIFIED and stops affected work. An unavailable approved tool
is not authority for a custom or mock fallback.

- Clarify observable success and consequential unknowns in the existing scoped spec or task unit. A link to an already sufficient section is enough.
- Inspect the existing path using the tool preference above; reuse platform/repository
  capabilities and the project's exemplar modules.
- **Structure plan first.** Before the first source write that adds a capability,
  file group, public surface or dependency edge, settle the plan in the
  [structure standard](references/structure-standard.md) §3 (project overrides win).
  The plan is design direction: an eligible direction route or the user authors or
  approves it; execution-only routes materialize it and stop when code does not fit.
- **Multi-level plan before code.** For non-trivial work the primary orchestrates the plan
  levels (architecture → structure plan → slice plan) per
  [multi-level planning](../working-principles/references/multi-level-planning.md): a separate author
  worker and a separate independent reviewer per level, receipts in a plan ledger, no lower level or
  source write until its parent is approved. The primary does not author or self-review consequential
  levels. Implementers materialize the approved levels and stop on a conflict; if delegation or an
  independent reviewer is unavailable, report the level `INCOMPLETE` rather than proceeding solo.
- **Simplification before code.** For a material design that adds complexity, obtain an
  adversarial simplification pass (inputs: original requirement/constraints, design revision,
  declared acceptance checks) before the first dependent source write: a separate simplifier
  proposes concrete cuts, and a separate judge accepts the local minimum, requests one
  correction, escalates an ambiguity, or stops blocked. The implementer cannot be the
  simplifier or judge. Missing independence or declared checks makes the pass pending;
  do not proceed as if it ran.
- When current code may conflict with intent, apply [Code-intent fit](references/code-intent-fit.md)
  before choosing a patch, scoped refactor or escalation.
- Server-shaped programs, including MCP servers, keep bootstrap/transport, routing,
  endpoints, middleware, contracts and streaming channels separate; protocol ceremony
  stays at the boundary.
- **Rewrites:** classify affected behavior/interfaces as delete or preserve. Backward
  compatibility is off unless the project's root engineering docs enable it with
  scope (a bare link, nested ADR, existing client or old test does not). Carry out
  approved deletions and update in-scope references without shims or pointer-only
  remnants. Report known outside consumers as consequences; mark unknown required
  outside contracts UNVERIFIED and pause only dependent work.

## 2. Implement the test-flight slice and verify

- Write the simplest solution for the current outcome **inside the planned homes and
  within the standard's limits**. Simple means fewer concepts, not fewer files: do not
  pile unrelated responsibilities into one file or add pass-through layers.
- Follow the standard's change shape and tool preference above: one concern per step,
  step budget, no drive-by edits, no leftover old paths.
- Keep [file navigation](references/file-navigation.md) current with the change.
- Non-negotiable floor: safety, authorization, data integrity, root-opted-in
  compatibility, dependency suitability, isolation and correctness.
- Reuse one resolved [code-style contract](references/style-policy.md); project
  tooling wins over greenfield defaults.
- Use [Testing](references/testing.md) for meaningful checks and test persistence;
  prefer existing repository commands, exercise relevant failure paths, and never
  weaken existing tests or quality gates. Test-first is optional.
- When the work has an output the agent can inspect (UI, render, 3D, audio, chart,
  data shape), use the observable feedback loop in Testing. The model's self-report
  is not a check.
- **Run the structure gates** (or the standard's manual check, labelled manual) after
  edits and before handoff; include actual output. Fix observed defects and recheck.
- Hand the slice to the user for test flight with shortcuts listed. A passing check
  does not establish usefulness, acceptance or permission for further changes.

## 3. Lock, assess, clean up

After the user confirms the test-flight behavior, follow [lock, assessment and cleanup](references/cleanup-pass.md#2-lock). Protect the observable behavior before cleanup. Confirm lock checks and behavior proof before the assessment; on failure return to repair or design. The primary sends a separate assessor the working outcome, revision/files, evidence, shortcuts, stack receipt and authorized record destination. If the assessor is unavailable, report the assessment pending. Report library-free flags and reuse-policy deductions to the user immediately. For an adversarial pruning pass on the locked change, dispatch an adversarial simplification pass (inputs: locked revision, footprint, lock checks and declared behavior checks); an existing independent assessor for the same footprint may be the simplifier and may reuse its own findings, but cannot judge them; a separate judge is required. Missing independence or declared checks makes the simplification outcome pending; mandatory assessment and cleanup proceed independently.

The lock authorizes behavior-preserving structural cleanup inside the footprint. Apply optional findings only with explicit approval, route defects to repair, and record outside debt for [bounded legacy batches](references/cleanup-pass.md#6-legacy-remediation-existing-projects). Workers return to the primary. Close each step with passing structure gates and lock checks and update the record. A new boundary or scope expansion returns to the primary; a completed step alone does not trigger reassessment.

## Stops and delivery

Stop affected work for missing authority, unsafe execution, unresolved required
behavior, a write outside the structure plan, or a defective locked contract
(`INCOMPLETE: CONTRACT_DEFECT`). Return evidence and a proposed adjustment; do not
invent fallback semantics.

Deliver: change map, gate and check output, limitations, and the cleanup result or
pending status. Leave unrelated work untouched and clean up owned scratch. Deeper
references on demand: [implementation essentials](references/implementation-essentials.md),
[execution flow](references/execution-flow.md), [pattern lookup](references/pattern-catalog.md),
[structure gates catalog](assets/structure-gates.csv), [model traps](assets/model-traps.csv).
Assessment methods belong to the separate maintainability-assessment capability.

## Avoid

| Temptation | Instead |
|---|---|
| "Make it work" by stuffing code into the nearest file | Narrow the scope; keep the planned homes |
| Write first, decide placement later | Structure plan before the first affected write |
| Claim gates pass | Paste actual gate output; otherwise UNVERIFIED |
| Mix refactor and feature in one diff | Separate tidy steps from behavior steps |
| Leave the mess as a "deferred suggestion" | Clean structural findings after the lock |
| Restructure unlocked behavior | Add lock checks first or leave the path untouched |
