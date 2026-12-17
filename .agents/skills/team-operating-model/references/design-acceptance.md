# Design Acceptance

## Trigger and inputs

Use before implementing a material cross-component design: creating or changing responsibilities or dependency direction, adapter/core boundaries, shared contracts, orchestration, or state ownership. Applies to primary-authored and delegated designs alike. Mechanical edits and implementation under a still-current reviewed design need no new design review. Use the design section in the existing plan or change record. For an atomic patch, link its scoped entry and revision.

Give a separate capable reviewer the original outcome/constraints, proposed dependency and call flow, affected consumer/manifest sources, contract revision and realistic simpler alternative. For material complexity, run an adversarial simplification pass (inputs: original requirement/constraints, proposed design and footprint, declared acceptance checks; output: judge decision receipt): a separate simplifier names a concrete cut; a separate judge accepts the local minimum, requests one correction, escalates an ambiguity, or stops blocked. The designer cannot be the simplifier or judge; missing independence or declared checks makes the pass pending. Use an independent design-rigor/pragmatic-triage review lens: verify contract boundaries and invariants, and separate evidenced blockers from optional refinements. Prefer a reviewer from another model family when practical. The designer cannot supply their own independent receipt. Missing required review blocks affected implementation, not unrelated safe work.

## Questions and receipt

The primary owns architecture coherence across assignments, or names a steward while retaining accountability. Before decomposition, establish a bounded source-backed map of existing responsibilities, flows and allowed dependencies using the structural-integrity method: record current placement, public boundaries, dependency direction, state/lifetime and consumer/normal-error flows with source revisions and coverage. Keep it in existing task context; pass the relevant slice to workers and update it as integrated changes invalidate evidence. Do not assume disjoint file writes imply architectural independence.

The reviewer challenges the whole flow, not merely whether each module works:

- Which layer owns policy, orchestration and state? Do dependencies point toward reusable capabilities rather than another consumer/application?
- Does reuse accidentally import an application's configuration, provider, deployment or lifecycle graph? Check compile-time dependencies separately from runtime initialization.
- Are shared capabilities in an appropriate existing module/package, with a new package justified only when needed? Avoid both application-to-application coupling and reflexive crate/service proliferation.
- Do actual consumer contracts match the design, including error/retry paths? What does the simpler alternative lose?

Record in existing task context: design revision, author/reviewer identities, sources examined, challenged alternatives, simplification challenge and judge decision (or source-backed N/A if the pass did not trigger: no material complexity, mechanical edit, or current receipt still covers the revision), evidenced findings and their disposition, and primary's approval or remaining blocker. A vote or reviewer PASS is not a substitute for the primary examining the evidence. Audit allegations still need the existing findings-skeptic procedure; do not recurse indefinitely through reviewers' receipts.

The primary resolves in-scope findings before dispatch. A documented compromise must explain its effect on the requested outcome, not silently redefine it. Requirements/authority conflicts return to the user; ordinary in-scope choices remain primary-owned. Changed material contracts or dependency direction invalidate the affected receipt and dependent checks, not all unrelated work.

Coordination ownership is not architectural immunity. Any contributor may raise an evidenced responsibility, dependency or contract defect and stop affected work, including under a primary-approved contract. Preserve the objection and evidence; resolve contested material design findings through the independent challenge, recording the correction or evidence-based rebuttal before resuming. Primary approval alone cannot close an objection. This grants neither unilateral rewrite authority nor a unanimity requirement; unresolved requirements/authority conflicts remain user-owned.

## Integration acceptance

Apply the same structural-integrity method to the combined implemented changes, including untouched consumers and cross-worker edges. This section owns team acceptance, not a separate graph-check algorithm. Compare actual placement, manifests/imports and normal/error flows against the reviewed map; check cumulative responsibility drift and whether a new engineer can trace state/effects and explain the component boundaries. Include hidden shared surfaces named by the contract—registries, barrel exports, migrations, ontology/glossary entries, ports, databases and runtime configuration—even when no worker directly edited them. Pre-merge worker PASS receipts remain provisional for shared effects and must be rerun or explicitly invalidated against the merged tree. Record separate behavior, structural/readability and dependency results. Runtime success is necessary where contracted, never sufficient for architecture or human understandability. Missing required boundary evidence is UNVERIFIED, not a clean architecture claim.

A receipt covers only the question, revision and sources actually examined. A cycle check or a PASS for removing one application dependency cannot approve responsibility placement it did not assess. Report build/runtime results, dependency-boundary results and design acceptance separately; never widen a scoped PASS during synthesis.

Example: a standalone protocol adapter may run without messaging credentials yet still depend on the messaging application library. Runtime smoke passes do not settle that design. The review must examine manifest direction and shared-analysis placement before approving the adapter boundary.

## Prototype check

At the next 1–2 material design handoffs, check whether the reviewer actually inspected consumers/dependencies, whether findings changed the plan, and whether integration verified the agreed direction. Source compliance alone does not establish improved design outcomes.
