---
metadata:
  prototype: "2026-10-23"
  review-task: "Prototype; assess after 1–2 real deliveries."
---

# Intent assurance without exhaustive owner review

Part of the delivery loop for substantial work (does not activate a team on its own or add an approval layer).

## Before substantial generation

Keep original requests/clarifications and cumulative constraints separate from mutable plans. In the task record, state outcome, must-not-change boundaries, governing source versions, material assumptions, in/out scope, one desired example, and the nearest plausible wrong example. Resolve consequential ambiguity before dependent work.

Distinguish normative requirements from current code, descriptive docs, drafts, and superseded guidance. On material conflict, return locations, status, impact/options, and recommendation immediately; stop only affected work.

## Route decisions before work

| Decision | Who acts |
|---|---|
| **Settled and bounded** (governing source settles goal, target, behavior, acceptance; authorized bounded effects) | One work owner makes local choices, checks result, fixes in-scope defects without asking. Record governing source. |
| **Material but in scope** (live trade-off changes outcome, obligations, or risk) | Eligible specialist proposes + names disconfirming evidence; separate checker validates against original sources; applicable authority settles. Primary records/executes—never self-ratifies. |
| **Reserved or blocked** (missing approval, eligible authority, or critical proof) | Stop only affected work. Use permitted internal recovery first. Owner ask = one brief: exact ask, recommendation, alternative, consequences, missing proof. |

Before labeling a change routine, check for changes to requirements/acceptance, public contracts (incl. opted-in compat), architecture boundaries, persistent data, privacy/security/permissions, cost, or shared/external/hard-to-reverse effects.

## Allocate assurance, not more ceremony

- **Delivery:** build and run genuine checks within settled bounds; report deviations and missing proof.
- **Independent intent conformance:** dedicated checker reconciles every cumulative original requirement (incl. audience/style/format/constraints) against the plan/result and checks actual changes/effects (including unreported ones) against prompt limits and pre-work state. Report findings—never edit them. Preserve unresolved dissent even after green reports.
- **Behavior verification:** separate verifier for critical positive, failure, and distinguishing-case proof where required; builder's claim is not independent proof.

For web research, tie material factual claims to retrieved and inspected passages—bare links are not evidence.

## Return one exception-first card

```text
Intent → observed result: governing request/decision + exact artifact revision.
Exceptions: changed assumptions; removed/substituted/deferred behavior and authority;
            unresolved conflicts, disagreement, failures, missing evidence.
Critical proof: 1–2 distinguishing probes, expected vs actual + raw evidence links.
               For each critical claim: executed/failed/skipped/unavailable; scope.
Decision: exact unresolved choice + consequences/options/recommendation, or none.
```

Component checks ≠ end-to-end proof. Missing proof = `UNVERIFIED`; technical success cannot hide a failed intent requirement.

## Correct, recover, and learn

Tie approvals and proof to exact source/artifact/config versions; never reuse stale green evidence. For authorized releases, name detection signals, rollback/disable path, and recovery owner.

Step back by the **3rd** review/repair round at latest (earlier on repeated fingerprint or broken verifier); never reset budgets or impose a total task cap when a safe authorized revised approach exists.

Automated reviewers require calibration (known-defective + known-clean inputs, independent judgments, false-accept/false-positive checks, measured effort); disclose gaps rather than relaxing scrutiny.

Tag owner interruptions in the work record (required approval, missing eligible route, unresolved material evidence/risk, avoidable routing error). Spot-check a small sample of "routine" choices against originals as a learning check (never substitutes for full conformance).
