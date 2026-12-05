---
metadata:
  lifecycle: "Prototype"
  created: "2026-12-05"
  review-after: "1–2 real uses or next quarterly skill audit"
  maintenance-review: |-
    Prototype. Source checks do not establish live agent compliance; review after
    1–2 real decision-framing or estimation uses for option quality and calibration.
---

# Decision Framing and Forecasting

- **Use when:** framing consequential choices, door reversibility, sunk-cost pivots, timeline/effort estimates, or deep uncertainty.
- **Skip when:** the choice is deterministic, trivial, or already settled by an authoritative source.
- **Capability and absence contract:** requires no external tools or installations. When reference-class or base-rate data is unavailable, mark the base rate `UNVERIFIED` and switch to 3-scenario robustness rather than fabricating numbers. This guide informs judgment; it grants no execution, spending, scope, or approval authority.

## 1. Process vs. Outcome & Door Reversibility

- **Avoid resulting:** `Outcome = Decision Quality + Luck`. Judge decisions by the information and process available at decision time—do not abandon sound methods after one bad roll or repeat reckless shortcuts after one lucky win.
- **Two-way vs. one-way doors:** Match rigor to reversibility:
  - **Two-way doors** (easily reversed, bounded blast radius): move quickly with a reversible probe rather than holding extended design rounds.
  - **One-way doors** (hard to reverse: schema/data loss, public API breaks, deletions, architectural lock-in): slow down, externalize `>4` factors in a table, run a pre-mortem, and pre-commit stop triggers.

## 2. Widen Options, Pre-Weighted Criteria & Ruin-Constrained EV

- **Widen binary frames:** *"Should we do X?"* is a narrow frame. Generate `>= 3` distinct alternatives (*"what else could we do with this same time and budget?"*) and state the opportunity cost (best forgone alternative).
- **Pre-weighted matrix:** Pick `4–6` criteria and **assign weights before scoring options**. The matrix surfaces priority conflicts between gut feel and logic rather than replacing judgment.
- **Ruin-constrained Expected Value:** When payoffs are estimable, compute `sum(p_i × outcome_i)`. **Reject any option whose plausible worst case causes unacceptable ruin**, even if expected value is positive.

## 3. Sunk-Cost, Horizon & Pre-Mortem Defenses

- **Zero-base sunk-cost test:** Prior effort is gone regardless. Ask: *"If starting from zero today with current facts and remaining budget, would I choose this exact path?"* (and *"what would I advise a peer in this spot?"*).
- **10-10-10 horizon check:** How will this choice look in `10 minutes`, `10 months`, and `10 years`?
- **Dichotomy of control:** Invest analysis and effort in what depends on you (*judgment, reversible execution, safeguards*), not uncontrollable outcomes.
- **Pre-mortem & stop trigger:** Imagine the plan failed completely `6–12` months out → list failure causes → select the top 3 failure modes → attach a prevention step, an **early warning indicator**, and one **pre-committed sober stop/pivot threshold**.

## 4. Calibration, Outside View & Natural-Frequency Base Rates

- **Numerical calibration:** Replace vague odds (*"likely"*, *"probably"*) with explicit `%` ranges where estimable; a calibrated `80%` forecast still misses roughly `1` in `5` times. Track `(p - o)^2` (**Brier score**, lower is better; `0.25` is the constant-50% benchmark) on consequential predictions.
- **Outside view vs. inside view:** Inside-view estimates sum idealized step durations and systematically underestimate delays (planning fallacy). Anchor first in historical **reference-class outcomes** (*outside view*), then adjust cautiously for local differences.
- **Natural-frequency base rates:** Convert conditional percentages into counts out of `100` or `1,000` before updating on a signal (e.g., `1%` prevalence + `90%` sensitivity + `9%` false positive → `9` true positives out of `98` total positives `≈ 9%`, not `90%`). Never ignore low base rates.

## 5. Knightian Risk vs. Uncertainty → 3-Scenario Robustness

When outcomes or odds are genuinely unknowable (*Knightian uncertainty*, such as unproven architecture or adoption), fabricating exact percentages is false precision. Instead:

1. Draft **Favorable**, **Base**, and **Adverse** scenarios.
2. Score candidate moves across all three; pick the move that remains **survivable across all scenarios** rather than optimal only in the best case.
3. Prefer **optionality** (staged/reversible commitments) and attach observable **early warning indicators** showing which scenario is unfolding.
