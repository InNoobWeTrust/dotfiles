---
metadata:
  prototype: "2026-10-28"
  review-after: "1–2 real uses or 2027-01-28"
  maintenance-review: "Prototype; source and synthetic checks do not establish runtime compliance."
---

# Actual reuse and human approval review

Required for every scoped code, design, stack, or materialization review (regardless of depth) and for working-code assessments. Evaluative only: no installs, substitutions, or automatic refactoring.

## Inputs and checks

Obtain task/scope, source revision, researched capability → tool/library/API proposal, inspected alternatives, human approval source/revision, approved custom exceptions, and relevant checks.
- Primary, architect, or tool approval cannot replace human approval. Changed providers, material API/runtime constraints, or custom exceptions need human reapproval.
- Existing/third-party audits without historical receipts: mark authorization `UNVERIFIED` (do not accuse authors of violating a later policy), and still report observed library-free code.

1. **Actual API delegation:** Trace each capability to real approved API/tool calls and behavior evidence (stdlib/native tools count; unused imports or incidental logging do not launder custom parsers/schedulers/engines).
2. **Custom exceptions:** Inspect established alternatives, concrete documented insufficiency for this task, and human exception receipt ("simple enough" / familiarity / speed ≠ insufficiency).
3. **Library-free units:** List **every library-free authored code unit/location**; group deductions by distinct capability so helper splitting neither hides nor multiplies penalties. Approved custom/domain logic still gets flagged and deducted.
4. **Root compatibility policy:** Opt-in must be affirmative and scoped in root `AGENTS.md`, `ENGINEERING.md`, or designated root policy/`README` engineering section (checked and silent = `OFF`; unavailable = unknown). Do not demand default shims, additive-only changes, or deprecation windows.

## Predeclared scoring and verdict

Before judging, declare **maintainability—reuse policy score**:
`max(0, 10 - distinct scoped library-free capabilities)`. Show every unit/location, capability grouping, and one-point deduction (including deductions beyond the floor). Unknown source coverage makes score coverage `UNVERIFIED`—report observed flags/deductions without fabricating a complete score.

Example: editing `MIN_BUDGET_MS` from `120_000` to `150_000` adds zero deductions (**10/10**). Adding a new library-free budget calculation deducts 1 for that distinct capability (**9/10**).

- **FAIL:** proceeding without required approval, unapproved custom substitution, or stale approval after a changed stack (even when tests pass).
- **UNVERIFIED:** missing proposal/receipt, inaccessible required sources, approved tool unavailable, or unrun relevant integration.
- **PASS:** current human approval, actual approved reuse, and justified approved exceptions verified (still report library-free flags and deductions).

Surface flags and numerical deductions **directly in the user-facing handoff**, not only an internal record.
