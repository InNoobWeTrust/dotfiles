---
metadata:
  prototype-added: "2026-12-17"
  origin: "Adversarial simplifier with independent judge stopping at an acceptable local minimum."
  evaluation: "Walkthrough only; paired evaluation deferred to first 1–2 real uses."
---

# Simplification pass

Adversarial review removing complexity that does not earn its keep. It is a **review role**, not self-editing: **author, simplifier, and judge are separate agents**. Target is an acceptable **local** minimum for the current delivery phase—not a global optimum or minimum code size.

## Roles and independence

| Role | Owns | Must not |
|---|---|---|
| Author / implementer | Design or change; per-finding responses with evidence | Simplify own work, judge result, move rubric |
| Simplifier (reviewer) | Concrete cuts, requirement/behavior impact, evidence | Implement fix, accept own finding, judge outcome |
| Judge | Local-minimum decision; independently verifies rubric item 1 against original requirement + cumulative constraints | Be author or simplifier; invent requirements or widen scope |

Missing independence or declared checks blocks the pass (`UNVERIFIED` / pending).

## When to run

- **Design:** Material abstraction, layer, service, queue, config surface, generalized framework, or file/edit surface. Before first dependent write; receipt is design evidence, not implementation authority.
- **Implementation:** Bounded slice adds material complexity. Keep tests/gates intact.
- **Post-lock:** Inside verified footprint; behavior-preserving cuts only, protected by E2E/characterization checks. The existing independent maintainability assessor may serve as simplifier (reusing its findings); a separate judge remains mandatory.

Skip for mechanical/formatting-only edits or trivial slices. Never relitigate settled requirements.

## Procedure

1. **Establish baseline.** Read original requirement, cumulative constraints, phase/exposure, declared checks/results, and revision. Predeclare checks before reviewing findings (if absent, pass is pending/`UNVERIFIED`). Design-phase passes with predeclared, not-yet-runnable checks are marked `PREDECLARED_DESIGN` (closes only the design outcome).
2. **Extract complexity.** Design: abstractions, layers, patterns, services, config, migration/compat machinery, speculative generality, extra files. Code: dead/speculative abstraction, duplicate paths, pass-through layers, unnecessary config, defensive machinery, ceremony, avoidable diff surface.
3. **Triage** via [pragmatic triage](sub-reviewers/pragmatic-triage.md) (Ostrich, probability × impact). Keep only material findings with real current cost and a concrete simpler alternative.
4. **Challenge** using the record below. Findings missing concrete alternative, current evidence, or requirement-preservation statement are evidence gaps (not counted as cuts).
5. **Recommend one correction** (ranked by reduction vs risk).
6. **Hand off compact packet** (original requirement, revision, checks, findings, per-finding author responses) to the judge.
7. **Judge** applies rubric in order and returns one decision. On `REQUEST_ONE_CORRECTION`: author applies exactly one correction; judge reruns all declared checks covering preserved behavior plus affected gates. Each correction-and-reevaluation counts as one round under the [loop breaker](loop-and-revert.md#progress-based-loop-breaker).

## Challenge record

```markdown
## Simplification finding: <item>
**Complexity**: <what exists or is proposed>
**Current evidence**: <who reaches it today, real cost, or why speculative>
**Concrete alternative**: <delete, inline, flatten, hard-code, defer, or replace with X>
**Requirement preserved**: <original requirement/constraint and how alternative satisfies it>
**Behavior impact**: <declared checks affected; expected PASS/FAIL/UNVERIFIED>
**Evidence**: <source, caller, measurement, or disconfirming check>
**Recommendation**: REMOVE | SIMPLIFY | DEFER | KEEP
```

## Judge rubric (in order; any failure blocks acceptance)

1. **Requirement conformance** — original wording and cumulative constraints hold; no silent scope/acceptance change.
2. **Behavior and checks** — `PREDECLARED_DESIGN` accepted only for design outcome; implementation/post-lock require all declared tests/gates passing on current revision (`UNVERIFIED` blocks closure). Never weaken tests or gates to fit a cut.
3. **Concrete reduction** — no unresolved material complexity with a credible cut path, or at least one item removed/justified with evidence.
4. **Obligations and proportionality** — safety, security, data integrity, a11y, deliverables, and root-enabled compatibility survive; reduction worth risk/effort for current phase.
5. **Independence and local minimum** — judge is separate from author and simplifier; remaining ideas are speculative or disproportionate.

## Judge decisions

| Decision | Use when | Effect |
|---|---|---|
| `ACCEPT_LOCAL_MINIMUM` | Requirements/checks pass; no material unresolved cut with credible path (zero-finding pass with KEEP evidence is valid) | Close simplification outcome; not user acceptance |
| `REQUEST_ONE_CORRECTION` | One specific, in-scope, testable reduction beats risk/effort | Author applies one correction; judge reruns checks; counts as one round |
| `ESCALATE_AMBIGUITY` | Cut requires changing requirement, behavior, explicit obligation, trust boundary, check/gate strength, or authority | Stop affected outcome; return decision to owner |
| `STOP_BLOCKED` | Missing independence/evidence/checks (`STOP_NOT_VERIFIABLE`) or loop-breaker exhaustion (`STOP_OSCILLATION`) | Record blocker and resumption state; never simulate pass |

## Stop criteria & bias controls

- Stop on `ACCEPT_LOCAL_MINIMUM`, no-progress correction, loop-breaker trip (3 consecutive no-progress / 5 total rounds / reopened blocker), or boundary change (`ESCALATE_AMBIGUITY`).
- Source-first (judge reads requirement/artifact/checks before narrative); disconfirmer ("what required behavior or real failure would this cut break?"); separate model family when practical; compact packet only.

## Evidence packet

```yaml
phase: design | implementation | post-lock
state: PREDECLARED_DESIGN | CURRENT
requirement: <original wording + cumulative constraints>
artifact: <design/change revision and footprint>
checks:
  declared: <tests/gates>
  result: PASS | FAIL | UNVERIFIED | PREDECLARED_DESIGN
simplifier_findings:
  - complexity: ...
    current_evidence: ...
    concrete_alternative: ...
    requirement_preserved: ...
    behavior_impact: ...
    author_response: ...
judge_decision: ACCEPT_LOCAL_MINIMUM | REQUEST_ONE_CORRECTION | ESCALATE_AMBIGUITY | STOP_BLOCKED
judge_rationale: ...
remaining_risks: ...
```
