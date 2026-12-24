# Multi-Perspective Deliberation

Challenge a decision, design, plan, or draft with complementary perspectives; host owns synthesis. Deliberation never authorizes implementation.

## Execution mode

- **Delegated only:** separately scoped real workers under the main skill's bounded handoff contract (or dispatch capability) with allowed actions, output contract, bounds, stop behavior. Exchange concise positions for cross-challenge.
- **Blocked:** unavailable/denied delegation or missing required worker evidence stops this path. **No simulated or solo fallback.** One worker instance = one perspective.

## Select the smallest useful cast

Primary + ≥1 separate worker minimum; typically 2–4 relevant lenses whose answers can change the decision.

- **Engineering/product:** Product Owner, Architect, Developer, Security Auditor, Devil's Advocate.
- **Finance/investment:** author allocation/opportunity memos with an available investment-analysis capability first (if absent, mark suitability `UNVERIFIED` and return to owner). Default cast: Investment Analyst + Portfolio Manager + Financial Reviewer or Investment Quality Reviewer + Devil's Advocate (always for investment panels). Add Macro (regime), Money Flow (credit refinancing), Sentiment (crowded crypto/thematics).

## Persona discovery

Query `assets/personas.csv` (from the skill root) via any authorized tool (BM25, temp SQLite, DuckDB, Nushell, or MCP). Search `id`, `name`, `group`, `domain`, `use_when`; return ≤5 candidates with locators; never read the whole CSV into context. Load selected prompt by YAML `name:` via:

```sh
bash references/discover-personas.sh prompt "Financial Investment Analyst"
```

If discovery is unavailable, use default lenses without claiming a library prompt was loaded; missing mandatory expertise remains a blocker.

## Dialogue and synthesis

1. **Setup:** topic, source/decision contract, allowed actions, lenses.
2. **Opening positions:** blind independent stances before cross-sharing (omit primary's preferred solution).
3. **Discussion:** relay material concerns; perspectives test assumptions and revise.
4. **Convergence:** final adjusted positions, agreement, contested points, needed evidence.
5. **Synthesis:** host produces consensus, strongest dissent, pre-mortem risks/mitigations, verdict (`PROCEED | REVISE | RETHINK`). Conflicting viable branches → [Branch-graft synthesis](branch-graft-synthesis.md).

**Anti-groupthink controls:** blind opening drafts, authority speaks last, dedicated flaw-finder (Devil's Advocate / pre-mortem), verify critical facts/numbers against primary sources.

## Output shape

```markdown
# Deliberation: [Topic]
- Mode: Real delegated team | Blocked (no solo/simulated fallback)
- Perspectives and evidence scope:
## Consensus
## Divergence / strongest dissent
## Pre-mortem: failure scenarios and mitigations
## Verdict and actions
PROCEED | REVISE | RETHINK
```

Never forward raw worker prose as host decision, expose internal reasoning, or treat agreement/`TASK_COMPLETE` as proof or user acceptance.
