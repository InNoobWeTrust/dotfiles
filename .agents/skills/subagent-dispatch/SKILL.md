---
name: subagent-dispatch
description: "Use before every worker launch, fallback or parallel handoff, and for scheduled progress checks or reminders. Use a native wait for a simple timed check."
---

# Subagent Dispatch

Required before **every** delegated launch (named, fallback, or dynamic). Read [Portable Worker Contract](references/worker-contract.md) for scope and guidance discovery—never assume inherited skills, conversation, or system prompts. Workers select their own working style (reference, short hint, or none).

## Allocation and supervision

- Primary owns dialogue, integration, execution, and acceptance. Sequence dependencies; parallelize only disjoint write ownership.
- Long/blocking jobs, retries, stalls, recovery → [Worker Health](references/worker-health.md). Timed checks → [Periodic Checks](references/periodic-checks.md) (native wait first, one owner, arm before other work).
- Allocation, fallbacks, compact receipts → [Context Stewardship](references/context-stewardship.md). Quality incidents → [Assignment outcomes](references/assignment-outcomes.md). Cold-reader / "Goldfish" review → [Goldfish review](references/goldfish-review.md).

## Four prompt pillars

1. **Precise scope:** original intent/source, reserved decisions, agreed return point (never broader).
2. **Structured output:** five-section report or compact execution receipt (evidence, uncertainty, Done Signal).
3. **Obstacle reporting:** workarounds, env quirks, failed deps, or `NONE`.
4. **Allowed actions:** explicit `READ`, `WRITE`, `RUN`, network bounds and exclusions.

Templates → [Pillars and templates](references/pillars-and-templates.md). Assembly/preflight/receiving → [Prompt template](references/prompt-template-and-anti-patterns.md).

## Dispatch routing and gates

Built-in workers, delegation tools, and harness CLIs share identical authority/evidence/review rules. Discover routes and check readiness before launch; prefer spreading independent jobs/challenges across model families with spare quota. On failure/quota loss, [stop, reconcile, then recover](references/worker-health.md#stop-reconcile-then-recover). Bound scope, concurrency, wall time, and cancellation (~**3–10×** expected workload); keep CLI children non-recursive unless authorized with verified controls.

Consequential choices require the direction gate; implementation requires the **human-approved stack receipt** (proposal + explicit user approval + task/scope + source). Missing receipt or settling source → `INCOMPLETE`. Run the planning source walkthrough before consequential implementation or dispatch.

| Target | Mandatory gate | Read before launch |
|---|---|---|
| Planning | Depth + target; settled scope/contracts. | [Planning payload](references/planning-payload-and-preflight.md) |
| Implementation | One approved unit, writable bounds, acceptance evidence, human-approved materialization choices. | [Implementation payload](references/implementation-payload-and-preflight.md) |
| Review / exploration | Bounded question, context, actions, evidence; no edits. | [Prompt template](references/prompt-template-and-anti-patterns.md) |
| Execution / verification | Separate requirement from check; exact target/effects; no silent check edits or repairs. | [Context stewardship](references/context-stewardship.md) |
| Conformance | Dedicated read-only subagent checking **every cumulative user requirement** (audience, style, format, constraints). | [Conformance check](references/conformance-check.md) |

Human-approved materialization choices survive decomposition, atomic patches, and fallbacks. Missing choices block implementation; incompatibility returns to primary (never silent substitution).

## Progress & cumulative conformance

Track outcome, approach, attempts, verified progress, and next discriminating check at each handoff. Pause at **3 consecutive no-progress attempts**, **5 rounds** on the same outcome, or a reopened blocker ([progress](references/worker-health.md#progress-at-handoff-boundaries)); no supported recovery → `STOP_OSCILLATION`.

Require the dedicated conformance checker's current whole-baseline receipt before final handoff (self-checks/generic reviews never substitute).

## Host-side synthesis gate (mandatory)

1. **Challenge gate:** route plan/architecture/audit output through a **separate** challenger before synthesis (prefer another model family; same-family qualified instance satisfies without quota). Plan/arch/threat model → `pragmatic-triage` → `adversarial`. Review/audit/scanner → `findings-skeptic` → `pragmatic-triage`. Skip for factual research; code uses existing review gates.
2. **Synthesize:** apply planning walkthrough + [Material decision brief](references/pillars-and-templates.md#material-decision-brief-explain-before-question) with challenge results and downgrades. Never forward transcripts, expose CoT, or ask questions on unseen evidence.

## Stops & Done Signal

- `TASK_COMPLETE` — assigned unit only.
- `INCOMPLETE` — missing prerequisites/approvals/conformance receipt (`UNVERIFIED`, never drop requirements), scope overflow, or unresolved decision.
- `INCOMPLETE: CONTRACT_DEFECT` — frozen-signature conflict (name flawed signature + proposed fix).
