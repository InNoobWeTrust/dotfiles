---
name: investigation
description: "Trace behavior and dependencies in an unfamiliar repository, or diagnose failures, slowness and competing explanations."
---

# Investigation

Start with the question, source revision or affected environment, available evidence and permitted actions. For a delegated investigation, the assignment must supply those inputs, an evidence standard and a stopping point.

| Requested result | Method |
|---|---|
| Locate behavior, trace callers or explain how components fit together | Use [code exploration](references/code-exploration.md). Return a read-only source map with entry points, verified edges and gaps. |
| Explain an observed failure, regression, slow operation or stalled worker | Use [diagnosis](references/diagnosis.md). Compare expected and observed behavior, test competing explanations against evidence, and report the supported cause or remaining uncertainty. |
| Challenge an architectural decision or proposed fix before a failure occurs | Apply the [pre-mortem and challenge](references/solve-and-challenge.md#phase-4--challenge--validate) to the proposal, constraints and assumptions. Return plausible failure modes, supporting evidence and a reasoned verdict. |

For a failure in unfamiliar code, trace just the path that connects the symptom to a candidate cause, then test what that cause predicts. A caller relationship alone cannot establish why a particular run failed. If the question only asks where the behavior lives, stop once source evidence answers it.

Use available language-server symbols, definitions and references for structural questions. Verify wiring in source. If a method is missing or gives incomplete results, use scoped source or syntax-aware search and identify unresolved edges. For causal work, distinguish observations, hypotheses and verified outcomes. Run probes only with authority, bounds, an observation plan and a stop or rollback condition. Emergency containment requires specific human authorization. When evidence or access runs out, report what was checked and the next observation needed.
