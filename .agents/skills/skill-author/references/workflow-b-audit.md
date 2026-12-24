# workflow-b-audit

## Workflow B — Audit & Maintain

Use whatever tracking data exists; if none, run a qualitative audit from git history, handoffs, review findings, and manual inspection. Note missing data and never fabricate statistics.

**Scope first:** For targeted drift checks, sample only source-linked rules/skills. Compare guidance with executable instructions, resolve contradictions, and state what was not inspected. Apply `portability-and-reader-contract.md` to reusable bundles and routing pointers.

### Phase B1 — Rule Audit

For each rule in scope, check:
1. **Effectiveness:** Did it prevent a real failure? (Unknown ≠ automatic deprecation.)
2. **False positives:** Did it block valid work? → soften.
3. **Coverage gap:** New evidenced failure? Refine existing rule first (scale formality to recurrence and consequence; act immediately on data-loss/security/financial hazards).
4. **Abstraction & context cost:** Right level? Check byte/`~chars/4` tokens against [context ceilings](instruction-bloat-and-mcp-caution.md#context-budget-ceilings) and flag duplicate prose across `AGENTS.md`, rules, and `WIRING`.

### Phase B2 — Skill Audit

For each skill in scope, check:
1. **Usage:** Active? Rare specialized task → keep; obsolete task type → deprecation candidate.
2. **Quality & completeness:** High review-finding rate or stale tooling/patterns?
3. **Size & scenario token regression:** Compare bytes/`~chars/4` tokens for `SKILL.md` (≤6 KB / ~1.5k tok), hot-path `references/*.md` (≤8 KB / ~2k tok), and **matching-scenario totals** (always-on + triggered policies + maps + activated router + first-hop refs) against prior baseline. Flag stacked additions or cross-layer duplication.
4. **Lifecycle stage:** Prototype → Hardening → Adoption → Maintenance → Deprecation candidate.
5. **Reader outcome & portability:** Works copied alone outside the pack (including templates/scripts/catalogs), with a sibling rename, and without author chat?

### Phase B2-Sim — Scenario/Result Simulation

Verify observable outcomes, not prose plausibility. Derive scenarios from requirements and risks **before** running:

| Scenario type | Purpose |
|---|---|
| Normal case | Representative success path |
| No-op / minimal case | Trigger with nothing to do (zero-finding pass, trivial edit) |
| Authority / boundary violation | Crosses a declared stop (e.g., author as judge, skipped approval) |
| Missing capability / failure path | Required role or check unavailable |

For before/after comparisons, use identical inputs, authority, and capabilities. Execute checks where feasible; label prose-only checks **source simulation** (never runtime/independence proof). Do not simulate independent roles (`UNVERIFIED` if unavailable). Record actual results separately from source conclusions:

`| Scenario | Actual result | Source/prose conclusion | Expected vs. actual | Evidence locator | Defect / FP | Confounders |`

A failing or unavailable actual check overrides a source-level `PASS`.

### Phase B3 — Failure Review

Start from completed maintainer feedback (task, outcome, correction, missing evidence); ask rather than fabricate. Aggregate first detection source, gap type (routing/workflow/rule/context/tool), smallest fix, and missing evidence. Keep execution records in memory, not consumer docs.

Answer: (1) What mistake occurred? (2) Should an existing rule have caught it—why didn't it? (3) New rule needed? (4) Could a skill step prevent it? Sources: git reverts, review findings, handoff blockers.

### Phase B4 — Produce Maintenance Report

Include:
1. Executive summary (top 3 actions)
2. Rule changes (B1) and skill/lifecycle changes (B2)
3. Scenario token budget deltas (before/after) and bloat/duplication findings
4. Proposed additions from failure review (B3)
5. Removal/transition candidates (update `INDEX`, `WIRING`, live refs; no legacy-pointer stubs)
6. Glossary drift, data gaps, and next review date

For targeted audits, a compact `source → gap → change → evidence` table suffices. State source checks separately from executed journeys.
