# Escalation Ladder

Start at the cheapest rung that expresses the risk; advance one rung at a time only on a stated coverage gap. Record entry rationale, result, bounds/scope, and sufficiency. Skip formalization when intent is unresolved, the property is trivial, or a cheaper rung suffices (e.g., show Cancel interactions; enforce host access boundaries rather than modeling an unreachable host).

Unavailable/unauthorized checker → `UNVERIFIED`; never install or reconfigure to force a pass.

## Rung 1 — Graph checks (SHACL, SPARQL)
- **Entry:** Modeled facts, schema relations, or constraints in a declared ontology/graph and inference profile.
- **Exit:** Structured SHACL report or SPARQL result showing focus node, path, and constraint component for both satisfying and violating cases. Verify ≥1 intended target (zero targets = unverified). Record dataset/model revisions, query/shape, inference setting, processor version.
- **Absence:** Missing engine/graph or empty target set → `UNVERIFIED`. Escalate only for program/protocol behavior.

## Rung 2 — Types, tests, and property tests
- **Entry:** Observable via concrete examples, types, or generated inputs; enumerable/samplable risks.
- **Exit:** Executed command + positive/negative/boundary cases; property tests list generator/domain, seeds/shrinking, counterexamples, and critical skips. Failing case = strong defect evidence; passing sample is bounded by generator.
- **Absence:** Missing runtime/test env → `UNVERIFIED` (never infer pass from reading code). Escalate when sampling misses combinations, ordering, or unbounded inputs.

## Rung 3 — Bounded model checking (Kani, Alloy, Bombadil)
- **Entry:** Local property over bounded inputs/state; combinatorial or ordering-sensitive. Kani = Rust code; Alloy = bounded design; Bombadil = random UI exploration.
- **Exit:** Actual report within bounds: Kani `VERIFICATION:- SUCCESSFUL` (no `FAILURE`/`UNDETERMINED`, justified unwind); Alloy parsed receipt; Bombadil counterexamples/exploration only (never proof of absence). Include non-vacuity test and escape audit.
- **Absence:** Missing toolchain → `UNVERIFIED`. Escalate only if absence is required beyond stated bounds.

## Rung 4 — Deductive contracts (Verus, SPARK, Dafny, Creusot, F*)
- **Entry:** Invariant/contract over actual code for unbounded inputs/executions; contract written before implementation edits.
- **Exit:** Clean report over all intended goals with loop invariants and termination measures; zero `sorry`/`admit`/unproved or unapproved escapes; SPARK uses `--checks-as-errors=on`; non-vacuity test; verbatim excerpt; model-to-caller assumptions (callers see contracts, never bodies).
- **Absence:** Missing checker → `UNVERIFIED`; quote open goals verbatim and why open.

## Rung 5 — Temporal model checking (TLA+/TLC, Apalache, SPIN)
- **Entry:** Concurrent/distributed/protocol flow with interleavings, ordering, or races; finite actor/state/action model; settled invariant, exception, and bad sequence.
- **Exit:** Complete, clean search over stated bounds. TLC runs via CLI (`java -jar tla2tools.jar` / `tlc2.TLC`, never MCP) after SANY (`tla2sany.SANY`) from the same pinned jar (pin/SHA-256 in [checker-gates.md](checker-gates.md)); non-zero TLC exit is never a pass (violations 10–14; errors 75–77, 150–153, 255). Gate SPIN `pan` on `errors: 0` + complete search. Include old-design counterexample, proposed-design pass, excluded actors, assumptions, non-vacuity, escape audit.
- **Absence:** Missing checker or incomplete search → `UNVERIFIED`/inconclusive. State if meaningful bounds are infeasible.

## Rung 6 — Kernel-checked proofs (Lean, Rocq, Agda, Iris/VST)
- **Entry:** Long-lived algorithmic/theoretical core needing machine-checked proof over unbounded families; owner/maintainer exists; settled theorem statement.
- **Exit:** Clean kernel report on exact statement; zero `sorry`/`admit`, sanctioned axioms only; escape audit; theorem matches source property; code-linking definitions/assumptions; non-vacuity; verbatim excerpt + freshness inputs.
- **Absence:** Missing assistant → `UNVERIFIED`. Quote open goals/lemmas verbatim. Partial, draft, filtered, or incomplete runs ≠ completion.
