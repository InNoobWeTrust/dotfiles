# Proof Loop and Handback

## Agent proof loop

1. **Contract first:** Write contract, types, invariant, or model property matching [invariant-extraction.md](invariant-extraction.md) before editing implementation. Give every loop its invariant and termination measure before debugging inner goals.
2. **Baseline:** Run the checker once; record exact command, tool/version, input revisions, and verbatim goals/failures/counterexamples.
3. **One goal at a time:** Quote goal/lemma names and locations verbatim; never guess or abbreviate. One focused edit per run; verify after each edit.
4. **Triage:**
   - *True from printed facts:* close with lemma/tactic citing those facts and printed names.
   - *False:* strengthen invariant or callee `ensures`/postcondition (callers see contracts, never bodies). If the statement no longer matches the settled promise, return to the owner.
   - *Unresolved:* inspect full goal state/counterexample before editing; if stalled, reassess invariant/contract/assumptions and report exact block.
5. **Clean finish only:** Full report, zero open goals/holes/unapproved escapes, non-vacuity passed for the intended reason, freshness inputs, verbatim excerpt. Partial, draft, filtered, incomplete, or bare exit 0 runs ≠ completion.

## Old design vs. proposed design

- **Old design:** Reproduce violation under old revision/design; confirm trace matches bad sequence. Unexpected pass → check non-vacuity. Do not weaken invariant to exclude trace without owner authorization.
- **Proposed design:** Same settled property and bounds (record any bound change + reason); require clean pass + excerpt.

## Five-part handback contract

1. **Property + source:** plain statement, invariant name, source ID/revision, permitted exception + owner decision, what was checked.
2. **Counterexample (old design):** old revision, trace/failing goal, verbatim excerpt, match to bad sequence.
3. **Proposed design pass:** revision, tool/version/command, bounds/scope, verbatim excerpt, non-vacuity (break → intended refusal → restore → pass).
4. **Model-to-code assumptions:** excluded actors/ops/versions, environment, correspondence/bindings, proven relation, escapes/axioms + authorization.
5. **Checker report excerpt:** verbatim gated status lines, goal summary, trace/diagnostics—not "passed".

Plus: open goals verbatim with reasons, unapproved escapes, freshness inputs, and every unexecuted/unavailable check as `UNVERIFIED`.

```markdown
## Formal verification handback

- Property + source: <invariant; source ID/rev; exception + owner decision>
- Counterexample (old design): <old rev; trace/goal; verbatim excerpt>
- Proposed design pass: <rev; tool/version; command; bounds; verbatim excerpt>
- Model-to-code assumptions: <exclusions; env; correspondence; escapes + auth>
- Checker report excerpt: <verbatim gated status lines>
- Non-vacuity: <broken change -> intended refusal -> restored pass>
- Freshness inputs: <spec rev; code rev; env/toolchain; verifier/flags/bounds>
- Open goals / UNVERIFIED / gaps: <verbatim names + reasons, or NONE>
```

## Artifact placement

Place retained verification artifacts under the project's established test-map or README branch; link replay command and missing proof from the owning requirement/change note. Adding a new tool, dependency, CI job, or execution target is a separate decision.
