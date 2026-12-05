## Phase 1.5 — Governance Capture (Failure Review Integration)

When this investigation uncovers a pattern that warrants governance attention (recurring failure, rule/skill gap), capture findings for future audits. This is advisory — it does not prescribe a specific tool or protocol. The organization's audit system determines how findings are preserved.

1. **Record the failure pattern**: After root cause is found, use an authorized scoped-memory capability or writable task record. Include source evidence and scope; if no authorized destination is known, return the capture proposal without inventing a store:
   - What was the AI's mistake (if an AI-authored change is the source)?
   - Was there a rule that should have prevented this? If yes, why didn't it work?
   - Was there no rule covering this pattern? Should there be?
   - Could a skill have prevented this? Does such a skill exist?

2. **Propose rule/skill evolution**: If a gap was found, propose a concrete rule or skill change. The proposal goes in the Problem-Solving Report under a new "Governance Gap" section.

3. **Route for audit**: Tag the scoped record with `governance-gap` or an equivalent organization convention. Provide the failure evidence, affected guidance and proposed correction to the authorized maintenance/audit owner. Long-term promotion is a separate proposal requiring the applicable human approval; do not silently consolidate, invent an audit result or broaden storage access.

---

## Phase 2 — Find the Root Cause

> **Iron Law**: no durable fixes without root-cause investigation and supporting evidence first.
> Explicitly authorized containment and bounded probes are not durable fixes; follow their local contract in [Cynefin](cynefin.md), retain unresolved status and resume causal investigation for remediation.

These are causal-analysis heuristics, not proof that every situation has a single
linear root cause. Preserve branching causes, test explanations against evidence,
and leave unsupported causes unresolved. Use analysis where applicable; a complex
context may need bounded interaction before a causal account can be supported.

> 💡 **Elicitation opportunity**: After analysis, consider running a named
> elicitation method to push deeper. See [elicitation-methods](elicitation-methods.md)
> for the full library. Good starters: Socratic Questioning for requirements,
> Constraint Removal for stuck situations.

### 5 Whys

Drill past symptoms to the root cause.

1. State the problem clearly (use your 5W output).
2. Ask: **"Why is this happening?"** — answer with facts, not assumptions.
3. Take that answer and ask **"Why?"** again.
4. Repeat 3–7 times until you reach a cause you can directly act on.
5. If the chain branches (multiple causes), follow each branch.

**Watch out**: stopping too early (symptom-level fix) or going too deep (philosophical, not actionable).

### Ishikawa (Fishbone) Diagram

Systematically brainstorm and categorize all possible causes when the root cause is unclear.

Place the **problem** at the head. Draw branches for each category:

| Category        | Check for                                                              |
| --------------- | ---------------------------------------------------------------------- |
| **Methods**     | Flawed processes, missing steps, wrong workflows                       |
| **Machines**    | Tool bugs, infrastructure issues, hardware, dependency problems        |
| **Materials**   | Bad data, wrong inputs, config errors, corrupted dependencies          |
| **Manpower**    | Knowledge gaps, miscommunication, missing documentation                |
| **Measurement** | Missing metrics, misleading logs, observability gaps                   |
| **Environment** | OS differences, network issues, cloud region, external service outages |

For each category, brainstorm specific possible causes. Evaluate each against evidence to narrow down.

### MECE Issue Tree & Hypothesis-Driven Pruning

Split a broad failure or metric drop into mutually exclusive, collectively exhaustive (MECE) branches—arithmetic or structural identities (e.g., `total = rate × volume` or `latency = queue + compute + network`) make MECE concrete. Do **not** gather data across every branch: attach a hypothesis to each branch and fetch the single smallest disconfirming fact to prune non-matching branches early.

### Iceberg Model

Look beyond the visible event to find deeper systemic forces. Use for _recurring_ problems.

Work through four levels, from surface to depth:

1. **Event** — What just happened? (the immediate symptom)
2. **Pattern** — Has this happened before? What trends recur?
3. **Structure** — What systems, processes, or code architecture produce this pattern?
4. **Mental Model** — What beliefs or assumptions allow the structure to persist?

Intervene at the deepest feasible level. Fixing events = firefighting. Changing structures = prevention.

**Stocks, flows, feedback loops & delays:** Map accumulating stocks (queues, tech debt, trust—drain fast, refill slowly) and causal links (`+` same direction, `-` opposite). Count `-` signs around any cycle: an **even** count is a **reinforcing spiral** (e.g., *backlog ↑ → rush ↑ → bugs ↑ → rework ↑ → backlog ↑*—pushing faster worsens it; break a link instead), while an **odd** count is a **balancing** loop. When feedback has delay, wait for the lag before turning the dial again to avoid oscillation. Skip systems loops for isolated one-off faults (a burnt-out bulb just gets replaced).

### First Principles Thinking

Break free from assumptions. Use when you're stuck because "that's just how it works."

1. **Question every assumption** — "Why do we believe X must be this way?"
2. **Decompose to fundamental truths** — What are the undeniable facts? (physics, math, API contracts, spec guarantees)
3. **Reconstruct from scratch** — Given only these truths, what's the optimal solution? Ignore how it's "always been done."

Example: Instead of "this library is slow, find a faster one," ask "what computation do we actually need? Can we avoid it entirely?"

When the disputed constraint involves interdependent human choices, reconstruct each actor's incentives, information, options, constraints and plausible reactions. Compare competing strategic explanations against observed choices and disconfirming evidence; treat motives as hypotheses, not facts. Return evidence, unknowns and discriminating checks to this investigation. If specialist strategic analysis is unavailable, do not infer hidden motives or present a single explanation as established.

---
