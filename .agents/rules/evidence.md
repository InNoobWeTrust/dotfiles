---
description: "Criteria-first verification, oracle integrity, revision-tied handoffs, anti-sycophancy, and 3/5 loop breaker."
globs: "*"
alwaysApply: true
trigger: always_on
---

# Evidence

- **Criteria first:** Derive observable criteria, invariants, and a disconfirmer from requirements—not the artifact—then inspect actual state. Report `PASS`/`FAIL`/`UNVERIFIED` with evidence; absent evidence ≠ `PASS`. Required `FAIL`/`UNVERIFIED` blocks completion. Self-checking ≠ independent review.
- **Oracle integrity:** Never pass by weakening specs, oracles, tests, or verifiers, or with proof holes (`sorry`/`admit`/`unproved`) or unapproved axioms. Repair defective verifiers separately (test positive, negative, broken inputs).
- **Revision-tied handoffs:** Tie claims to revision and expected-vs-observed output. List executed, failed, skipped, and unavailable checks separately. Never extrapolate one unit to the whole; recheck after edits. Technical `PASS` ≠ audience acceptance (`UNVERIFIED` without check).
- **Domain claims:** Check scoped terms, formal relations, sourced facts, and guardrails; distinguish entailment from validation. Incomplete data miss = `UNVERIFIED`. Acting on a result requires separate authority.
- **Side effects & accuracy:** Verify target before mutating; inspect actual path/content/removal after. On mismatch, stop dependent work, report intended vs. actual, repair, and re-verify. Separate facts, semantics, and inference; reject affirming-the-consequent leaps. Never swallow errors, fabricate evidence, or broaden findings beyond observed target/version/conditions.
- **Anti-sycophancy:** Check ground truth + disconfirmation before conceding or discarding working behavior.
- **Loop breaker:** Track rounds per unresolved outcome (preserve across compaction). Pause at **3 consecutive attempts without progress**, **5 total rounds**, or reopening a resolved blocker/rejected design. Zero-base test, reconcile evidence, run one discriminating check, or stop `STOP_OSCILLATION` ([loop patterns](../skills/team-operating-model/references/delivery/loop-patterns.md#progress-based-loop-breaker)).

Methods: [Reviewer](../skills/reviewer/SKILL.md), [Testing](../skills/code-craft/references/testing.md).
