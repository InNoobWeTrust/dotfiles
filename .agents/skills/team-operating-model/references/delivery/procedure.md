---
metadata:
  revised: "2026-12-24"
  lifecycle: "Prototype"
---

# Procedure: autonomous ownership with bounded execution

Read before implementing a controller, verifier, state, or AFK execution. Apply [Authorized delivery](../delivery.md): outcome, explicit action authority, isolated writable/network surfaces, per-job time/resource limits, cancellation, persistent state, and observed cleanup. AFK never grants permission. Recursive/stress workloads require a constrained container/VM, never host execution.

## 1. Frame the outcome, not every technical choice

Choose autonomous, collaborative, or approval-gated ownership upfront; record separately whether execution is attended or AFK. AFK starts only once workspace ownership/isolation, cancellation, cleanup, action permissions, and enforceable per-job/resource controls are verified.

Preserve the original user request/feedback immutably in task context or `.ralph-original-request.txt` before reframing (replace secrets/credentials/sensitive PII with explicit redaction markers; if redaction blocks alignment judgment, report the gap). Populate `TASK.md` in a task/memory directory (product docs hold user-facing guides, not agent state). Unresolved technical choices are work to investigate, not automatically ambiguous input; unknown goals, sensitive-data permissions, or unsafe external effects stop only the affected boundary.

## 2. Research and decide

Explore repo and authoritative docs; run authorized bounded experiments where reading is insufficient. Settle consequential choices through the active eligibility gate before recording contracts/plans—primary may not substitute its own. Workers report contract defects; direction-affecting defects return to the eligible authority. Never silently change public compatibility promises, reserved human approvals, scope, or spending.

Freeze **user outcome and hard invariants**, not mistaken implementation ideas. Record rubric/acceptance criteria settled by explicit sources before implementation; changing/inventing material criteria follows the eligibility gate. Version evaluator/contract corrections before the next slice and invalidate affected proof. Never loosen acceptance to pass a failing candidate. Repair defective verifiers separately (test positive, negative, and broken inputs).

## 3. Define separate machine and release gates

Machine gate (`verify.sh`): `0` `PASS` / `2` retryable candidate failure / `3` broken verifier / `4` not machine-verifiable (`UNVERIFIED`). Unknown exits, stale/malformed summaries, or untrusted timeouts never pass. Full table, template caveats, and subjective-criterion rules → [Bounds and state](bounds-and-state.md#machine-verifier-verifysh-exit-codes).

## 4. Bound jobs and preserve ownership

No default total `MAX_ITER`, `MAX_ELAPSED_SEC`, or `MAX_COST` (serialize unset as `null`). Enforce per-job sandbox, action scope, watchdog, concurrency, resource limits, cancellation, and observed cleanup. Worktrees separate files, not host processes/secrets. Full contract → [Bounds and state](bounds-and-state.md#job-bounds-and-workspace-ownership).

## 5. One useful iteration

1. Validate authority, contract revision, resource availability, and state on resume.
2. Select one bounded research/implementation/repair/evaluation slice.
3. Dispatch through an available dispatch capability under the main skill's bounded-handoff contract; serialize dependent tasks and overlapping writes. Record evidence, not raw transcripts.
4. Run the evaluator against the **current artifact**; bind proof atomically to contract revision, artifact digest, check IDs, environment, and receipts.
5. Classify `PASS`/`FAIL`/`UNVERIFIED` and update state/progress/checkpoint.
6. Act on feedback: `KEEP`, `ADJUST` (one bounded delta), `ADVANCE`, `STOP`, `DISCARD` (drops downstream artifacts), or `REDIRECT` (revises route, retains outcome/invariants).

HITL pauses at agreed checkpoints. A job timeout ends that job for safe diagnosis—never a global deadline or larger budget.

## 6. Repetition and context loss

Three unchanged fingerprints or alternating failures trigger diagnosis: pause blind optimization, run root-cause investigation + independent challenge, and resume only with a supported changed approach. No safe useful alternative → `STOP_OSCILLATION` with evidence, known-good checkpoint (or `none`), and next action.

Before context exhaustion, persist objective, authority, contract revision, location, owned changes, remaining steps, evidence, active resources, and next safe action; else emit `STOP_CONTEXT_LIMIT`.

## 7. Release evaluation

Default order: author machine checks → freshness/possibility preflight → **blind live-consumer acceptance** vs. plain-text baseline (`ACCEPT`, `ACCEPT WITH CAVEATS`, `REJECT`, or `UNVERIFIED`/`BLOCKED`) → independent text-based review, conformance check, and final report. Pre-implementation design review and stack approval remain before code. A consumer `REJECT` cannot be waived by self-check, machine `PASS`, or source review.

Predeclare the rubric and consult independent perspectives (different agent instances from primary and implementers): first-use UX (non-skippable for user-visible changes), failure/recovery/ops, safety/compatibility/accessibility, and goal-alignment/original-intent (with immutable redacted original request). For full blind-gate protocol, baseline/oracle rules, anti-gaming list, perspective ambiguity, compliance triggers, stop rules, and the `win-criterion scope` clause (multi-file efficiency criterion, free single-file choice on practical evidence, honest negative results without looping) → [Release evaluation](release-evaluation.md).

## 8. State and handoff

Persist `.ralph-state.json` and `.ralph-verify.json` atomically with redacted, portable proof paths; emit `STOP_SUCCESS` only for `ready_for_user_acceptance`. Schema and delivery rules → [Bounds and state](bounds-and-state.md#state-and-handoff-files). Source/verifier checks do not prove a harness can persist AFK execution across disconnects.
