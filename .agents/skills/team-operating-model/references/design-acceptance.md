# Design Acceptance

## Trigger and inputs

Apply before implementing a material cross-component design (responsibility/dependency direction, adapter/core boundaries, shared contracts, orchestration, state ownership)—primary- or worker-authored alike. Mechanical edits and unchanged reviewed designs are exempt.

Give a separate capable reviewer (another model family when practical): original outcome/constraints, proposed dependency/call flow, affected consumer/manifest sources, contract revision, and simpler alternative. For **material complexity**, run an adversarial simplification pass: separate simplifier names a concrete cut; separate judge decides `ACCEPT_LOCAL_MINIMUM`, `REQUEST_ONE_CORRECTION`, `ESCALATE_AMBIGUITY`, or `STOP_BLOCKED` (designer cannot be simplifier or judge). Missing required review blocks affected implementation, not unrelated safe work.

## Questions and receipt

Primary owns architecture coherence (or names a steward). Before decomposition, build a bounded source-backed map (placement, public boundaries, dependency direction, state/lifetime, normal/error flows, source revisions) and share the relevant slice with workers.

Reviewer challenges the whole flow:
- Which layer owns policy, orchestration, state? Do dependencies point toward reusable capabilities rather than another consumer/app?
- Does reuse import an app's config/provider/deployment/lifecycle graph? (Check compile-time separately from runtime init.)
- Are shared capabilities placed in an existing module/package (no reflexive crate/service proliferation)?
- Do actual consumer contracts match (incl. error/retry paths)? What does the simpler alternative lose?

Record in task context: design revision, author/reviewer identities, sources examined, challenged alternatives, simplification challenge + judge decision (or source-backed N/A), evidenced findings + disposition, and primary approval or blocker. Vote/`PASS` ≠ substitute for examining evidence.

Any contributor may raise an evidenced responsibility/dependency/contract defect and stop affected work—even under a primary-approved contract. Preserve objection and resolve via independent challenge before resuming; primary approval alone cannot close it.

## Integration acceptance

Check combined implemented changes (incl. untouched consumers, cross-worker edges, and hidden shared surfaces: registries, barrel exports, migrations, ontology/glossary, ports, DBs, runtime config). Pre-merge worker `PASS` receipts are provisional for shared effects. Report behavior, dependency-boundary, and structural/readability results separately; missing boundary evidence = `UNVERIFIED`.
