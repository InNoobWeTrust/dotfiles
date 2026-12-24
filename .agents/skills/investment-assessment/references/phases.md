# Phases — Investment Assessment (multi-asset)

## Phase 1 — Investor rails (mandatory)

| Field | Why |
|---|---|
| Goals (growth / income / preserve / hedge) | Selects favored sleeves |
| Investable capital & total NW | Concentration math |
| Max pain (abs + optional % NW) & behavioral limit | Hard/soft loss ceiling |
| Horizon & cash-need probability | Illiquidity tolerance |
| Liquidity needs (emergency separate?) | Cash sleeve floor |
| Tax residency / account type | Net returns |
| Constraints (ESG, banned names, home bias) | Feasible set |
| Existing book (by sleeve) | Marginal risk, not standalone |

**Stop** if sizing is required while max pain + horizon are missing.

## Phase 2 — Decision type

State explicitly: **A. Single opportunity** (diligence + ceiling + GO/SKIP), **B. Sleeve choice** (role competition, e.g., gold vs. credit vs. cash), or **C. Full portfolio** (target weights, bands, rebalance, budget).

## Phase 3 — Regime & cycle

See [regime-and-cycle.md](regime-and-cycle.md). State an **explicit assumption** (not a precise forecast): growth (expansion/slowdown/recession), inflation (low/stable/rising/sticky), policy rates/liquidity (easing/tight/pivot), FX (crawl/gap risk), risk appetite (risk-on/mixed/risk-off). Include **base regime + 1 opposite stress regime** and which sleeves help/hurt in each.

## Phase 4 — Opportunity or book map

- **Single name/product** (from **primary** sources): legal/economic claim, cash-flow/return engine, fees/tax/frictions, liquidity & exit, key risks (credit, market, custody, policy, smart-contract), valuation/spread context.
- **Full book:** current weights by sleeve, factor/sector/issuer overlaps, dry powder & liabilities.

## Phase 5 — Asset-class module(s)

Lazy-load **only** matching files (multiple OK for barbells):
- Deposits, money market, T-bills → `asset-classes/cash-liquidity.md`
- Bonds, notes, private credit → [credit-fixed-income.md](asset-classes/credit-fixed-income.md) (+ [vn-public-bond-pack.md](asset-classes/vn-public-bond-pack.md) for VN/similar public bond packs)
- Stocks / equity indices → `asset-classes/public-equity.md`
- Mutual funds / ETFs / CCQ → `asset-classes/funds-etfs.md`
- Gold, silver, commodities → `asset-classes/gold-commodities.md`
- BTC/ETH/alts, on-chain yield → `asset-classes/crypto.md`
- Weights across sleeves → [portfolio-construction.md](portfolio-construction.md)

## Phase 6 — Cross-asset comparison

Compare: (1) job of money (liquidity / ballast / growth / hedge / speculation), (2) **net** path (fees, tax, dilution, storage), (3) left tail under stress regime, (4) stress correlation with existing book. Reject ranking unlike jobs by one 2y IRR.

## Phase 7 — Sizing & portfolio fit

See [portfolio-construction.md](portfolio-construction.md). Defaults (override with rails): single speculative name ≤ max pain on wipeout; illiquid credit ≤ max pain (HTM default); core equity/funds sized to drawdown tolerance; gold sized to fear/need (not coupon envy); cash floor never zero if life liquidity needed. Output: target size/band + hard ceiling + what to cut if constrained.

## Phase 8 — Decision card

| Field | Content |
|---|---|
| Verdict | GO / HOLD / TRIM / SKIP / CONDITIONAL |
| Size / weight | Number + ceiling |
| Regime bet | What must stay roughly true |
| Kill criteria | Exit or refuse-add trigger |
| Review cadence | Calendar + event triggers |
| Confidence | High / med / low + unknowns |

## Phase 9 — Optional challenge

Finance cast deliberation, independent `investment-memo` review (suitability, assumptions, risks, disclosures), or swarm finance domain.

## Memo template

```markdown
# Investment assessment: [TITLE]
**Disclaimer:** Decision-support only — not licensed financial advice.
1. Rails | 2. Decision type (A/B/C) | 3. Regime (base + alt) | 4. Observed facts (sources)
5. Inferences (labeled) | 6. Class module notes | 7. Cross-asset roles & net comparison
8. Scenarios (base, soft stress, hard stress) | 9. Sizing / target weights & ceilings
10. Verdict + checklist + triggers | 11. Open items & confidence | 12. One-page card
```

Worked patterns live in class modules + [anti-patterns.md](anti-patterns.md) (bond waterline detail in [credit-fixed-income.md](asset-classes/credit-fixed-income.md)).
