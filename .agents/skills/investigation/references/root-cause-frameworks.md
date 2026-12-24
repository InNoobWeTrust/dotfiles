## Phase 1.5 — Governance Capture (Advisory)

When an investigation uncovers a recurring failure or rule/skill gap, record it via an authorized scoped-memory capability or writable task record (if none is known, return the proposal without inventing a store):
1. **Record pattern:** AI mistake (if applicable), whether an existing rule should have prevented it (and why it didn't), whether a new rule/skill is needed, plus source evidence and scope.
2. **Propose evolution:** Add a "Governance Gap" section to the Problem-Solving Report.
3. **Route for audit:** Tag `governance-gap` with failure evidence, affected guidance, and proposed fix for the maintenance/audit owner (long-term promotion requires separate human approval).

---

## Phase 2 — Find the Root Cause

> **Iron Law**: no durable fixes without root-cause investigation and supporting evidence first. Explicitly authorized containment and bounded probes follow [Cynefin](cynefin.md) and retain unresolved status.

These are heuristics, not proof of a single linear root cause—preserve branching causes and leave unsupported ones unresolved. Optional second pass: [elicitation methods](elicitation-methods.md).

### 5 Whys
1. State problem clearly (5W output).
2. Ask **"Why?"** and answer with facts, not assumptions.
3. Repeat 3–7× until reaching an actionable cause; follow branching chains separately.
- **Avoid:** stopping at symptoms or going philosophical/unactionable.

### Ishikawa (Fishbone)
| Category | Check for |
|---|---|
| **Methods** | Flawed processes, missing steps, wrong workflows |
| **Machines** | Tool bugs, infra, hardware, dependencies |
| **Materials** | Bad data, wrong inputs, config errors, corrupted deps |
| **Manpower** | Knowledge gaps, miscommunication, missing docs |
| **Measurement** | Missing metrics, misleading logs, observability gaps |
| **Environment** | OS differences, network, cloud region, external outages |

### MECE Issue Tree & Hypothesis Pruning
Split broad failures/metric drops into MECE branches using structural identities (e.g., `total = rate × volume`, `latency = queue + compute + network`). Attach one hypothesis per branch and fetch the smallest disconfirming fact to prune early—never gather data across every branch blindly.

### Iceberg Model (Recurring Problems)
1. **Event:** Immediate symptom.
2. **Pattern:** Recurring trend.
3. **Structure:** System/process/architecture producing the pattern.
4. **Mental Model:** Belief/assumption sustaining the structure.
- Intervene at the deepest feasible level.
- **Feedback loops & delays:** Map stocks (queues, tech debt, trust) and signed links (`+`/`-`). Around any cycle, **even `-` count = reinforcing spiral** (break a link; pushing harder worsens it); **odd `-` count = balancing loop**. Account for delay before re-adjusting. Skip for isolated one-off faults.

### First Principles Thinking
1. **Question every assumption** ("why must X be this way?").
2. **Decompose to truths** (physics, math, API contracts, spec guarantees).
3. **Reconstruct** from those truths alone (e.g., "what computation do we actually need?" instead of "find a faster library").
- For interdependent human choices, map each actor's incentives, info, options, constraints, and reactions as testable hypotheses—not established motives.
