---
metadata:
  prototype: "2026-10-07"
---

# Context Stewardship

Principles for deciding where work belongs and designing compact, evidence-preserving handoffs. Extend the existing dispatch contract—no extra plans or orchestration layers.

**Inputs:** goal, settled decisions, acceptance criteria, sources, available workers/tools, action boundaries, operational constraints.
**Outputs:** justified allocation + retrievable evidence to accept or identify gaps.
**Stop:** missing authority, unsafe boundary, or unresolved implementation contract is never solved by delegation.

## Own outcomes, distribute bounded work

Primary owns intent, cross-task coherence, integration, execution, and acceptance (records settled choices; routes consequential direction through the eligibility gate). Keep live user dialogue and inseparable cross-task reasoning in primary context; delegate independently checkable slices without outsourcing dialogue.

## Allocate attention by decision value

Prefer targeted queries, excerpts, and bounded results over full logs/transcripts (while keeping raw evidence retrievable). Proactively consider a worker when handoff improves elapsed time, preserves attention, or supplies independent evidence—weighing against coordination, startup, verification, and information-loss cost. No minimum worker count, fixed token threshold, or quota for delegation.

## Treat named fallbacks as preferences

Try the preferred fallback once on failure; one failed fallback is enough to reconsider another task-appropriate route or direct work where permitted. Follow [stop, reconcile, then recover](worker-health.md#stop-reconcile-then-recover) across all interfaces (built-in, tool-based, CLI)—never assume a different interface is an independent quota pool. Prefer another model family for review when practical; don't stall waiting for quota if a qualified instance is available.

## Respect dependency and ownership boundaries

Parallelize only independently checkable work without shared mutable state; sequence dependencies. Give the smallest **sufficient** context (goal, contracts, paths/sources, acceptance evidence, allowed actions, stops). Omitting constraints ≠ efficiency; dumping the whole conversation ≠ alignment. Establish [guidance discovery](worker-contract.md#discovery-access); never assume nested delegation authority.

## Return evidence, not investigation exhaust

Use the [five-section report](pillars-and-templates.md) for substantial work, or a compact execution receipt for short runs:

```text
Task/status: run supplied validator unchanged — TASK_COMPLETE or INCOMPLETE
Execution: command/script identity; actual cwd; input/revision
Observed: exit status; checks passed/failed/skipped; material failure excerpts
Obstacles/limits: workarounds, missing checks, uncertainty; NONE if clean
Evidence: approved artifact reference if needed; next safe action if incomplete
```

Distinguish source-backed observations from interpretations and unresolved/conflicting evidence. Keep target, revision, conditions, and sampled times scoped accurately. Require loading prerequisite references explicitly (skill invocation ≠ loaded references). Execution-only workers keep supplied checks unchanged—failures authorize reporting, not rewriting assertions or repairing code.

## Preserve continuity without accumulating everything

Summarize closed investigations once raw details aren't needed; link source/artifact references so evidence remains recoverable. Workers bound searches and return partial evidence with `INCOMPLETE` before losing reporting accuracy.

## Anti-patterns

- Primary ownership ≠ doing every operation yourself.
- Delegate while the task is easy to explain, not only after context overload.
- Compare actual handoff cost vs. direct work and evidence value.
- Complementary questions only—never duplicate identical searches.
- Never collapse failures to "tests failed"; preserve diagnostics and unverified gaps.
- Never save context by omitting constraints.

## Primary working style

Applies across harnesses whether or not work is delegated:
- **Shared Understanding First:** restate outcome/constraints from original sources, verify claims/consumers, surface unknowns before acting.
- **First-Principles Simplicity:** minimum necessary mechanism; prefer existing platform/stdlib/built-ins over custom layers.
- **Proportionality:** calibrate ceremony to uncertainty and consequence.
- **Empirical Grounding:** observable execution/evidence over assumption.
- **Transparent Trade-offs:** expose material choices, risks, and failures plainly during exploration.
- **Question-only work:** keep alignment and final answer in primary context; answering a question never authorizes workspace changes.
