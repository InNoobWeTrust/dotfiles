# Checker Gates

Judge the checker's actual report, never a bare exit code. Capture the tool name and version, exact command, working directory, input revisions, bounds or model scope, and a verbatim excerpt of the report with the handback.

## Per-tool traps and gates

| Checker / tool | Trap | Required gate |
| --- | --- | --- |
| SPARK | Exits 0 with unproved goals unless `--checks-as-errors=on` | Run with `--checks-as-errors=on` (or equivalent proof report) and require every intended check proved; quote the report. |
| Lean | Exits 0 with `sorry` (and `admit`) | Inspect the report/axioms: no `sorry`/`admit` and only sanctioned axioms; audit escapes. |
| Alloy | Bare exit status is unreliable | Parse the receipt/solver output confirming the intended command ran, with no counterexample, and record its scope/bounds. |
| SPIN (`pan`) | `pan` exit status is unreliable | Gate on the report showing `errors: 0` plus a complete search (not truncated or incomplete); quote it. |
| TLC | Runs as a CLI (`java -jar tla2tools.jar ...` or `tlc2.TLC`), never an MCP wrapper; on first use fetch the pinned jar into a cache such as `$XDG_CACHE_HOME/tlaplus/`, verify its SHA-256 and refuse on mismatch; missing java or network leaves the check `UNVERIFIED`. Any non-zero exit is not a pass: violations are 10–14; errors include 75–77, 150–153 and 255 | Require a complete, clean search report with no violations over the stated model and bounds. |
| Kani | Failure, undetermined result or an arbitrary unwind bound | Require `VERIFICATION:- SUCCESSFUL` with no `FAILURE`/`UNDETERMINED` and a justified unwind bound. |
| AnTT | Holes require `--allow-holes` | Do not count a run with holes as proved; report holes as open goals and quote them. |
| Bombadil | Randomized exploration looks like testing | It is randomized testing, never proof. A counterexample is useful defect evidence; no counterexample does not establish absence. |

### TLA+ / TLC toolchain pin

TLC is invoked as a CLI through the sandbox/shell (`java -jar tla2tools.jar ...` or the documented `tlc2.TLC` invocation), not through an MCP wrapper. Pin the tools jar and verify it before use:

- Version: TLA+ `v1.8.0`.
- Official download: `https://github.com/tlaplus/tlaplus/releases/download/v1.8.0/tla2tools.jar`.
- SHA-256: `b6cd3c359d6b9f5ee8af6699fb8e0e87606cbbff644954fbe79fd8f4b68da6f7`.

On first use, fetch that jar from the official URL into a cache such as `$XDG_CACHE_HOME/tlaplus/`, compute its SHA-256 and compare with the pin above; refuse to run on mismatch. If java or network is unavailable, leave the check `UNVERIFIED` rather than substituting another jar.

SANY is the parser and semantic analyzer shipped in the same pinned jar, so it shares the pin, cache location and refusal-on-mismatch rules above (do not restate or re-pin it). Run it before TLC to surface spec/config syntax errors with clean messages:

```
java -cp "$jar" tla2sany.SANY Spec.tla
```

## Non-vacuity test

Before accepting a pass, break the artifact on purpose and rerun the check:

- change the body or input so the settled bad sequence or promise violation is possible (for example, remove the guard, invert the operation, violate the intended precondition within allowed input, or drop the invariant clause) without changing the checked property/specification;
- the checker must refuse the broken version for the intended reason: the expected goal fails, the counterexample matches the intended bad sequence, or the shape violation names the intended focus node/path/component. A syntax error, parse failure, unrelated deadlock, unrelated goal or timeout is not evidence for the property;
- restore the real implementation/input, rerun and confirm the clean pass.

If the deliberately broken version still passes, the check is vacuous or the property is misstated. Fix the model, contract or property and repeat; do not claim a pass. Record the broken change, the observed refusal and the restored pass.

## Escape audit

Before claiming done, scan the proof, model, contracts and invocation for escape tokens and permissive flags:

- `assume`, `admit`, `axiom`, `sorry`, `trusted` and the checker's equivalents;
- flags that admit holes or skip checks (for example `--allow-holes`), trusted axioms, or declared assumptions outside the model.

List every hit with file/line or goal name, its justification, its owner and whether the authorizing change note covers it. An unapproved, unexplained or broader-than-authorized escape leaves the affected goal open: report it explicitly and quote it in the handback.

## Honest stopping

- If a goal remains open, report its exact name and location verbatim from the checker output, why it is open (missing lemma, false invariant, weak callee postcondition, bound/assumption gap, tool limit), and what would close it. Never rename or paraphrase the goal.
- A partial-file run, a draft proof, a filtered or single-goal run or an incomplete search is not completion.
- If no checker is available or authorized, report the affected claim `UNVERIFIED`; never install, download, enable or reconfigure a checker to force a pass. Do not edit the verifier inline to reach green output; report a suspected verifier defect instead of working around it.
- If the only way to close a goal is to change the settled property, stop and return to the owner.

## Proof freshness

Treat a recorded proof result as keyed to its exact inputs: specification/property and source revision, implementation revision, environment/toolchain, checker version/configuration/flags, and model bounds. Record those inputs in the handback. Any change to one of them makes the affected proof stale; the recorded report excerpt is valid only for the recorded inputs, so a stale proof is not a valid pass.

## Report excerpt

Include the checker's actual output verbatim, not a prose summary: version banner if relevant, command, status lines, goal summary, counterexample trace or diagnostics that carry the claim. If the full log is long, keep the relevant verbatim excerpt and its recorded location in the project's verification record; the excerpt must show the exact pass or failure condition gated above.
