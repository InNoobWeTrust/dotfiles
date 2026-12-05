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

Read the [baseline](references/baseline.md) once per context. Infer the judgment the assignment needs from the outcome, open questions and action limits. A short hint or explicit reference is optional. A mechanical task can use the baseline alone.

## Select guidance

For substantive specialist judgment, search the [catalog](assets/catalog.csv) using an authorized BM25 or CSV query. Inspect the header. Rank at most three candidates on `id`, `use_when` and `perspective`, then screen those rows using `avoid_when` and the `reference` path. Open only the sections you select. A known ID allows an exact lookup, and an explicit reference can be loaded directly. Resolve paths from the loaded skill directory. Resolve shared guidance from its actual root and use a project overlay only when explicitly identified.

Read the smallest set of applicable reference sections. If search is unavailable, use a targeted lookup or accessible reference. If nothing fits, use the baseline and applicable domain guidance. Avoid full catalog dumps, installations, uploads and persistent indexes. Use temporary storage for local query artifacts.

## Apply the guidance

Workers establish their own access. Where discovery is unavailable, supply a short accessible pointer and the assignment's authority and evidence boundaries. Style selection confers no additional permission or expertise. Apply a domain workflow when its own trigger fires.

When coordinating work, inspect disputed contracts or evidence that misses an acceptance criterion. Rely on sufficient worker evidence for settled points. Apply the [source-integrity check](references/source-integrity.md) when using repository guidance or code to interpret intent.

Use the selected principles in the requested result. Disclose material access gaps. Missing optional style guidance permits the known baseline; missing mandatory safety instructions, required evidence, settled authority or an implementable contract blocks the affected work.

## Extending the catalog

Add a descriptive row to `assets/catalog.csv` and a reference only when an existing source cannot cover a recurring need. Columns are `id,use_when,avoid_when,perspective,reference`; IDs are unique lowercase kebab-case, references are portable file paths with optional heading anchors. Prefer linking an existing authoritative section over copying its text. Quoted CSV fields may contain commas; use CSV-aware tooling when parsing rather than splitting on commas.


## References

- [Catalog](assets/catalog.csv)
- [Baseline](references/baseline.md)
- [Reality-grounded thinking](references/reality-grounded-thinking.md) — 4-level reasoning toolkit and `When -> Do` reflexes for problem framing, hidden assumptions, sunk-cost checks, second-order effects, base rates, and scenario robustness
- [Planning and shared understanding](references/planning.md) — lightweight discovery, bounded plans and consumer transitions; usable without formal specifications
- [Multi-level planning orchestration](references/multi-level-planning.md) — for design before non-trivial implementation: the primary dispatches a separate author and a separate independent reviewer per level (outcome/stack → architecture → structure → slices), records approval, and descends only after each level passes
- [Research](references/research.md)
- [Delegation setup](references/domain-principles.md#primary-collaboration) — keep outcome ownership and synthesis with the primary; a worker receives a short accessible guidance pointer and the assignment's authority/evidence boundaries
- [Artifact context](references/artifact-context.md) — settle audience, purpose and constraints before authoring or updating any artifact
