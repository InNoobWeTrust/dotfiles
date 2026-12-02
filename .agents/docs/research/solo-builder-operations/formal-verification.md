# Formal verification: give the agent a property, not a license to invent one

**Decision for a solo builder:** when is a mathematical check worth asking for instead of another test? Use it when the required behavior is clear but the ways it could fail are hard to enumerate. Do not use it to settle what the product *ought* to do. This is research, not a new test requirement.

## What can be substantiated about the Shopify CEO case?

There is a concrete public example in Tobi Lütke’s **QMD**, a local search engine. The [v2.9.0 release](https://github.com/tobi/qmd/releases/tag/v2.9.0) describes a fix preventing one indexing run’s cleanup from deleting another run’s completed work. The [commit attributed to `tobi`](https://github.com/tobi/qmd/commit/ab589cb1c7f4573b7e53ed3f4134fe048bc6b775) adds formal models. The release includes the [model of that race](https://github.com/tobi/qmd/blob/v2.9.0/test/formal/EmbedCleanupRace.tla), its [expected outcomes](https://github.com/tobi/qmd/blob/v2.9.0/test/formal/expectations.json), and a [checker driver](https://github.com/tobi/qmd/blob/v2.9.0/scripts/check-formal.ts) pinned to `everystate@0.3.1`.

That establishes a **released product with a model of a specific defect**. It does not establish that QMD was the anecdote in circulation, that Shopify deployed it internally, which agent wrote the fix or model, or who independently approved the property. A commit author is not an agent session transcript. The model, manifest and release notes are complementary artifacts from the same project, not three independent replications.

### The bug in three moves

1. Run A examines an incomplete set of search vectors and decides to clean it up.
2. Before A deletes anything, run B publishes a complete set for the same item.
3. A acts on its stale observation and deletes B’s completed work.

The requirement is **not** “always use a lock.” It is that cleanup must not erase a completed publication. An intentional user clear is allowed to erase it. That exception is a product decision: an agent that proves “published vectors are never removed” has formalized the wrong promise.

QMD models one document and one hash with two embedding runs and a clear operation. Its manifest expects the old unguarded design to violate `CompletedVectorsRemain`, and the fixed design to pass. A hypothetical alternative that atomically rechecks before deleting is also expected to pass. This is useful evidence about the *property*: it can reject a bad design without requiring one preferred implementation. The model explicitly excludes writers bypassing the public API and mixed-version binaries. It also assumes participants resolve the same lock path. A pass cannot establish any of those assumptions in a running system.

## What “verified” can mean

| Evidence | Question it answers | Limit |
|---|---|---|
| An example or regression test | Did the actual implementation produce the expected result on this run? | May never exercise the unlucky ordering. |
| Model checking, as in QMD | Is there a reachable sequence of modeled steps that violates this property? A counterexample gives a sequence to inspect. | Exhausting a finite model covers its states and bounds, not omitted actors, operations or actual code. An incomplete search is not a pass. |
| Machine-checked proof | Does the stated conclusion follow from the definitions and assumptions by the trusted proof rules? Depending on the theorem, this can cover an unbounded family. | A valid proof may have an unintended statement, an unrealistic assumption, or no demonstrated connection to the shipped code. |

A useful independent comparison is the [AWS engineers’ account](https://lamport.azurewebsites.net/tla/formal-methods-amazon.pdf): they report three design bugs in a DynamoDB replication/group-membership system, some requiring 35-step traces. They used models to explore combinations ordinary testing struggled to uncover, not to certify the entire service. The [Lean reference on validating proofs](https://lean-lang.org/doc/reference/latest/ValidatingProofs/) makes the complementary point explicitly: proof validity and what the theorem statement **means** are different questions. That matters especially if the same agent authors the specification and the proof.

## Where the human enters the loop

**Before formalizing:** pick one already-established invariant with a costly failure. Ask for a plain-language statement, a permitted exception, and one bad sequence. Return those to the builder if the distinction is unresolved. Do not submit a proof for review when the actual decision is whether an intentional clear should be allowed.

**After the invariant is settled:** the agent can choose state names, model relevant actors and propose bounds. The useful handback is small: the property and its source; the counterexample under the old design; the result under the proposed design; and the assumptions that connect model to code. A deliberately broken version should fail for the intended reason, not because of a syntax error or unrelated deadlock. Ask for the checker's actual result before calling an execution successful. If the work would add a retained verification artifact, put it under the established README test-map branch; a new tool or execution target remains a separate decision.

**When to skip it:** if the issue is whether a draft should be discarded or saved on cancellation, ask the owner which behavior is intended. If the issue is whether a user can find the Cancel button, show the interaction. If the issue is whether a coding agent can touch a shared host service, enforce the access boundary. A proof over a model in which the host is unreachable does not make the host unreachable. None of these problems gets easier by inventing more formal checks.

**Evidence boundary:** this was source inspection and a desk walkthrough of the release artifacts. No model checker was installed or executed; the expected outcomes above are those recorded by the project, not a reproduced run. The missing evidence for the original anecdote is a firsthand account tying a named agent and a particular verification result to the delivered artifact. No new operating policy is proposed.
