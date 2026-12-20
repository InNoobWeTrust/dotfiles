# Invariant Extraction

Do this before writing a model, contract or proof, and before editing the implementation to satisfy a guessed property. The goal is one settled, already-established promise — not a property the agent invented because it is convenient to prove.

## Steps

1. **Locate the source.** Find the required behavior in an accepted requirement, decision record, issue or owner statement, with its identifier and revision. Separate the requirement from an implementation preference: "always use a lock" is a mechanism; "cleanup must not erase a completed publication" is the promise.
2. **Name one invariant.** Choose the already-established promise whose failure is costly. State it in plain language and as a checkable condition over observable or modeled state. Do not bundle several unrelated properties into one check.
3. **Name the permitted exception.** State which intentional operation may violate or remove the invariant, and why. If whether that exception is allowed is a product decision, stop and return the candidate invariant, the exception question and the consequence to the owner; do not prove a guessed promise. Record the owner's decision against the candidate revision.
4. **Write one bad sequence.** Give a concrete trace: starting state, actor steps (including interleavings), and the violated state. This is the counterexample target for the old design and the sanity check for a deliberate break.
5. **State what the property is not.** Record excluded actors, operations, versions, environment assumptions and mappings between model and code. These are assumptions, not proved results: a pass cannot establish them in a running system.

Record the invariant, source/revision, exception and owner decision, bad sequence and assumptions in the owning change note, spec or test map before model/proof work. Keep accepted sources at their reviewed revision while a proposed change is pending.

## Return to the owner when

- the permitted exception is a product decision (for example, whether an intentional user clear may erase completed state);
- two candidate invariants conflict or the costly failure is contested;
- the prose intent is unsettled (for example, whether a draft is discarded or saved on cancellation);
- closing a goal would require changing the promise rather than strengthening an invariant, contract or proof.

Bring the owner the candidate statement, the source facts, the exception options, the bad sequence and what would change; wait rather than submitting a proof of the wrong promise.

## Skip formalization when

- The question is product intent: ask which behavior is intended.
- The question is discoverability or interaction: show or test the interaction.
- The question is an access boundary on a shared host: enforce the boundary; proving a model in which the host is unreachable does not make it unreachable.
- The property is trivial or a cheaper rung (graph check, type, test, property test) already covers it.

## Worked example: completed vectors remain (QMD)

Background: no checker was executed for this example, so its expected outcomes are illustrative, not a reproduced run:

- **Property:** `CompletedVectorsRemain` — one indexing run's cleanup must not delete another run's completed publication for the same item. The invariant is about the outcome, not a mandated mechanism.
- **Costly failure / bad sequence:** (1) run A examines an incomplete vector set and decides to clean it up; (2) before A deletes, run B publishes a complete set for the same item; (3) A acts on its stale observation and deletes B's completed work.
- **Permitted exception:** an intentional user clear may erase the completed vectors. This exception is a product decision; proving "published vectors are never removed" would formalize the wrong promise.
- **Model:** one document and one hash, two embedding runs and a clear operation. The old unguarded design is expected to violate the property; the fixed design passes; an alternative that atomically rechecks before deleting is also expected to pass. The property can reject a bad design without requiring one preferred implementation.
- **Assumptions and exclusions:** the model excludes writers bypassing the public API and mixed-version binaries, and assumes participants resolve the same lock path. A pass cannot establish those assumptions in a running system.

The example shows the pattern: pick one already-established invariant with a costly failure, state its permitted exception as an owner decision, write the bad sequence and keep model-to-code assumptions explicit.
