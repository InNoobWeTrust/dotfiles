---
metadata:
  cynefin-review: "Prototype lens, 2026-10-31; official-source and source-level checks only, live efficacy unverified. Review after 1–2 real uses."
  existing-knowledge-review: "Source-backed methodology prototype; practitioner guidance and two same-author incident accounts, not a field efficacy trial. Review early-search timing, stall recovery and overhead after 1–2 real uses."
  existing-knowledge-aci: "Source-interface check: explicit inputs/output, early/refined search timing, budget/stop and unavailable-access contracts, worked incident, bundled resources and no sibling prerequisites. Standalone-copy scan performed; real agent compliance and efficacy unverified."
---

# Diagnose an observed problem

Before analyzing the symptom, apply the [diagnostic principles](diagnosis-principles.md#diagnosis). Confirm a causal explanation before proposing durable remediation. Use the observed failure and expected result to decide which evidence could distinguish the competing explanations.

## Optional context triage

When context is uncertain or mixed, load [Cynefin](cynefin.md) to choose an appropriate investigative posture, not to classify every bug. Search [domain cues](../assets/cynefin-domains.csv) by the observed conditions; inspect disconfirmers before choosing. Unknown does not mean complex; urgent does not mean chaotic. Routine deterministic defects can go straight to diagnosis.

---

## Framework selection

| Situation | Use | Phase | Deep ref |
|---|---|---|---|
| Vague symptom | 5W → 5 Whys | Define → Analyze | [define and debug](define-and-debug.md), [root cause frameworks](root-cause-frameworks.md) |
| Multiple causes | Ishikawa | Analyze | [root cause frameworks](root-cause-frameworks.md) |
| Multi-factor drop / broad search space | MECE Issue Tree (hypothesis pruning) | Analyze | [root cause frameworks](root-cause-frameworks.md) |
| Recurring / systemic | Iceberg + feedback loops/delays | Analyze | [root cause frameworks](root-cause-frameworks.md) |
| Stuck on assumptions | First Principles | Analyze | [root cause frameworks](root-cause-frameworks.md) |
| Live incident | OODA | Solve | [solve and challenge](solve-and-challenge.md) |
| Iterative improvement | PDCA | Solve | [solve and challenge](solve-and-challenge.md) |
| Stakeholder report | A3 | Solve | [solve and challenge](solve-and-challenge.md) |
| Multi-concern mess | Kepner-Tregoe SA | Define | [define and debug](define-and-debug.md) |
| Technical bug / test fail | Debug protocol (4 sub-phases) | All | [define and debug](define-and-debug.md) |
| Slowness / poor scaling / stalled workers | Trace completed work; at a shared pool, separate wait from time held by each caller | Define → Analyze | [Performance diagnosis](performance-diagnosis.md#1-locate-time-and-waiting-not-just-busy-resources) |

Load **one** deep ref at a time. Elicitation second pass: [elicitation methods](elicitation-methods.md). Origins: [origins](origins.md).

---

## Mandatory flow

1. **Define** — 5W statement: *"[Who] experiences [What] in [Where] since [When], causing [impact]."* Load [define and debug](define-and-debug.md) if tangled or technical.
2. **Check existing knowledge** — once the symptom is clear enough to search meaningfully, ask **“Who else has encountered this, and what existing explanation or solution could apply?”** Before deep local diagnosis, read and perform the bounded [existing-knowledge check](existing-knowledge.md). Search authorized internet sources for prior reports, known issues and solutions; do not wait for a fully localized cause. Verify candidate applicability and causal predictions locally. Record unavailable/unauthorized retrieval or an evidenced immediate-cause bypass; do not delay authorized emergency containment. Refine searches as evidence changes.
3. **Analyze** — pick an applicable method; load [root cause frameworks](root-cause-frameworks.md) for causal analysis. Confirm causal claims with **evidence** before durable remediation; retain multiple causes or unresolved hypotheses where warranted. A complex context may need a bounded probe rather than a forced linear root cause.
   Before promoting a consequential conclusion or recovering failed work, read [Scope-bounded evidence and recovery](evidence-and-recovery.md).
4. **Governance capture** (if AI/process gap) — note the rule/skill gap for an authorized guidance-maintenance audit (advisory).
5. **Solve** — 5 Hows or OODA/PDCA; load [solve and challenge](solve-and-challenge.md). Durable fixes address evidenced causes, not symptoms. One change at a time. For emergency containment before diagnosis, follow the human-authorized scope and unresolved-status path in [define and debug](define-and-debug.md); otherwise escalate without acting.
6. **Challenge** — pre-mortem / adversarial vectors; PROCEED | REVISE | RETHINK. Optional: elicitation methods.
7. **Report** — use [report template](report-template.md) when handing off or documenting.

---

## Debug red flags (STOP)

- "Quick fix now, investigate later" presented as resolution; containment without specific human authorization
- Multiple fixes at once; 3+ failed fixes without re-analysis
- Deep local diagnosis without checking known solutions or recording a justified exception
- Diagnosis repeats checks without new evidence or exhausts its declared budget: pause, reframe and refresh external knowledge or seek an authorized outside perspective before another equivalent attempt; do not wait for failed fixes
- Proposing durable fixes before tracing data flow
- "Just try X and see"

---

## Done checklist

Before handoff, apply the [completion checks for the current status](report-template.md#done-checklist). For unresolved work, report bounded findings and the next permitted check. A stakeholder handoff can use the report template on the same page.
