---
name: working-principles
description: "Select working principles for substantive assignments and delegated roles. Mechanical tasks can use the baseline."
metadata:
  lifecycle: "Prototype"
  created: "2026-10-08"
  review-after: "1–2 real uses or next quarterly skill audit"
  maintenance-review: |-
    Lifecycle: Prototype. Review selection and source access after the first 1–2 real uses, or at the next quarterly skill audit. Mechanical catalog checks do not demonstrate Antigravity or any other harness's loading/compliance.
    ACI Pass:
    - Result: PASS for the source interface; runtime discovery remains unverified.
    - Main risks: undiscoverable guidance, hint-as-authority, duplicated principles, unnecessary persona selection, and invented expertise.
    - Interface upgrades: optional hints/references, no-hint inference, readable catalog with exclusions, rooted references, baseline fallback, explicit stop conditions, and bounded examples.
---

# Working Principles

Read [baseline](references/baseline.md) once per context. Infer needed judgment from the outcome, open questions, and action limits; hints/explicit refs are optional. Mechanical tasks can use the baseline alone.

## Select guidance

For substantive judgment, search [catalog](assets/catalog.csv) with an authorized BM25/CSV query (inspect header first). Rank at most 3 candidates on `id`, `use_when`, `perspective`; screen by `avoid_when` and `reference`. Open only selected sections. Known IDs allow exact lookup; explicit refs load directly. Resolve paths from the loaded skill dir (shared guidance from its actual root; project overlay only if explicitly identified). If search is unavailable, do targeted lookup or fall back to baseline + domain guidance. No full catalog dumps, installs, uploads, or persistent indexes; keep temp query artifacts in temporary storage.

## Apply & extend

Workers establish their own access; otherwise supply a short accessible pointer plus authority/evidence boundaries. Style selection grants no permission or expertise; domain workflows still govern on trigger. When coordinating, inspect disputed contracts or missed acceptance criteria; rely on sufficient worker evidence for settled points. Apply [source-integrity](references/source-integrity.md) when interpreting intent from repo guidance/code.

Disclose material access gaps. Missing optional style guidance falls back to baseline; missing mandatory safety instructions, required evidence, settled authority, or an implementable contract blocks affected work.

To extend `assets/catalog.csv`: add a unique lowercase kebab-case `id` row with `id,use_when,avoid_when,perspective,reference` (portable paths + optional anchors) only when no existing source covers a recurring need. Prefer linking authoritative sections; use CSV-aware tooling for quoted commas.

## References

- [Catalog](assets/catalog.csv) · [Baseline](references/baseline.md) · [Research](references/research.md)
- [Reality-grounded thinking](references/reality-grounded-thinking.md) — 4-level toolkit & reflexes
- [Planning](references/planning.md) — discovery, bounded plans, transitions
- [Multi-level planning](references/multi-level-planning.md) — author/reviewer per level
- [Delegation setup](references/domain-principles.md#primary-collaboration) · [Artifact context](references/artifact-context.md)
