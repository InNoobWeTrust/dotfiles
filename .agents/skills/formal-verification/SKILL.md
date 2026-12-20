---
name: formal-verification
description: "Use when required behavior is clear but failure modes are hard to enumerate: extract one costly invariant, escalate proof rungs one at a time, run the contract-first proof loop and judge checker reports. Excludes unsettled product intent, trivial properties and claims a cheaper rung already covers. Triggers: formal verification, model checking, proof assistants, contracts; not ordinary tests or runtime QA."
metadata:
  lifecycle: "Stage 1: Prototype (1-2 uses)"
  created: "2026-12-20"
  review-after: "After the first 1–2 real proof attempts or the next quarterly skill audit."
  aci-review: |-
    Source interface: trigger/exclusions, rung entry/exit/absence rules, proof loop, checker gates and five-part handback are explicit; no checker was executed during authoring, so live tool behavior is unverified.
    Risks addressed: formalizing a product decision, skipping cheaper rungs, treating exit 0 or an incomplete search as proof, vacuous checks, unapproved proof escapes and stale results.
    First use: inspect the first 1–2 real uses for correct rung selection, a refusal that matches the intended reason, and a verbatim report excerpt matching the tool's actual output before treating this guidance as validated.
---

# Formal Verification

Use this skill when the required behavior is settled but its failure modes are hard to enumerate. It owns methods: whether to formalize, which rung is enough, how to extract the property, how to drive the proof loop, how to judge the checker's report and what evidence to hand back. Product intent, policy and approval rights stay with their owners.

**Inputs:** the settled behavior and its source, the affected code/model/protocol, permitted files and execution scope, and an available checker or proof assistant for the chosen rung. Native tools or an authorized integration may supply the checker. An unavailable checker leaves the claim `UNVERIFIED`; never install, fetch or reconfigure a checker to force a pass.

**Policy boundary:** always-on governance policy owns what counts as a valid PASS and how proof escapes are dispositioned; this skill supplies methods and evidence formats.

## Decide whether to formalize

Formalize only when all hold:

- the required behavior is clear and established by an owner or accepted source;
- failure modes are hard to enumerate with examples or types (rare interleavings, unbounded inputs, an invariant across all executions);
- the property has a costly failure, so stronger evidence pays for the artifact.

Do not formalize when:

- product intent is unsettled — ask the owner which behavior is intended (for example, whether a draft is discarded or saved on cancellation) instead of proving a guessed promise;
- the property is trivial or a cheaper rung already covers it;
- the problem is outside the model's reach: show the interaction, enforce the access boundary, or ask for the intended behavior instead of modeling a system where the problem cannot appear.

Before touching a checker or design, extract the property: one already-established invariant with a costly failure, its permitted exception and one bad sequence. If the exception is a product decision, return to the owner and wait. Method: [invariant extraction](references/invariant-extraction.md).

## Escalate one rung at a time

Start at the cheapest rung that can express the risk; advance only when its evidence leaves a stated coverage gap. Do not skip a rung just because a stronger tool is available.

| Rung | Method | Typical checkers |
| --- | --- | --- |
| 1 | Graph checks on modeled facts and constraints | SHACL, SPARQL |
| 2 | Types, tests and property tests | project typechecker, example/boundary tests, generated property tests |
| 3 | Bounded model checking (and bounded randomized exploration) | Kani, Alloy, Bombadil |
| 4 | Deductive contracts over code | Verus, SPARK, Dafny, Creusot, F* |
| 5 | Temporal model checking of concurrent flows | TLA+/TLC, Apalache, SPIN |
| 6 | Kernel-checked proofs | Lean, Rocq, Agda, Iris/VST |

For each rung's entry criteria, exit evidence and absence handling, read the [escalation ladder](references/escalation-ladder.md). Keep bounds, model scope and excluded actors visible in every result.

## Run the proof loop

- **Contract first:** write the contract, types or invariant before editing implementation. Write each loop's invariant and termination measure before debugging inner goals.
- **One goal at a time:** quote goal and lemma names verbatim from the checker's output; never guess or paraphrase them. Verify after every edit.
- **Triage each goal:** if it is true from the printed facts, close it with a lemma or tactic built from those facts; if it is false, strengthen the invariant or the callee's `ensures`/postcondition — callers see contracts, never bodies; if unresolved, print the actual goal state or counterexample before changing anything.
- **Done only on a clean report:** a partial-file run, a draft proof, a filtered or single-goal run, an incomplete search or a bare exit code is not completion. Details and per-goal triage examples: [proof loop and handback](references/proof-loop-and-handback.md).

## Gate the checker and report

Judge by the checker's actual report, never a bare exit code. Apply the per-tool gates and traps, the non-vacuity test and the escape audit in [checker gates](references/checker-gates.md). At minimum:

- **Tool traps:** SPARK exits 0 with unproved goals unless `--checks-as-errors=on`; Lean exits 0 with `sorry`; Alloy's bare exit is unreliable (parse the receipt); SPIN `pan`'s exit is unreliable (gate on `errors: 0` plus a complete search); TLC runs as a CLI (`java -jar tla2tools.jar ...` or the documented `tlc2.TLC` invocation) through the sandbox/shell, not an MCP wrapper (run SANY, `tla2sany.SANY`, before TLC from the same pinned jar), and any non-zero TLC exit is not a pass (violations 10–14; errors include 75–77, 150–153, 255) and requires the complete clean report with no violations (on first use fetch the pinned jar from the official URL into a cache such as `$XDG_CACHE_HOME/tlaplus/`, verify its SHA-256 and refuse on mismatch; missing java or network leaves the check `UNVERIFIED`); Kani needs `VERIFICATION:- SUCCESSFUL` with no `FAILURE`/`UNDETERMINED` and a justified unwind bound; AnTT holes need `--allow-holes`; Bombadil is randomized testing, never proof.
- **Non-vacuity:** deliberately break the body or input; the checker must refuse it for the intended reason (not a syntax error, unrelated deadlock or timeout), then restore and confirm the real pass. A broken version that still passes means the check is vacuous — fix the model, contract or property before claiming anything.
- **Escape audit:** scan the proof and model for `assume`/`admit`/`axiom`/`sorry`/`trusted` and tool equivalents or permissive flags. List each hit with its justification, owner and authorizing note; an unapproved escape leaves the affected goal open and is reported verbatim.
- **Freshness:** record the spec, code, environment and verifier version/configuration with the result. A change to any of them makes the affected proof stale; the old excerpt no longer supports the claim.
- **Honest stopping:** report the exact open goal (verbatim) and why it is open. If no checker is available or authorized, report the check as `UNVERIFIED`; never install or reconfigure a checker to force a pass. If the property itself needs an owner decision, stop and return to the owner.

## Hand back

Report the five-part evidence contract from [proof loop and handback](references/proof-loop-and-handback.md):

1. property and its source (including any permitted exception and owner decision);
2. counterexample under the old design (trace or failing goal, with report excerpt);
3. pass under the proposed design (tool, version, command, bounds/scope, report excerpt);
4. assumptions linking the model to shipped code (excluded actors/operations, environment, correspondence, escapes and authorization);
5. an excerpt of the checker's actual report (verbatim, not a summary).

Also list the non-vacuity result, freshness inputs, any open goals or unapproved escapes, and any unexecuted check as `UNVERIFIED`. Put a retained verification artifact under the project's established test map or README branch; adding a new tool, dependency or execution target remains a separate decision.
