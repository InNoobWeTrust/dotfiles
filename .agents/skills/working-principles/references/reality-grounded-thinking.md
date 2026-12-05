---
metadata:
  lifecycle: "Prototype"
  created: "2026-12-05"
  review-after: "1–2 real uses or next quarterly skill audit"
  aci-result: "PASS"
  aci-risks: "Turning 4 levels into checklist bureaucracy on trivial edits, or inventing base-rate numbers when historical data is missing."
  aci-upgrades: "Explicit skip boundary for mechanical steps; 3-scenario robustness and UNVERIFIED fallback when base-rate data is unavailable; bundle-internal links only."
  maintenance-review: |-
    Prototype. Review after 1–2 real non-trivial planning or diagnosis uses for
    reduced premature-patch errors and absence of analytical bloat. Source-level
    walkthroughs do not establish measured compliance.
---

# Reality-Grounded Thinking

A 4-level reasoning toolkit for avoiding fluent, reality-disconnected choices. Adapted from the 4-level roadmap (*Clear → Correct → Solve & Decide → Ahead*) and distilled into concrete `When → Do` habits.

- **Use when:** framing an ambiguous problem, diagnosing a failure, selecting among competing approaches, estimating timelines or risk, deciding whether to abandon a failing path, or introducing rules or metrics that change actor behavior.
- **Skip when:** the task is mechanical, trivial, or explicitly settled by a verified source with no unresolved trade-offs or second-order risks.
- **Inputs:** the prompt or symptom, observed system facts, affected actors/consumers, constraints, and decision authority.
- **Outputs:** a compact reasoning note separating verified observations from inferences, naming tested assumptions, comparing `>=3` distinct options (when deciding) by reversibility and second-order effects, stating either a calibrated outside-view range or 3-scenario robustness, and naming one falsifiable stop/pivot condition.
- **Capability and absence contract:** requires no special tooling, external services, or installations. When reference-class or base-rate data is unavailable in accessible sources, mark the base rate `UNVERIFIED` and fall back to 3-scenario robustness and reversible probes rather than inventing percentages. This guide informs judgment; it grants no execution, spending, scope, or approval authority.

---

## Level 1 — Verify Reality (*What is actually true here?*)

1. **System-2 stop triggers & intuition limits:** pause whenever (a) an answer arrives instantly on a consequential choice, (b) a claim leans on numbers or rates, (c) urgency or frustration pushes action, or (d) an incentive rewards speed over correctness. Ask: *Where did this answer come from, and what breaks if it is wrong?* Trust rapid pattern-matching intuition **only** when Kahneman–Klein's 3 conditions hold: a stable regular environment, extensive repeated practice, and rapid unambiguous feedback.
2. **Externalize working memory & test understanding:** human and context-window reasoning drops constraints past ~4 interacting variables. Write factors into a compact **list** (disconnected items), **comparison table** (options vs. criteria), or **causal diagram** (linked dependencies) before deciding. Apply the **Feynman jargon-free test**: explain the claim plainly without jargon—wherever it stalls is an unverified gap. Keep a **4-line anti-hindsight Thinking Journal** (`Facts | Prediction + % | Basis | Actual Outcome`) for consequential forecasts.
3. **Operational definitions & Four Intellectual Standards:** keep load-bearing claims **clear, accurate, specific, and relevant**. Only define terms that the conclusion actually depends on, define them by observable checks (e.g., *"fast"* → p95 latency `< 200 ms`, not *"snappy"*), and test the boundary both ways (false exclusions and false inclusions).
4. **Separate observation from interpretation (See / Think / Wonder) & Ladder of Inference:** record raw sensory/tool facts (*what another observer or log shows*) separately from the meaning assigned to them. Before acting on a conclusion, climb back down the ladder (`action ← conclusion ← assumption ← assigned meaning ← selected data ← full pool`) to check what unselected facts contradict your narrative.
5. **Steelman before refuting (Rapoport's rule):** before rejecting a user premise, codebase design, or rival hypothesis, state its strongest fair version, what part is valid, and what it clarifies—then point to the exact failing link.

For reconciling repository history, specs, and code without mistaking stale artifacts for intent, apply [source integrity](source-integrity.md).

---

## Level 2 — Stress-Test Reasoning (*Does this reasoning hold up?*)

1. **Standard form & hidden-assumption bridges:** rewrite a claim as `Premise(s) → Conclusion`. Find the unstated bridge connecting premise A to conclusion B (e.g., *"has symptom X → must be cause X"* assumes X is the *only* cause). **Inversion test:** negate that bridge; if the conclusion collapses, the bridge is a critical hidden assumption that needs verification.
2. **Inference discipline:** distinguish *deduction* (certain if premises hold), *induction* (probabilistic generalization), and *abduction* (best explanation for clues). Watch for **affirming the consequent** (*"if A then B; B is observed; therefore A"*): verify competing causes before patching A.
3. **Active debiasing moves:** naming a bias does not neutralize it; perform concrete actions instead:
   - List **3 specific ways** your favored hypothesis or plan could be wrong.
   - Write down **one falsifiable condition** that would make you switch approaches before running the check.
   - Generate independent estimates/options *before* anchoring on the first number or suggested patch in the prompt.
   - Roleplay the strongest rival explanation trying to break your preferred move.
4. **Top 5 fallacy breakers:**
   - *False dilemma* ("X or nothing") → Ask: *What is a third option?*
   - *Straw man* → Ask: *Did the source actually claim that?*
   - *Bandwagon / consensus* → Ask: *Is popularity evidence of fit here?*
   - *Ad hominem / source dismissal* → Ask: *Would the argument change if someone else said it?*
   - *Correlation → causation* → Ask: *Coincidence, reverse causation, or a confounding third factor?*
5. **Evidence weight & number hygiene:** weigh evidence on the 5-tier ladder (*anecdote < expert opinion without data < observational comparison < controlled experiment < synthesis across trials*). Fluent AI/prose confidence is tier 0, not evidence. For any number, verify: (a) what is counted, (b) denominator (`N`), (c) baseline/comparison, (d) relative vs. absolute change (2× risk from 1/1000 to 2/1000 is +0.1 percentage points), (e) mean vs. median skew, and (f) regression to the mean after extreme outliers. Apply lateral verification: check primary sources directly rather than trusting secondary summaries.

For web and document source hygiene, see [research principles](research.md).

---

## Level 3 — Frame & Decide (*What is the real problem, and what should we do?*)

1. **Gap definition & problem reframing:** a problem is the gap between *current state* and *desired state*. Reject **symptoms** (*"build is noisy"*) and **pre-baked solutions** (*"we need Redis"*) disguised as the problem—ask *what outcome the proposed solution is meant to achieve*. When stuck, reframe the problem statement: broader, narrower, from an affected consumer's angle, inverted (*"what guarantees failure?"*), or with one assumed constraint removed.
2. **Hypothesis-driven MECE issue tree:** split big questions into mutually exclusive, collectively exhaustive branches (arithmetic decomposition like `latency = queue + compute + network` makes MECE concrete). Do not gather data for every branch—attach a hypothesis to each and fetch the smallest disconfirming check to prune branches early.
3. **Separate Diverge from Converge:** critiquing while generating options kills non-obvious solutions (driving with gas and brake pressed). First diverge (`>=3` distinct candidates; use inversion, cross-domain structure borrowing, or constraint removal/elimination); only then converge using an impact-vs-effort or risk check.
4. **Process quality vs. outcome (*avoiding resulting*):** a lucky outcome from a reckless shortcut is still a bad decision; a sound process hit by bad luck is not automatically wrong. Judge choices by information available at decision time and decision quality.
5. **Decision doors, widening, and sunk-cost escape:**
   - **Two-way doors** (easily reversible, local blast radius): decide quickly with a bounded reversible probe.
   - **One-way doors** (hard to reverse: schema/data loss, public API breaks, deletions, architectural lock-in): widen binary *"do X?"* frames to `>=3` alternatives, score against 4–6 pre-weighted criteria, run a **pre-mortem** (*"it is 6 months later and this failed completely—why?"*), and set early warning signals plus an explicit stop trigger.
   - When computing expected value (`sum of p_i * outcome_i`), **reject any option whose plausible worst case causes unacceptable ruin**, even if expected value is positive.
   - **Zero-base sunk-cost test, 10-10-10 & Dichotomy of Control:** when tempted to keep investing in a failing patch or approach because of prior effort, ask *"starting from 0 today with what I now know, would I choose this?"*, check how it looks in `10 minutes / 10 months / 10 years`, and direct effort only at controllable judgment and safeguards rather than uncontrollable outcomes.

For discovery framing and stakeholder alignment, see [planning](planning.md).

---

## Level 4 — Systems, Probability & Uncertainty (*What happens next, and with what confidence?*)

1. **Iceberg depth (Event → Pattern → Structure → Mental model):** an isolated event (*"test timed out"*) may only need a local fix, but repeating events indicate a pattern driven by system structure (incentives, coupling, queues) and underlying assumptions. Fixing only at the event layer while keeping the structure intact guarantees recurrence.
2. **Stocks, flows, delays & feedback loops:**
   - **Stocks vs. flows:** trust, tech debt, and queue backlogs are stocks that drain quickly under one bad outflow and rebuild slowly through steady inflows.
   - **Feedback loops & delays:** count causal polarities (`+` same direction, `-` opposite); an even number of `-` links forms a **reinforcing loop** (e.g., *backlog ↑ → rush ↑ → bugs ↑ → rework ↑ → backlog ↑*), while an odd number forms a **balancing loop**. Adding speed inside a reinforcing rework loop worsens it—break a link (limit WIP, insert a check) instead. When feedback has delay, wait for the lag before turning the dial again to avoid oscillation/overcorrection.
3. **Second-order effects, leverage points & proxy gaming (*"And then what?"*):** first-order intent (*"reward every rat tail to cut rats"*) triggers second-order adaptation (*"people farm rats for tails"*). Whenever introducing a rule, threshold, test assertion, or metric, ask how actors or optimizers could satisfy the metric while defeating the real goal. Per **Meadows' 12 leverage points**, tuning numbers/parameters is weakest; durable changes target rules, information flows, system goals, and mental models. **Skip boundary:** do not draw feedback loops for isolated one-off faults (a burnt-out bulb just gets replaced).
4. **Outside view, Bayesian base rates & Brier calibration:**
   - **Outside view vs. inside view:** inside-view estimates sum ideal step durations and systematically underestimate delays. Anchor in historical reference-class outcomes (*outside view*) first, then adjust with current evidence.
   - **Natural-frequency base rates & Brier check:** convert conditional probabilities into counts out of `100` or `1,000` (e.g., a 90%-accurate detector on a 1% base-rate condition yields `9` true positives and `~99` false positives out of `1,000` → `~8%` true probability, not `90%`). Never mistake a strong signal on a rare condition for near-certainty. Track calibration with the Brier score `(p - o)^2` (`0.25` constant-50% baseline; a single miss on an `80%` forecast does not refute it).
5. **Knightian uncertainty & AI co-thinking discipline:** when outcome probabilities cannot be meaningfully estimated (novel architecture, unknown adoption), inventing a percentage is false precision. Evaluate candidate moves across **favorable**, **base**, and **adverse** scenarios; choose the move that remains survivable across all three, preserves optionality, and defines observable early indicators showing which scenario is unfolding. When collaborating with AI, apply the 3 co-thinking rules: (1) form an independent baseline first, (2) use AI adversarially to find flaws rather than rubber-stamping fluent drafts, and (3) verify critical claims against Level-2 evidence.

When outcomes depend on interdependent human or organizational responses, combine this with [incentives and constraints](incentives-and-constraints.md) and the actor-response model in [domain game theory](domain-principles.md#game-theory).

---

## Worked Example: Checkout Timeouts Spike

**Prompt:** *"Checkout timeouts spiked 3× this week—add aggressive client retries and a cache layer."*

- **Level 1 (Clear):** Separate facts from the proposed fix. Inspect logs before assuming cache misses: checkout p95 latency rose from `400 ms` to `4.2 s` only after batch billing runs start at `:00`; `N = 12,000` checkouts, error rate jumped `0.4% → 1.2%` (`3×` relative, `+0.8` percentage points absolute).
- **Level 2 (Correct):** Reject the affirming-the-consequent leap (*"timeouts happen → DB reads must be slow → cache fixes it"*). Name the hidden bridge: caching assumes read contention causes the spike and stale checkout data is safe. Check the DB write-lock queue during `:00` billing instead.
- **Level 3 (Solve & Decide):** The real problem is *checkout lock contention during billing bursts*, not *"missing retries/cache."* Diverge `>=3` options: (a) aggressive client retries + cache (pre-baked), (b) isolate/throttle the `:00` billing batch off the checkout lock path (two-way config/schedule test), (c) separate read/write queue or async invoice settlement (one-way schema/architecture shift).
- **Level 4 (Ahead):** Option (a) triggers a classic **reinforcing retry storm** (*lock wait ↑ → timeout ↑ → client retries ↑ → DB load ↑*) and caches mutable checkout state (high second-order correctness risk). Option (b) breaks the feedback loop directly, is reversible, and survives favorable/base/adverse load scenarios.

---

## Operationalizing: Build 3–7 Habits, Not 30 Tools

Do not run every tool on every task. Turn a handful of high-leverage triggers into automatic 4-part habits: **When** (observable trigger) → **I will** (concrete action) → **Because** (named tool/failure mode) → **Evidence** (real past instance applied). In agent workflows, keep those tripwires lightweight at the entry point and load deep methods only when triggered.
