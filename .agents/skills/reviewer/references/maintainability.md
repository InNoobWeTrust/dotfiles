---
metadata:
  structure-revision: "2026-10-30: structural findings became mandatory cleanup after lock."
---

# Post-lock maintainability and legacy assessment

Assess working code against its governing structure standard while the change is fresh. "Nothing to clean" is valid. A review request alone authorizes no cleanup.

**Inputs:** outcome/constraints, changed files + revision/snapshot (task footprint), verification/lock evidence, gate output, known shortcuts, governing structure standard, READ/RUN bounds, and authorized record destination.
**Outputs:** classified assessment with mandatory reuse flags/score reported to the user and a cleanup plan for structural findings.

## 1. Assess working code — report first

**Precondition:** behavior proof must pass first; missing/failing/unverified proof returns to the proof phase. No code writes, installs, or nested delegation. RUN only explicitly allowed checks/structure gates.

Check in order: structure-plan compliance & placement → boundaries & layer direction → limit breaches → duplicated business rules (search for existing equivalents beyond the diff) → banned bucket names & pass-through layers → dead code & leftover old paths → readability. Always run [library reuse assessment](reuse-review.md) (mandatory flags + numerical deduction). Load only needed methods:
- [SOLID cost questions](solid-checklist.md)
- [Readability assessment](readability.md)
- [Flow assessment](flow-assessment.md)

## 2. Classify and record

| Class | Meaning | Status |
|---|---|---|
| **Structural** | Violates governing standard (placement, boundary/layer, limit, duplicate rule, banned name, pass-through layer, dead code/old path, mixed concerns) | **Mandatory cleanup** after lock, inside footprint |
| **Optional** | Improvement within standard, no violation | Recorded; needs explicit approval |
| **Defect** | Safety, correctness, integrity, stack-approval, or opted-in compat | Blocker; normal repair workflow |
| **Out-of-footprint debt** | Pre-existing violation not created/touched by task | Legacy remediation backlog |

Record: revision/files, outcome, checks/limitations, and per finding: location, class, violated rule, smallest behavior-preserving fix, step size, and lock coverage.

## 3. Clean up

- **Structural (in-footprint):** user's lock authorizes cleanup in behavior-preserving budgeted steps with gates + lock checks green after each. No lock evidence → do not restructure; report.
- **Optional:** explicit user approval required.
- **Out-of-footprint:** user-approved remediation batches with baseline and ratchet.

Before any write, require current human stack/custom-exception receipt and revalidate current source against the assessed revision.

## Stops and deliverable

- Missing source/evidence → report limitation; do not invent findings.
- No separate assessor → primary reports pending, never self-certifies.
- Missing record destination/write permission → return report, mark recording pending.
- Missing lock evidence or stack receipt → no cleanup writes.
- Safety/contract defect → escalate affected work.
- Complete failure → hand back to primary, who runs the [revert interview](loop-and-revert.md#revert-interview) and owns any design revisit.

**Avoid:** downgrading standard violations to optional · checking only the diff for duplication · accepting "gates pass" without output · restructuring unlocked behavior · expanding into adjacent legacy code · burying defects as debt · applying stale reports.
