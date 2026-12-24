---
name: model-benchmarking
description: "Select LLMs for agent roles and compare model portfolios using benchmarks, task outcomes, price, and access. For routing descriptions and fleet reviews."
metadata:
  aci-review: |-
    Source interface: scoped inputs/outputs, task-fit example and stop boundaries are explicit; runtime routing improvement is unverified.
    Risks addressed: benchmark overreach, research leakage and alias-score confusion; retain actionable descriptions with separate evidence.
    First use: check the next 1–2 routing/description updates against actual outcomes before treating this guidance as validated.
---

# Model Benchmarking

Compare model routes across quality, speed, context, cost, and access evidence within permitted scope. Separate execution capability from working-principle identity; a model is not a fixed specialist persona.

**Inputs:** requested tasks, permitted changes, available routes, accessible evidence. Use native tools or authorized integrations; if evidence/access is unavailable, report the gap without installing, probing, or reconfiguring a replacement. Output only the requested comparison, recommendation, or description edit; selection guidance never grants execution or final-approval authority.

## Workflow

Read [benchmarking-procedure.md](references/benchmarking-procedure.md) for full phase criteria, benchmark tables, and description rules.

1. **Constraints & classes:** Record primary agent focus, quality floors, accessible plans (bundles, subscriptions, pay-as-you-go, local), and target mode (quality-first / balanced / cost-first). Map Orchestrator, Execution/Code Maker, and Support/Utility classes. Do not alter built-in modes or primary model selection when excluded.
2. **Catalog & ID vetting:** Gather reasoning, coding, pricing, and post-launch drift signals (Nerf Bench, Marginlab, AI Stupid Level, Usage Bench). Vet free-tier limits/privacy/uptime (report unmeasured reliability as unknown). Verify exact provider/model IDs against the configured registry; JSON schema validation checks metadata shape, not account availability. Never silently substitute a newer model.
3. **Per-model research:** Record exact checkpoint, benchmark version, effort, harness, source date, and provenance (vendor / independent / family-level / local). Do not rank unlike benchmark versions or invent scores, uptime, or zero cost. Supplement with checked local outcomes; retain contradictions; store raw evidence records outside this skill so it stays portable.
4. **Task-fit & scenarios:** Match evidence to the actual assignment (architecture, skeptical review, consequential implementation, documentation, extraction) rather than generic "coding." Compare complete portfolios (bundle-only, hybrid, free-tier delegated within authorized limits) rather than isolated swaps.
5. **Report or edit descriptions:** For portfolio/migration work, use [portfolio-report.md](assets/templates/portfolio-report.md). For caller-facing descriptions, state role boundary, scope, and when to switch routes—no score dumps, provenance residue, or plan commentary.

## Stop & handoff gates

- Stop before out-of-scope edits, paid probes, stress tests, restarts, or model/permission changes without explicit authorization.
- Check task fit, description brevity, score traceability, and preserved permission/read-only boundaries before handoff. Source inspection is not proof of better routing or runtime compliance.
