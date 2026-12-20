# Proof Loop and Handback

## Agent proof loop

1. **Contract first.** Before editing implementation or chasing goals, write the contract, types, invariant or model property and confirm it matches the settled property from [invariant extraction](invariant-extraction.md). Give every loop its invariant and termination measure before debugging inner goals. If the contract changes the promise, return to the owner instead of proving the new one.
2. **Establish the baseline.** Run the checker once with the exact command and record the current goals, failures or counterexamples verbatim, with tool/version and input revisions.
3. **One goal at a time.** Pick one open goal or counterexample, quoting its name and location verbatim from the checker output. Never guess or abbreviate lemma, goal or step names. Make one focused change and verify after every edit; do not batch unverified edits.
4. **Triage the goal.**
   - **True from printed facts:** close it with a lemma or tactic built from the printed hypotheses/facts. Cite the facts you used; if a named lemma is needed, use its printed name.
   - **False:** strengthen the invariant or the callee's postcondition/`ensures` at the contract boundary. Callers see contracts, never bodies, so do not expect a caller proof to unfold the callee body to prove a false postcondition. If the statement itself no longer matches the settled property, return to the owner rather than weakening the promise.
   - **Unresolved:** print or inspect the actual goal state, counterexample trace or failing step before changing anything. If repeated attempts on the same goal stall, print the full goal/hypotheses and reassess the invariant, contract or assumptions; report the exact block if it still cannot be closed.
5. **Finish only on a clean report.** The checker's full report must cover the intended statement with no open goals, proof holes or unapproved escapes; the non-vacuity test must refuse the deliberately broken version for the intended reason; freshness inputs and a verbatim report excerpt must be recorded. A partial-file run, a draft proof, a filtered or single-goal run, an incomplete search or exit 0 alone is not completion.

## Old design vs proposed design

For model-checking and contract work, keep the comparison explicit:

- **Old design:** reproduce the violation under the old revision/design, capture the counterexample trace or failing goal, and confirm it matches the settled bad sequence/intended failure. If it unexpectedly passes, check non-vacuity — the model may not encode the bug. Do not weaken the invariant to exclude the trace unless that is an owner-authorized exception.
- **Proposed design:** use the same settled property and bounds (or record any changed bound and why); require a clean pass and its report excerpt.

## Handback evidence contract

A handback without the checker's actual result is not a successful execution. Report all five items:

1. **Property and its source:** plain statement, invariant name if any, source locator/revision (requirement ID, accepted spec, owner decision), permitted exception and owner decision; state exactly what was checked (model/contract/bounds).
2. **Counterexample under the old design:** old revision/design, trace/state sequence or failing goal, and a verbatim excerpt from the checker's report; note whether it reproduces the settled bad sequence.
3. **Pass under the proposed design:** proposed revision, tool/version/command, bounds/model scope, verbatim report excerpt, non-vacuity result (broken change -> intended refusal -> restored pass).
4. **Assumptions linking model to shipped code:** excluded actors/operations/versions, environment assumptions, correspondence between model or contract state and real system, model-to-code bindings, proven model/code relation, and all escape/axiom assumptions with their authorization. A pass cannot establish these assumptions in a running system.
5. **Excerpt of the checker's actual report:** verbatim lines showing the gated status, goal summary, counterexample trace or diagnostics, with tool/version and command — not "passed".

Also list open goals verbatim with reasons, any unapproved escapes, freshness inputs (spec, code, environment, verifier/version/flags/bounds), and every unexecuted or unavailable check as `UNVERIFIED`.

## Handback template

```markdown
## Formal verification handback

- Property + source: <invariant statement; source ID/revision; permitted exception + owner decision>
- Counterexample (old design): <old revision; trace or failing goal; verbatim report excerpt>
- Proposed design pass: <revision; tool/version; command; bounds/scope; verbatim report excerpt>
- Model-to-code assumptions: <excluded actors/operations; environment; correspondence; escapes/axioms + authorization>
- Checker report excerpt: <verbatim lines showing the gated status>
- Non-vacuity: <broken change -> intended refusal observed -> restored pass>
- Freshness inputs: <spec revision; code revision; environment/toolchain; verifier version/flags/bounds>
- Open goals / UNVERIFIED / gaps: <verbatim goal names and reasons, or NONE>
```

## Where artifacts live

If the work adds a retained verification artifact (model, contract harness, expectation manifest, proof script), put it under the project's established test-map or README branch and link the replay command and missing proof from the owning requirement/change note. Adding a new tool, dependency, CI job or execution target remains a separate decision. Keep the evidence boundary visible: a bounded check covers its bounds; a proof may prove an unintended statement or rest on unrealistic assumptions; randomized exploration is not proof; tests are examples.
