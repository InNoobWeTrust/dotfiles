---
name: investment-assessment
description: "Assess investments, size positions, allocate across asset classes or review a portfolio. Covers product diligence, market regimes, liquidity, risk and return."
---

# Investment Assessment

Decision-grade evaluation of **what to own, how much, and why now** for an investor with explicit rails (goals, max pain, horizon, liquidity, tax). Works at three levels:

1. **Single opportunity** (one bond, stock, fund, gold lot, crypto position)  
2. **Sleeve / asset-class choice** (credit vs equity vs gold vs cash)  
3. **Whole portfolio** (allocation, cycle fit, rebalance)

Separates **Observed / Inferred / Recommended**. Not a licensed advisor.

Use this workflow for opportunity diligence, portfolio risk, position sizing and after-tax comparisons across assets. For company positioning or candidate screening alone, use the appropriate public-research workflow. Challenge guaranteed-return assumptions. Formal advisory engagements, software reviews and day-trading signals fall outside this skill.

## Compose (do not reinvent)

| Need | Load / hand off |
|---|---|
| Open option space before numbers | Creative ideation / product brief workflow |
| Issuer / company / country public signals | Public-signal intelligence workflow |
| Challenge a draft memo | Multi-perspective deliberation with finance roles |
| Independent review of memo | Independent investment-memo evaluation of suitability, assumptions, risks and disclosures |
| High-stakes crowd challenge | Multi-perspective deliberation / finance cast |
| Delegation contracts | Safe delegation workflow |

### Finance cast

Use each named persona as an analytical role and perspective. Apply each as an explicit reasoning lens. Persona system prompt bodies may be available from a deliberation skill's persona library if that capability is present in your installed pack; otherwise use the role names below as analytical perspectives.

| Persona | When |
|---|---|
| Financial Investment Analyst | Thesis, risk/return, alternatives |
| Portfolio Manager | Weights, correlation, risk budget |
| Macroeconomic Analyst | Regime, CPI, FX, rates, cycle |
| Microeconomic Analyst | Issuer/business unit economics |
| Money Flow Analyst | Liquidity, funding, flows |
| Sentiment Analyst | Crowding, narrative extremes |
| Trading Strategist | Timing / expression (not core IPS) |
| Investment Quality Reviewer | Suitability gate |
| Financial Reviewer | Assumption & disclosure audit |

**Default light cast:** Investment Analyst + Portfolio Manager + Macro (if cycle/macro in scope) + Financial Reviewer or IQ Reviewer.  
**Credit-heavy add:** Money Flow. **Crowded trade add:** Sentiment.

## Phase map (mandatory order)

1. **Investor rails** — goals, max pain, horizon, liquidity, tax, constraints, existing book.  
2. **Decision type** — single name / sleeve / full portfolio.  
3. **Regime & cycle** — growth, inflation, rates, FX, risk appetite; what the regime **favors / hurts**.  
4. **Opportunity or book map** — facts from primary sources; cash-flow rights; costs; liquidity.  
5. **Asset-class module(s)** — lazy-load only matching files under `references/asset-classes/`.  
6. **Cross-asset comparison** — roles first, then net expected outcomes; no fake IRR equivalence across unlike jobs.  
7. **Sizing & portfolio fit** — risk budget, concentration, correlation in stress, rebalance rules.  
8. **Decision card** — GO / HOLD / TRIM / SKIP + triggers.  
9. **Optional challenge** — deliberation or `investment-memo` review lens.

For the detailed sequence, see the [assessment phases](references/phases.md). For asset-specific diligence, load only the relevant [asset-class modules](references/phases.md#phase-5--asset-class-modules).

## Hard rules

1. **Disclaimer** on every decision artifact.  
2. **Rails before tickers** — no size without max pain / horizon / job of the money.  
3. **Observed ≠ Inferred ≠ Recommended.**  
4. **Role discipline** — each sleeve has a job (liquidity, ballast, growth, hedge, speculation); do not relabel speculation as cash.  
5. **Regime honesty** — state which cycle regime you assume; stress the opposite.  
6. **Primary sources** for product terms; OCR scanned docs; never invent covenants/fees.  
7. **Tax-net and fee-net** before “beats X.”  
8. **Size to loss budget** in a plausible left tail for *that* asset (not only average path).  
9. **Correlation in crisis** — gold/credit/equity/crypto often couple badly when it matters.  
10. **Liquidity is a feature** — illiquid sleeves need HTM planning.  
11. No fabricated prices, ratings, or legal opinions.  
12. Not licensed advice; no market manipulation or unauthorized access help.

## Default deliverable

Use the [investment memo template](references/phases.md#memo-template) and [decision card](references/phases.md#phase-8--decision-card). Include the rail limits, source evidence, scenario results, net comparisons, sizing ceiling, verdict and review triggers.

## Stop conditions

- Rails incomplete for sizing → ask.  
- Binding product terms missing → no GO on that product.  
- User demands guaranteed return / denies left tail → reframe or refuse GO.  
- Fraud, unauthorized access, manipulation → stop.  

## Deliverable checklist

- [ ] Disclaimer  
- [ ] Rails complete enough for the decision type  
- [ ] Regime assumption stated  
- [ ] Observed / inferred / recommended labeled  
- [ ] Correct asset-class module(s) applied  
- [ ] Fees/tax netted or marked unknown  
- [ ] Left-tail size ≤ risk budget / max pain  
- [ ] Stress correlation considered  
- [ ] Triggers for review/exit  
- [ ] Sources listed  

For recurring mistakes, use [anti-patterns](references/anti-patterns.md). See [regime and cycle](references/regime-and-cycle.md) for base and stress assumptions, and [portfolio construction](references/portfolio-construction.md) for allocation across sleeves.
