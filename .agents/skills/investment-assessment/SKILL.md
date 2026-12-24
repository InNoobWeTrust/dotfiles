---
name: investment-assessment
description: "Assess investments, size positions, allocate across asset classes or review a portfolio. Covers product diligence, market regimes, liquidity, risk and return."
---

# Investment Assessment

Decision-grade evaluation of **what to own, how much, and why now** under explicit rails (goals, max pain, horizon, liquidity, tax) for (1) single opportunities, (2) sleeve choices, or (3) whole portfolios. Separates **Observed / Inferred / Recommended**. Not a licensed advisor. Challenge guaranteed returns; excludes formal advisory engagements, software reviews, and day-trading signals.

## Composition & finance cast

Reuse existing workflows: ideation/product brief (open options), public-signal intelligence (issuer/country facts), deliberation (draft challenge), independent `investment-memo` review (suitability, assumptions, risks, disclosures), safe delegation.

Analytical lenses (load deliberation persona prompts if installed; else apply roles directly):

| Persona | Focus |
|---|---|
| Investment Analyst | Thesis, risk/return, alternatives |
| Portfolio Manager | Weights, correlation, risk budget |
| Macro / Micro Analyst | Regime/CPI/FX/rates; unit economics |
| Money Flow / Sentiment | Liquidity/flows; crowding/extremes |
| Trading Strategist | Timing/expression (not core IPS) |
| IQ / Financial Reviewer | Suitability, assumptions, disclosures |

Default light cast: Investment Analyst + PM + Macro (if in scope) + Financial/IQ Reviewer. Add Money Flow (credit) or Sentiment (crowded trade).

## Phase map (mandatory order)

1. **Rails** — goals, max pain, horizon, liquidity, tax, constraints, existing book.
2. **Decision type** — single name / sleeve / portfolio.
3. **Regime & cycle** — growth, inflation, rates, FX, risk appetite (favors/hurts).
4. **Opportunity / book map** — primary sources, cash-flow rights, costs, liquidity.
5. **Asset-class module(s)** — lazy-load only matching `references/asset-classes/` files.
6. **Cross-asset comparison** — roles first, then net outcomes (no fake IRR across unlike jobs).
7. **Sizing & fit** — risk budget, concentration, stress correlation, rebalance.
8. **Decision card** — GO / HOLD / TRIM / SKIP + triggers.
9. **Optional challenge** — deliberation or `investment-memo` review.

Refs: [phases](references/phases.md) · [modules](references/phases.md#phase-5--asset-class-modules) · [regime](references/regime-and-cycle.md) · [portfolio](references/portfolio-construction.md) · [anti-patterns](references/anti-patterns.md).

## Hard rules & stops

1. **Disclaimer** on every artifact (not licensed advice).
2. **Rails before tickers** — no size without max pain, horizon, and job of money.
3. **Observed ≠ Inferred ≠ Recommended.**
4. **Role discipline** — liquidity, ballast, growth, hedge, speculation (never relabel speculation as cash).
5. **Regime honesty** — state assumed regime; stress the opposite.
6. **Primary sources** — OCR scanned docs; never invent covenants/fees/prices/ratings/legal opinions.
7. **Tax-net & fee-net** before “beats X.”
8. **Left-tail sizing** to loss budget; check **crisis correlation** and **HTM liquidity**.
9. No market manipulation or unauthorized access help.

**Stop if:** rails missing for sizing (ask) · binding terms missing (no GO) · guaranteed return/denied left tail (reframe or refuse GO) · fraud/manipulation/unauthorized access (stop).

## Deliverable

Use [memo template](references/phases.md#memo-template) + [decision card](references/phases.md#phase-8--decision-card): disclaimer, rails, regime, Observed/Inferred/Recommended labels, matching module(s), net fees/tax (or unknown), left-tail size ≤ risk budget, stress correlation, review/exit triggers, sources.
