---
metadata:
  prototype: "2026-10-28"
  review-after: "1–2 real uses"
---

# Cold-reader techniques

Tests whether an artifact and its authoritative sources communicate the intended contract without the author's conversation (borrowed Goldfish technique). Apply proportionately inside an assigned review.

- **Freshness:** Launch an independent fresh context with evidence that author conversation and prior answers were not inherited (do not fork/resume; new ID ≠ proof). If unavailable, mark `UNVERIFIED`.
- **Neutral inputs:** Read original requirements, target, and authoritative references (including approved design rationale) before author verdicts or prior findings. Defer gold answers and completion narratives. Disclose any contamination.
- **Stop precisely:** Missing source, leaked answer, unavailable freshness, or broken isolation blocks the affected judgment (`UNVERIFIED`/`INCOMPLETE`). Fresh conversation ≠ tool/filesystem confinement.

## Techniques (choose only what the assignment needs)

### Explainback (implementation-ready artifacts)
Before listing findings or reading the author's verdict, reconstruct:
- **Outcome & boundary:** user, observable result, included/excluded work.
- **Contracts:** inputs/outputs, defaults, errors, visible effects, compat/recovery obligations (with source locations).
- **Decisions:** unresolved consequential choices forcing an implementer to invent behavior (vs discretionary internals).
- **Evidence:** what sources establish, what is missing, and what execution is unverified.

Compare against original requirements; report only consequential omissions/contradictions under the existing finding schema.

### Approved-contract drift check (optional, assigned audits)
Compare affected approved claims against implementation, tests, and observed behavior (respect diff boundary for changesets):
- **Approved evolution:** later authorized decision supersedes old claim (cite both; not a defect).
- **Accidental divergence:** active approved claim contradicted (cite mismatch).
- **Unknown:** missing/ambiguous authority or evidence (`UNVERIFIED`).

## Close

Record source coverage/revisions, freshness evidence, actual reads, unavoidable exposure, and action-scope compliance before optional author reconciliation.
