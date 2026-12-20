# Escalation Ladder

Formal verification is an escalation of evidence, not a badge. Start at the cheapest rung that can express the risk and advance only when the current rung's result leaves a stated coverage gap. For every rung, record the entry rationale, the result, the bound or scope, and why the rung was sufficient or insufficient. If a cheaper rung covers the property, stop there: do not formalize.

## Formalize or not

Use formal methods when the required behavior is settled and failure modes are hard to enumerate: rare interleavings, unbounded input families, invariants that must hold across every execution, or a costly failure that ordinary examples can miss.

Skip formalization when product intent is unresolved, the property is trivial, or a cheaper rung already covers the risk. If the question is whether a draft should be discarded or saved on cancellation, ask the owner. If the issue is whether a user can find Cancel, show the interaction. If an agent must not touch a shared host service, enforce the access boundary; a proof over a model in which the host is unreachable does not make the host unreachable.

## How the ladder works

- One property per check; keep its settled statement, source and permitted exception attached.
- Advance one rung at a time. State the gap in the current rung's evidence before moving up (for example, "sampling cannot cover the 35-step interleaving" or "types do not constrain the value invariant").
- Do not skip down-reachable checks: if graph checks or types/tests settle the property, their evidence is the result. If a failure needs only a regression test, add the test.
- Keep the scope honest: bounded results cover their states and bounds, not omitted actors, operations or the actual code; a valid proof may still prove an unintended statement or rest on unrealistic assumptions.
- When a checker is unavailable or unauthorized, report the unexecuted check and mark the affected claim `UNVERIFIED`. Never install or reconfigure a checker to force a pass.

## Rung 1 — Graph checks (SHACL, SPARQL)

**Entry criteria:** the question concerns modeled facts, schema relations or constraints in an identified ontology/knowledge graph; the graph and inference profile are declared.

**Exit evidence:** a structured SHACL report or SPARQL result tied to the named target, showing the intended focus node, path and constraint component (or the query result) for both a satisfying and a violating case. Verify at least one intended record was targeted: a report that conforms with zero targets is unverified for that record. Record model/dataset revisions, shape or query, inference setting and processor version.

**Absence handling:** if no shape/query engine or required graph is available, or the target set is empty, report the check unexecuted and the claim `UNVERIFIED`; do not present reasoning over an unvalidated graph as a check result. Escalate only if the property is about program or protocol behavior rather than modeled facts.

## Rung 2 — Types, tests and property tests

**Entry criteria:** the property is observable through concrete examples, the type system, or generated inputs; risks are enumerable or samplable; an existing test/typecheck environment can exercise the actual behavior.

**Exit evidence:** executed results against the actual implementation with a reproducible command; positive, negative and boundary cases; a property test names its generator/domain, seeds or shrinking evidence and any counterexamples; critical skipped checks are listed. A failing case for the suspected bug class is strong evidence; a passing sample is bounded by the generator and cases.

**Absence handling:** if the runtime or test environment is unavailable, mark the affected behavior `UNVERIFIED`; do not infer a pass from reading code. Escalate to bounded model checking when sampling cannot cover the combinations, ordering or unbounded inputs at issue.

## Rung 3 — Bounded model checking (Kani, Alloy, Bombadil exploration)

**Entry criteria:** a local property over bounded inputs or state; failure modes are combinatorial or ordering-sensitive; the relevant state, actors and domain bounds can be modeled explicitly. Kani checks actual Rust code under bounds; Alloy models a bounded design; Bombadil explores UI interactions randomly.

**Exit evidence:** the checker's actual report within stated bounds. Kani requires `VERIFICATION:- SUCCESSFUL` with no `FAILURE`/`UNDETERMINED` and a justified unwind bound. Alloy requires parsing the receipt/solver output, not trusting a bare exit. Bombadil supplies counterexamples or bounded randomized exploration only — never proof of absence. Include the bound, harness/model scope, non-vacuity test and escape audit; a deliberately broken version must fail for the intended reason.

**Absence handling:** unavailable toolchain leaves the claim `UNVERIFIED`; do not install. If the question requires absence beyond the stated bounds, report the residual gap and escalate only if a higher rung can cover it.

## Rung 4 — Deductive contracts (Verus, SPARK, Dafny, Creusot, F*)

**Entry criteria:** an invariant or contract over the actual implementation; unbounded input or execution families; the code can carry preconditions, postconditions, loop invariants and termination measures, or ghost/contract annotations; the property is settled and the contract comes before implementation edits.

**Exit evidence:** a clean checker report over all intended goals with loop invariants and termination measures in place; no proof holes (`sorry`, `admit`, unproved) or unapproved escapes; SPARK runs with `--checks-as-errors=on` so unproved goals cannot exit 0; non-vacuity test; an actual report excerpt; assumptions linking contracts to callers and environment. Callers rely on contracts, never on callee bodies.

**Absence handling:** if the contract checker or toolchain is unavailable, mark the claim `UNVERIFIED`. Record the exact open goal verbatim and why it is open (missing lemma, weak invariant, callee postcondition); never install or reconfigure the tool to force a pass.

## Rung 5 — Temporal model checking (TLA+/TLC, Apalache, SPIN)

**Entry criteria:** a concurrent, distributed or protocol flow where interleavings, ordering or races matter; a finite model of actors, state, actions and bounds; the property is an invariant or temporal formula; the permitted exception and bad sequence are settled. The model can compare an old and proposed design.

**Exit evidence:** a complete search report over the stated model and bounds with no violation. TLC runs as a CLI (`java -jar tla2tools.jar ...` or the documented `tlc2.TLC` invocation) through the sandbox/shell, not an MCP wrapper; run SANY (`tla2sany.SANY`) from the same jar for a first-pass parse before TLC; on first use fetch the pinned jar from the official URL into a cache such as `$XDG_CACHE_HOME/tlaplus/`, verify its SHA-256 before use and refuse on mismatch (pin in [checker gates](checker-gates.md)); missing java or network leaves the check `UNVERIFIED`. Any non-zero TLC exit is not a pass (violations 10–14; errors include 75–77, 150–153, 255); require the complete clean report with no violations. Gate SPIN's `pan` on `errors: 0` plus a complete search, not its exit code. Include a counterexample trace under the old design, a pass under the proposed design, excluded actors/operations, assumptions linking model to shipped code, non-vacuity and escape audit. An incomplete search is not a pass.

**Absence handling:** unavailable checker or incomplete search leaves the claim `UNVERIFIED` or inconclusive; do not install. If the system cannot be represented within meaningful bounds, state that gap instead of claiming exhaustive coverage.

## Rung 6 — Kernel-checked proofs (Lean, Rocq, Agda, Iris/VST)

**Entry criteria:** a long-lived algorithmic or theoretical core needs a machine-checked proof over an unbounded family or deep theory; a maintainer can own the proof artifact; the theorem statement and source property are settled and reviewed; a kernel checker is available.

**Exit evidence:** the kernel checker's clean report on the exact statement, with no `sorry`/`admit` and only sanctioned axioms; escape audit; the theorem statement compared with the source property; definitions and assumptions linking the model to shipped code; non-vacuity test; a verbatim report excerpt and freshness inputs. A valid proof of an unintended statement is not evidence for the intended property.

**Absence handling:** unavailable proof assistant leaves the claim `UNVERIFIED`. Report the exact open goal and lemma names verbatim with why they are open; never install or reconfigure the checker. A partial-file run, a draft proof, a filtered or single-goal run or an incomplete search is not completion.
