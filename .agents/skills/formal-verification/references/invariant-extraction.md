# Invariant Extraction

Extract one settled, already-established promise before writing any model, contract, proof, or implementation edit.

## Steps

1. **Locate the source:** Accepted requirement, decision record, issue, or owner statement (ID + revision). Separate promise ("cleanup must not erase a completed publication") from mechanism ("always use a lock").
2. **Name one invariant:** Single costly promise in plain language and checkable form. Do not bundle unrelated properties.
3. **Name the permitted exception:** Intentional operation allowed to break/remove the invariant, and why. If it is a product decision, stop and ask the owner; record the decision against the candidate revision.
4. **Write one bad sequence:** Starting state, actor steps/interleavings, and violated state (target counterexample and non-vacuity guide).
5. **State what the property is not:** Excluded actors, operations, versions, environment assumptions, and model-to-code mappings (assumptions, not proved results).

Record all five in the owning change note, spec, or test map before modeling.

## Return to the owner when
- the permitted exception is a product decision;
- candidate invariants conflict or failure cost is contested;
- prose intent is unsettled (e.g., draft discarded vs. saved on cancel);
- closing a goal requires changing the promise rather than strengthening the invariant/contract/proof.

## Skip formalization when
Product intent is unsettled; the issue is discoverability/interaction; it is an access boundary on a shared host (enforce it—modeling unreachable hosts proves nothing); or the property is trivial / covered by a cheaper rung.

## Worked example: `CompletedVectorsRemain` (illustrative, no checker executed)
- **Property:** One indexing run's cleanup must not delete another run's completed publication for the same item.
- **Bad sequence:** (1) Run A sees incomplete vector set and chooses cleanup; (2) Run B publishes complete set; (3) A acts on stale observation and deletes B's work.
- **Permitted exception:** Intentional user clear (product decision—proving "never removed" would prove the wrong promise).
- **Model:** One doc/hash, two embedding runs, one clear op. Old unguarded design violates; fixed design (or atomic recheck) passes.
- **Assumptions/exclusions:** Excludes bypassing public API and mixed-version binaries; assumes shared lock path.
