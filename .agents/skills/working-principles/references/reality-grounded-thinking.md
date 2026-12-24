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

4-level reasoning toolkit (*Clear → Correct → Solve & Decide → Ahead*).

- **Use when:** ambiguous framing, failure diagnosis, competing options, estimates/risk, abandoning failing paths, or rules/metrics changing behavior.
- **Skip when:** mechanical, trivial, or settled by verified source with no trade-offs/second-order risks.
- **Inputs → Output:** prompt/facts/actors/constraints/authority → compact note separating facts from inferences, tested assumptions, `>=3` options (when deciding) by reversibility & second-order effects, calibrated range or 3-scenario robustness, and 1 falsifiable pivot condition.
- **Absence contract:** no special tools required. Missing reference-class/base-rate data → mark `UNVERIFIED`, fall back to 3-scenario robustness + reversible probes (never invent `%`). Grants no execution/spending/scope/approval authority.

## Level 1 — Verify Reality (*Clear*)

1. **System-2 triggers:** pause when (a) answer is instant on a consequential choice, (b) numbers/rates drive it, (c) urgency pushes action, or (d) incentives reward speed over correctness. Trust rapid intuition only if Kahneman–Klein's 3 conditions hold: stable regular environment, extensive practice, rapid unambiguous feedback.
2. **Externalize & test:** past ~4 interacting variables, write a list, comparison table, or causal diagram. Run the **Feynman test** (plain language without jargon reveals gaps). For consequential forecasts, keep a 4-line journal: `Facts | Prediction + % | Basis | Actual Outcome`.
3. **Operational definitions:** keep load-bearing claims clear, accurate, specific, relevant. Define terms by observable checks (e.g., p95 `< 200 ms`, not "snappy"); test false exclusions & inclusions.
4. **See/Think/Wonder & Ladder of Inference:** separate raw facts from assigned meaning. Walk down `action ← conclusion ← assumption ← meaning ← selected data ← full pool` to check omitted contradicting facts.
5. **Steelman (Rapoport):** state the strongest fair version of a premise/hypothesis and what holds before pinpointing the failing link.

For reconciling repo artifacts with intent, see [source integrity](source-integrity.md).

## Level 2 — Stress-Test Reasoning (*Correct*)

1. **Hidden-assumption bridge:** rewrite as `Premise(s) → Conclusion`. Negate the unstated bridge (**inversion test**); if the conclusion collapses, verify that bridge first.
2. **Inference discipline:** separate *deduction*, *induction*, *abduction*. Reject **affirming the consequent** (`if A then B; B; ∴ A`)—test competing causes before patching A.
3. **Active debiasing:** list **3 ways** your favored plan could fail; write **1 falsifiable switch condition** before checking; generate options/estimates before anchoring on the prompt's numbers; roleplay the strongest rival hypothesis.
4. **Top 5 fallacy breakers:** *False dilemma* → name a 3rd option · *Straw man* → check the actual source · *Bandwagon* → popularity ≠ fit · *Ad hominem* → test claim independently · *Correlation → causation* → check coincidence, reverse causation, confounder.
5. **Evidence & number hygiene:** 5-tier ladder: *anecdote < expert opinion w/o data < observational < controlled experiment < synthesis* (fluent prose/AI confidence = tier 0). Check: count, denominator `N`, baseline, relative vs. absolute change, mean vs. median skew, regression to the mean. Verify primary sources laterally.

See [research principles](research.md) for web/document hygiene.

## Level 3 — Frame & Decide (*Solve & Decide*)

1. **Gap definition:** problem = *current → desired* state. Reject symptoms or pre-baked fixes ("add Redis") as the problem. Reframe broader/narrower, consumer-view, inverted ("what guarantees failure?"), or drop one assumed constraint.
2. **MECE issue tree:** split into mutually exclusive, collectively exhaustive branches (e.g., `latency = queue + compute + network`). Attach a hypothesis per branch; run the smallest disconfirming check to prune early.
3. **Diverge then converge:** generate `>=3` distinct options first (inversion, cross-domain analogy, constraint removal), then score by impact/effort/risk.
4. **Process vs. outcome:** avoid *resulting*—judge by decision-time info and process quality, not luck.
5. **Doors, widening & sunk cost:**
   - **Two-way doors** (reversible, local): decide fast with a bounded probe.
   - **One-way doors** (data loss, API break, lock-in): widen binary frames to `>=3` options, score 4–6 pre-weighted criteria, run a **pre-mortem**, set early warning + stop trigger. Reject any option whose plausible worst case causes unacceptable ruin even if EV > 0.
   - **Sunk cost / 10-10-10 / Control:** ask *"starting from 0 today, would I pick this?"*; check 10m/10mo/10y; focus on controllable safeguards.

See [planning](planning.md) for discovery and alignment.

## Level 4 — Systems, Probability & Uncertainty (*Ahead*)

1. **Iceberg depth:** *Event → Pattern → Structure → Mental model*. Repeating events need structural fixes, not repeated event patches.
2. **Stocks, flows & loops:** trust/debt/backlogs are stocks (drain fast, rebuild slow). Even `-` links = **reinforcing loop** (break a link via WIP limits/checks—speed worsens rework loops); odd `-` links = **balancing loop**. Respect delays to avoid overcorrection.
3. **Second-order effects & proxy gaming (*"And then what?"*):** check how actors/optimizers satisfy metrics while defeating goals. Leverage (weak→strong): parameters → rules/info flows/goals/mental models (Meadows). Skip loops for isolated one-off faults.
4. **Outside view & base rates:** anchor in historical reference classes (*outside view*) before local adjustments (*inside view*). Convert conditionals to natural frequencies out of 100/1,000 (90% detector on 1% base rate → 9 TP vs. ~99 FP → ~8% true prob). Track calibration via Brier `(p - o)^2` (`0.25` = constant 50%).
5. **Knightian uncertainty & AI co-thinking:** when probabilities aren't estimable, test **favorable / base / adverse** scenarios for survivability, optionality, and early indicators. With AI: form an independent baseline first, use AI adversarially to find flaws, verify critical claims via Level 2.

For interdependent human/org responses, pair with [incentives and constraints](incentives-and-constraints.md) and [domain game theory](domain-principles.md#game-theory).

## Worked Example: Checkout Timeouts Spike

*"Timeouts spiked 3×—add client retries and a cache."*
- **L1:** Logs show p95 `400 ms → 4.2 s` only during `:00` batch billing; `N=12,000`, error rate `0.4% → 1.2%` (`3×` relative, `+0.8 pp`).
- **L2:** Reject *"timeouts → slow reads → cache"*; check DB write-lock queue at `:00`.
- **L3:** Real problem = lock contention during billing bursts. Options: (a) retries+cache, (b) throttle/isolate `:00` billing (two-way), (c) async invoice settlement (one-way).
- **L4:** (a) causes a reinforcing retry storm + stale mutable state; (b) breaks the loop directly and survives all 3 load scenarios.

## Habits

Build 3–7 automatic triggers: **When** (observable) → **Do** (action) → **Because** (failure mode) → **Evidence** (past instance). Keep entry-point tripwires light; load deep refs on trigger.
