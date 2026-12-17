---
metadata:
  prototype-added: "2026-12-17"
  origin: "User intent: an adversarial simplifier must challenge overengineering before and after implementation, with an independent judge stopping at an acceptable local minimum while preserving requirements and behavior."
  evaluation: "Walkthrough only before addition; paired evaluation deferred to the first 1–2 real uses."
  maintenance-review: "Prototype. Reassess after 1–2 real uses; check whether the judge stops at a credible local minimum, whether false cuts are caught, and whether the loop stays bounded."
---

# Simplification pass

Adversarial review that removes complexity which does not earn its keep. The pass is a **review role**, not self-editing: the author, the simplifier and the judge are separate agents. The target is an acceptable **local** minimum for the current delivery phase, not a global optimum or minimum code size.

**Reader:** a separately dispatched simplifier, and a separate judge receiving the packet. **Inputs:** the original requirement and constraints, the design/change revision and footprint, declared acceptance checks and current results, phase/exposure, and per-finding author responses. **Output:** a compact simplification report, a judge decision and the evidence packet; or an explicit stop.

## Roles and independence

| Role | Owns | Must not |
|---|---|---|
| Author / implementer | The design or change; responds per-finding to each challenge with evidence | Simplify its own work, judge the result, or move the rubric |
| Simplifier (this reviewer) | Concrete cuts, requirement/behavior impact, evidence | Implement the fix, accept its own finding, or judge the outcome |
| Judge | The local-minimum decision against the packet; independently verifies requirement conformance (rubric item 1) against the original requirement and cumulative constraints | Be the author or simplifier; invent requirements or widen scope |

A separate supplied conformance receipt may provide evidence for rubric item 1 but does not replace the judge's ownership. A design-acceptance reviewer that did not author the design or the simplification findings may judge when the packet is current; otherwise dispatch a separate judge. Missing independence or missing declared checks blocks the pass; do not self-certify.

## When to run

| Phase | Trigger | Boundary |
|---|---|---|
| Design | A material design choice adds an abstraction, layer, service, queue, config surface, generalized framework, or material file/edit surface | Before the first dependent source write; the receipt is design evidence, not implementation authority |
| Implementation | A bounded slice adds material complexity, or the author claims a simplification is needed | One reviewable slice; not every trivial edit; tests and gates stay intact |
| Post-lock | Behavior is locked and the change is inside the footprint | Behavior-preserving cuts only; protect locked behavior with end-to-end or characterization checks before cutting; keep existing checks intact; stay inside the declared footprint |

Skip the pass when there is no material complexity to challenge, or when the change is mechanical or formatting-only. Do not use it to relitigate settled requirements or to demand a global optimum.

**Post-lock overlap:** The existing maintainability assessor for the same footprint may serve as the simplifier when independent of the author/implementer; the assessor may reuse findings it authored from that assessment but cannot accept or judge them; a separate judge remains mandatory. Reuse the same assessment rather than running two redundant reviews; only material, concrete simplify/remove findings from that assessment become simplification findings. Missing independence or declared checks makes the simplification outcome pending; mandatory assessment and cleanup proceed independently.

## Procedure

1. **Establish the baseline.** Read the original requirement, cumulative constraints, phase/exposure, declared checks and current results, and the artifact revision. Predeclare checks before reviewing findings; if checks are absent and cannot be established before the findings review, the pass is pending (`UNVERIFIED`). The author does not author the acceptance rubric after seeing the findings. For a design-phase pass where checks are declared but not yet runnable, mark the packet state `PREDECLARED_DESIGN`; this closes only the design simplification outcome.
2. **Extract complexity.** For a design: proposed abstractions, layers, patterns, services, config, migration or compatibility machinery, speculative generality, and extra files/edit surface. For code: dead or speculative abstraction, duplicate paths, pass-through layers, unnecessary configuration, defensive machinery, ceremony, and avoidable diff surface.
3. **Triage.** Apply [pragmatic triage](sub-reviewers/pragmatic-triage.md) (Ostrich, probability × impact) to each item. Keep only material findings: the complexity has a real current cost and a concrete simpler alternative. Style preferences and optional polish are not findings.
4. **Challenge with a concrete alternative.** For each material finding, fill the challenge record below. The alternative must be specific enough to implement or delete, and must state what required behavior or obligation survives.
5. **Recommend one correction.** Rank by reduction versus risk. The simplifier recommends at most one correction cycle, not a laundry list; the judge decides whether to request it.
6. **Hand off the packet.** Send the judge the original requirement, artifact revision, checks, findings and per-finding author responses. Do not forward raw prose or the author's narrative alone.
7. **Judge.** The judge applies the rubric and returns exactly one decision. When `REQUEST_ONE_CORRECTION`: the author applies exactly one correction; the judge then reruns all declared checks in the packet covering preserved behavior, plus affected gates, before deciding again. Each correction-and-reevaluation counts as one round under the loop breaker.

## Challenge record

```markdown
## Simplification finding: <item>

**Complexity**: <what exists or is proposed>
**Current evidence**: <who reaches it today, what it costs, or why it is speculative>
**Concrete alternative**: <delete, inline, flatten, hard-code, defer, or replace with X>
**Requirement preserved**: <the original requirement/constraint and how the alternative still satisfies it>
**Behavior impact**: <declared checks affected; expected PASS/FAIL/UNVERIFIED>
**Evidence**: <source, caller, measurement, or disconfirming check>
**Recommendation**: REMOVE | SIMPLIFY | DEFER | KEEP
```

A finding without a concrete alternative, current evidence, or requirement-preservation statement is not actionable; record it as an evidence gap and do not count it as a cut or toward the correction cycle. (`UNVERIFIED` is a check and closure evidence result, not a finding quality label.)

## Judge rubric

Apply in order; a failure at any step blocks acceptance.

1. **Requirement conformance** — the original wording and cumulative constraints still hold; no silent scope or acceptance change.
2. **Behavior and checks** — At `PREDECLARED_DESIGN`: declared checks are predeclared but not yet runnable; acceptable only for the design outcome. At implementation or post-lock: all declared tests and gates must actually pass on the current revision; `UNVERIFIED` blocks closure. No existing test or gate is weakened to make the cut fit; removing a test requires a separate authority decision removing the corresponding behavior.
3. **Concrete reduction** — no material complexity with a concrete current-evidence cut path remains unresolved, or at least one material item is removed or justified with evidence; rhetorical claims and optional polish do not count.
4. **Obligations and proportionality** — safety, security, data integrity, accessibility, explicit deliverables and root-enabled compatibility survive; the reduction is worth the risk and effort for the current phase.
5. **Independence and local minimum** — the judge is separate from author and simplifier; no material unresolved cut has a credible path, or the remaining ideas are speculative or disproportionate.

## Judge decisions

| Decision | Use when | Effect |
|---|---|---|
| `ACCEPT_LOCAL_MINIMUM` | Requirements and checks pass; no material unresolved simplification with a credible path; remaining ideas are speculative, disproportionate, or supported by KEEP evidence. A zero-finding pass with all items KEEP and evidence is a valid local minimum; a manufactured cut is not required. | Close the simplification outcome; continue normal delivery. Not user acceptance. |
| `REQUEST_ONE_CORRECTION` | One specific, in-scope, testable reduction is credible and its benefit exceeds risk and effort | Author applies exactly one correction; judge reruns declared checks for preserved behavior plus affected gates; each correction-and-reevaluation is one round. Repeated decisions are permitted within the bounded counter. |
| `ESCALATE_AMBIGUITY` | The proposed cut requires changing an original/cumulative requirement, required behavior, explicit obligation, trust boundary, acceptance check, test/gate strength, or authority boundary | Stop the affected outcome; return the exact decision to its owner. A cut that is simply unproven or invalid without requesting a boundary change retains the unchanged artifact and may still yield `ACCEPT_LOCAL_MINIMUM`. |
| `STOP_BLOCKED` | Required independence, evidence, or declared checks are unavailable, or the loop breaker triggers with no supported recovery | This is a judge decision label (not a delivery controller code). Maps to `STOP_NOT_VERIFIABLE` for missing independence/evidence/checks, or `STOP_OSCILLATION` for loop-breaker exhaustion with no recovery. Record the blocker and resumption state; do not simulate a pass. |

## Stop criteria

Stop the simplification outcome when any is true:

- The judge accepts an acceptable local minimum.
- After `REQUEST_ONE_CORRECTION`, the correction removes no material complexity and does not improve evidence for that outcome.
- The bounded loop breaker triggers: three consecutive no-progress attempts, five correction rounds on the same unresolved outcome, or a reopened blocker.
- A cut would change a requirement, weaken a test or gate, or cross an authority boundary → `ESCALATE_AMBIGUITY`.

Do not stop merely because the code is smaller or the design is prettier; stop when the next reduction would cost more risk or effort than it saves for the current phase.

## Bias controls

- Source-first: the judge reads the requirement, artifact and checks before the author's or simplifier's narrative.
- Disconfirmer: ask "what required behavior or real failure mode would this cut break?" and record the answer.
- Require a concrete alternative and current evidence; reject vague "simplify this" findings.
- Predeclare checks and do not move the rubric after seeing the artifact.
- Use a separate agent per role; prefer a different model family when practical.
- Keep the packet compact; do not forward raw transcripts or let verbosity or confidence substitute for evidence.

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

## Stops

- No separate simplifier or judge available → report the pass pending; do not self-review or self-approve.
- No declared checks for a behavior the cut touches → `UNVERIFIED`; add the check or leave the path untouched.
- The cut changes required behavior, a test or gate, a trust boundary, or an explicit obligation → `ESCALATE_AMBIGUITY`; the owner decides.
- The loop breaker triggers → diagnose and record a bounded recovery before another pass.
- The artifact revision changes materially → invalidate the packet and re-run the affected review.
