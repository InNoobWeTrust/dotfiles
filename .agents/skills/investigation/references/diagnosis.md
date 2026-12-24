---
metadata:
  cynefin-review: "Prototype lens, 2026-10-31; source-level checks only."
  existing-knowledge-review: "Prototype; review early-search timing, stall recovery, and overhead after 1–2 real uses."
---

# Diagnose an Observed Problem

Apply [diagnostic principles](diagnosis-principles.md#diagnosis) before analyzing symptoms. Confirm a causal explanation before proposing durable remediation; use observed vs. expected output to choose discriminating evidence.

When context is uncertain/mixed, optionally load [Cynefin](cynefin.md) and search [domain cues](../assets/cynefin-domains.csv) (unknown ≠ complex; urgent ≠ chaotic). Routine deterministic defects go straight to diagnosis.

## Framework Selection

| Situation | Use | Phase | Deep ref |
|---|---|---|---|
| Vague symptom | 5W → 5 Whys | Define → Analyze | [define and debug](define-and-debug.md), [root cause frameworks](root-cause-frameworks.md) |
| Multiple causes | Ishikawa | Analyze | [root cause frameworks](root-cause-frameworks.md) |
| Multi-factor drop / broad search | MECE Issue Tree | Analyze | [root cause frameworks](root-cause-frameworks.md) |
| Recurring / systemic | Iceberg + loops/delays | Analyze | [root cause frameworks](root-cause-frameworks.md) |
| Stuck on assumptions | First Principles | Analyze | [root cause frameworks](root-cause-frameworks.md) |
| Live incident / iterative / report | OODA / PDCA / A3 | Solve | [solve and challenge](solve-and-challenge.md) |
| Multi-concern mess | Kepner-Tregoe SA | Define | [define and debug](define-and-debug.md) |
| Technical bug / test fail | Debug protocol (4 phases) | All | [define and debug](define-and-debug.md) |
| Slowness / stalled workers | Completed work; shared-pool wait vs. hold time | Define → Analyze | [Performance diagnosis](performance-diagnosis.md#1-locate-time-and-waiting-not-just-busy-resources) |

Load **one** deep ref at a time. Elicitation second pass: [elicitation methods](elicitation-methods.md). Origins: [origins](origins.md).

## Mandatory Flow

1. **Define** — 5W: *"[Who] experiences [What] in [Where] since [When], causing [impact]."* Load [define and debug](define-and-debug.md) if tangled or technical.
2. **Check existing knowledge** — Ask *"Who else has hit this, and what known explanation/fix applies?"* Run bounded [existing-knowledge check](existing-knowledge.md) **before** deep local diagnosis (record applicability + distinguishing check, or exception/access gap). Refine as evidence changes; don't delay authorized emergency containment.
3. **Analyze** — Pick method from [root cause frameworks](root-cause-frameworks.md). Confirm causal claims with **evidence** before durable fixes; keep multiple causes or unresolved hypotheses where warranted. Before promoting consequential conclusions or recovering failed work, read [Scope-bounded evidence and recovery](evidence-and-recovery.md).
4. **Governance capture** (if AI/process gap) — advisory note for guidance-maintenance audit.
5. **Solve** — 5 Hows or OODA/PDCA ([solve and challenge](solve-and-challenge.md)). One change at a time targeting evidenced causes. For emergency containment before diagnosis, require specific human authorization per [define and debug](define-and-debug.md); else escalate.
6. **Challenge** — Pre-mortem / adversarial vectors (`PROCEED | REVISE | RETHINK`).
7. **Report** — Use [report template](report-template.md) for handoffs/docs.

## Debug Red Flags (STOP)

- "Quick fix now, investigate later" as resolution; unauthorized containment.
- Multiple fixes at once; 3+ failed fixes without re-analysis.
- Deep local diagnosis without checking known solutions or recording an exception.
- Repeated checks without new evidence or exhausted budget → pause, reframe, refresh search / ask outside perspective.
- Durable fixes proposed before tracing data flow; "just try X and see."

## Done Checklist

Apply [completion checks for current status](report-template.md#done-checklist). For unresolved work, report bounded findings and the next permitted check.
