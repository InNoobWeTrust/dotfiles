---
name: subagent-dispatch
description: "Use before every worker launch, fallback or parallel handoff, and for scheduled progress checks or reminders. Use a native wait for a simple timed check."
---

# Subagent Dispatch

Use this router before **every** delegated launch: named workers, model-route fallbacks, and workers defined on the fly. Routing profiles do not supply working principles. Read [Portable Worker Contract](references/worker-contract.md) to bound the assignment and establish usable guidance discovery. Workers select and load their own available working-style guidance; a reference or short hint is optional, and no personality direction is valid. Do not assume inherited skills, conversation, or system prompts.

## Allocation principle

Choose workers by task fit and available capability evidence, with selection effort proportionate to the assignment.

Bound each job before launching it. For blocking or long jobs, retries, stalls and route recovery, use [Worker Health Supervision](references/worker-health.md). A blocking call needs an independently enforced deadline or guard.

For timed checks and reminders, use [Periodic Progress Checks](references/periodic-checks.md). Use native waits for simple checks, assign one owner and arm the wake-up before other work.

Keep user dialogue, integration, execution and acceptance with the primary. Delegate independently checkable work when its evidence justifies the cost. Keep inseparable decisions direct, sequence dependencies and give parallel workers disjoint ownership. For allocation, fallbacks and execution receipts, see [Context Stewardship](references/context-stewardship.md).

For substantive role selection or reuse after a quality incident, use targeted [Assignment outcomes](references/assignment-outcomes.md) recall from authorized existing memory. Capture a compact evidence-linked outcome when accepting, correcting, rejecting or interrupting an assignment; completion labels alone are not acceptance. Keep solution quality separate from provider health and primary-owned design choices.

For a requested cold-reader / “Goldfish” review, apply [fresh-context review dispatch](references/worker-contract.md#fresh-context-reviews-goldfish). A subagent reached through any interface may qualify; verify the route and neutral inputs rather than equating a new session with isolation. This does not add a reviewer or stage to ordinary work.

## Four prompt pillars

1. **Precise scope**: carry the original intent or source, reserved decisions, and agreed return point into every assignment and resumed handoff. For changed behavior, point to the owning README branch and identify which outcomes are agreed and which remain open. Workers may illustrate alternatives, not implement or test an unresolved outcome. Label proposed methods as proposals. The worker’s endpoint may be narrower, never broader; returning a result is not permission for the primary to advance past the builder’s endpoint.
2. **Structured output**: a task-appropriate result with observed evidence, obstacles, uncertainty, and completion state; the linked five-section report is the default, not mandatory headings for a compact execution receipt.
3. **Obstacle reporting**: workarounds, environment quirks, and failed dependencies, or `NONE`.
4. **Allowed actions**: specify READ, WRITE, RUN, and network targets and effects within the parent assignment, with explicit exclusions. For ordinary work, put these limits in the prompt rather than new per-role runtime controls. Preserve required execution, safety, and isolation controls. [Record and check actual effects](references/prompt-template-and-anti-patterns.md#receiving-results).

Read `references/pillars-and-templates.md` when wording a pillar or selecting a findings template.

## Delegation interfaces are equivalent

A worker is a separate agent session with a bounded assignment. Built-in workers, delegation tools and harness CLIs (including self-invocation) follow the same authority, evidence and review requirements. Supply the full contract, capture the receipt and set an explicit wall-time limit. Keep CLI children non-recursive unless authorized with verified controls.

### Route choice and fair load distribution

Discover available native, tool-based and CLI routes before the first launch. Check readiness using the available status interface. Follow the environment's routing policy and choose by capability, task fit, cost and availability. Prefer distributing independent jobs and challenges across available model families with spare quota, subject to capability, privacy and permission constraints. One unavailable route leaves other permitted routes eligible. If none can supply required evidence, block the affected work.

For a failed route or exhausted quota, [stop, reconcile, then recover](references/worker-health.md#stop-reconcile-then-recover) before a replacement. A named fallback is a preference. Direct work remains an option when the task permits and delegation adds more cost than value.

## Dispatch routing and gates

Discover the current environment's available delegation interfaces and follow its applicable routing policy; this reusable skill does not prescribe a provider, transport or named worker. If that policy specifies a preferred route, use it when available and suitable; justify a fallback with observed failure, unavailability or a concrete capability/interface mismatch. Ordinary source reads or document checks do not need separately verified CPU/RAM/PID isolation merely because the worker is a CLI process. Bound scope, actions, concurrency, wall time and cancellation, sizing limits as generous ceilings against runaway growth (about 3–10× expected workload), never so tight that a normal run fails; retain any task-specific hard isolation requirements. Do not invent resource prerequisites for the assigned workload or expand it into recursive, fan-out or stress work without the required controls.

The primary may accept and version a plan/contract only after the active direction gate has settled consequential choices and, for implementation work, the human-approved stack receipt is present (researched proposal + explicit user approval + task/scope + approval source recorded); it records that direction and may not substitute its own. Workers cannot assume approval or invent changes. Direction-affecting contract defects return through the primary to the eligible authority, not automatically to the user. Human-reserved authority/safety gates remain with the user.

An assignment whose execution depends on settled direction must name the eligible proposal/validation/authority receipt, or the explicit source or confirmed contract that mechanically settles it; without one, return `INCOMPLETE`. Apply the planning source walkthrough before consequential implementation or dispatch: restate the original outcome and constraints, verify the factual claims, source versions and affected consumers from current sources, run a disconfirming check, and correct the contract before acting.

| Target | Mandatory gate | Read before launch |
|---|---|---|
| Planning | Name the desired depth and target; settle scope and affected consumer contracts. Use separate phases or exact file deltas only where handoff/resumption/ownership requires them. | `references/planning-payload-and-preflight.md` |
| Implementation | Select one approved coherent unit with a writable boundary, acceptance evidence and settled affected contracts. A broad plan is context, not executable scope. | `references/implementation-payload-and-preflight.md` |
| Review or exploration | Bound the question, context, actions, and evidence; do not implement adjacent findings. | `references/prompt-template-and-anti-patterns.md` |
| Execution / verification | Separate the original requirement from the proposed check. Name the authorized target and effects; permission for one constraint change grants no others. For any assignment adding or changing a retained scenario, supply the owning README test-map leaf, original requirement and coverage gap before dispatch (including implementation jobs and inline tests). A proposed leaf is not approval for new behavior or a new target. Workers omit unsupported scenarios rather than treating the prompt as user authority. Do not silently alter checks or repair code. | `references/context-stewardship.md` |
| User-requirement conformance | For substantive delegated work or an explicit conformance request, assign a dedicated read-only subagent to check **every cumulative user requirement**, not just the latest instruction or the primary's checklist. | `references/worker-contract.md#dedicated-user-requirement-conformance` |

Planning and implementation must carry **human-approved materialization choices**—which libraries/tools and APIs implement each affected capability—not just core logic. Library/tool/API stack selections require the human stack gate (researched proposal presented, explicit user approval obtained, receipt recorded); the direction gate does not substitute for this human-owned approval. Local mechanics within the human-approved stack remain with the implementer. Read the [materialization contract](references/implementation-payload-and-preflight.md#materialization-choices--part-of-the-implementation-contract); preserve selections through decomposition, atomic patches, and fallback routes. Missing selections block implementation; incompatibility returns to the primary, never a silent substitution. Check actual reuse when accepting results.

For implementation, cite the approved unit in the shared plan, spec, change or study note. A short atomic contract fits in an existing section. The worker opens that section and its governing files before coding. Separate phase files are useful for independently resumable handoffs, not mandatory for every multi-file change. Respect approved behavior, consumer contracts and writable scope; return defects rather than inventing new business semantics or scope. Use exact signatures/schema where consumers need them and exact file deltas where ownership needs them. Classify rewrite semantics as **delete** or **preserve** and settle affected public consumer contracts before launch.

For phased work, use an available team-delivery contract or link a contract in the existing shared plan with outcome, independently useful units, writable scope, evidence, stops and continuation state. Add delegation-specific writable scope, adjacent-finding handling, allowed actions and continuation state; do not duplicate the lifecycle.

## Progress at handoff boundaries

On each return or redispatch, record the outcome, approach, attempt history, verified progress and next discriminating check. Pause at three consecutive attempts without progress, five rounds on the same unresolved outcome, or a reopened blocker or rejected state. Before another revision or retry, apply the [counting and recovery procedure](references/worker-health.md#progress-at-handoff-boundaries). Preserve the history across replacement and resumption. With no supported recovery, return `STOP_OSCILLATION`.

## Cumulative requirement conformance

Implementation handoffs also carry the unit's current structural context and source-map freshness requirements under [Implementation payload](references/implementation-payload-and-preflight.md#structural-context--part-of-the-unit-handoff); unchanged boundaries need only a brief rationale. Return actual placement/dependency deltas for aggregate integration checks.

Preserve earlier compatible requirements when adapting to new information. The dedicated [conformance checker](references/worker-contract.md#dedicated-user-requirement-conformance) must cover audience, assumed knowledge, writing style, format, and constraints alongside functional goals. Recheck affected requirements after requirement/artifact revisions and require a current full receipt before final handoff; self-checks or generic quality reviews do not substitute.

## Host-side synthesis gate (mandatory before user-facing decision)

Delegated results are internal evidence, not shared context. Before synthesizing:

1. **Challenge gate (mandatory for plan/architecture/audit output).** Route delegated output through a **separate** challenger agent before synthesis. Prefer a capable challenger from another model family to reduce shared blind spots. A separate qualified challenger from the same family satisfies the gate, including when other subscriptions are out of quota. `standard-review` is the working-principle identity, not an agent name. Plan/architecture/threat model → independent challenge with a pragmatic-triage lens (contract boundaries, realistic failure modes, evidenced blockers separate from optional refinements). Review/audit/scanner output → independent findings-skeptic challenge (independently verify cited defects against current source; expose false positives with evidence). Skip for factual research. Full routing table and procedure in `references/prompt-template-and-anti-patterns.md` step 4.

2. **Synthesize.** Before requesting a material user decision grounded in delegated work, apply the planning source walkthrough above and the `Material decision brief` in `references/pillars-and-templates.md`. Use that brief for commitment gates, not active exploratory Q&A. Include challenge results and downgraded findings. Do not forward transcripts, expose chain-of-thought or ask questions dependent on unseen evidence. Verify unsupported claims or report gaps. Restate the chosen model and uncertainty after answers. Low-risk factual work needs only a proportional summary. Apply the receiving procedure in `references/prompt-template-and-anti-patterns.md`.

## Essential stop conditions

Do not launch without an unambiguous target, authorized scope, acceptance evidence and usable affected contracts, or to replace live user Q&A. Stop and report `INCOMPLETE` (`INCOMPLETE: CONTRACT_DEFECT` for unworkable contracts) when prerequisites or required approvals are missing, material decisions remain unresolved, or work would exceed the writable boundary. Never silently rescope or absorb adjacent units. An existing shared change, spec or study section can supply the complete contract for a small unit.

Missing required conformance capability, original requirement evidence, or a current all-requirement receipt blocks unqualified completion/readiness claims. Report gaps as `UNVERIFIED`; never silently drop a requirement to obtain PASS.

## Default report shape

Use the [report template](references/pillars-and-templates.md#pillar-2--structured-output-contract) or a compact execution receipt covering scope, findings, obstacles, uncertainty and completion state. Include material failure details. Use `TASK_COMPLETE` for the assigned unit. For `INCOMPLETE`, identify completed and remaining work, current location, evidence, blockers and next safe action. For `INCOMPLETE: CONTRACT_DEFECT`, identify the flawed signature and proposed fix. Redispatch only when the next decision lacks required evidence or the output contract was materially violated.

For full prompt assembly, preflight and receiving results, use [Prompt template and anti-patterns](references/prompt-template-and-anti-patterns.md).
