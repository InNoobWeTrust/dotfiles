# Checker Gates

Judge the checker's actual report, never a bare exit code. Capture tool name/version, exact command, cwd, input revisions, bounds/scope, and a verbatim report excerpt.

## Per-tool traps and gates

| Tool | Trap | Required gate |
| --- | --- | --- |
| SPARK | Exits 0 with unproved goals unless `--checks-as-errors=on` | Run with `--checks-as-errors=on`; require every intended check proved; quote report. |
| Lean | Exits 0 with `sorry` / `admit` | Inspect report/axioms: zero `sorry`/`admit`, sanctioned axioms only; audit escapes. |
| Alloy | Bare exit unreliable | Parse receipt/solver output confirming intended command ran, zero counterexamples, record scope/bounds. |
| SPIN (`pan`) | Exit unreliable | Require `errors: 0` plus complete (non-truncated) search; quote it. |
| TLC | CLI only (`java -jar tla2tools.jar` / `tlc2.TLC`), never MCP. Non-zero exit is never a pass (violations 10–14; errors 75–77, 150–153, 255). | Verify pinned jar SHA-256; run SANY first; require complete, clean search with no violations over stated model/bounds. |
| Kani | Failure, undetermined, or arbitrary unwind | Require `VERIFICATION:- SUCCESSFUL`, zero `FAILURE`/`UNDETERMINED`, justified unwind bound. |
| AnTT | Holes require `--allow-holes` | Runs with holes are not proved; report holes verbatim as open goals. |
| Bombadil | Randomized exploration | Testing only, never proof. Counterexamples are valid defects; silence ≠ absence. |

### TLA+ / TLC toolchain pin

- Version: TLA+ `v1.8.0`
- URL: `https://github.com/tlaplus/tlaplus/releases/download/v1.8.0/tla2tools.jar`
- SHA-256: `b6cd3c359d6b9f5ee8af6699fb8e0e87606cbbff644954fbe79fd8f4b68da6f7`

Fetch once into `$XDG_CACHE_HOME/tlaplus/`, verify SHA-256, and refuse on mismatch. Missing `java` or network leaves the check `UNVERIFIED`—do not substitute another jar. Run SANY from the same pinned jar before TLC:

```
java -cp "$jar" tla2sany.SANY Spec.tla
```

## Non-vacuity test

1. Break the body/input (remove guard, invert op, violate precondition, drop clause) without changing the property.
2. Confirm refusal for the *intended* reason (expected goal, matching counterexample, or focus node/path)—not syntax error, unrelated deadlock, or timeout.
3. Restore real implementation and confirm clean pass. If the broken version passes, the check is vacuous—fix before claiming anything.

## Escape audit

Scan proof, model, contracts, and flags for `assume`, `admit`, `axiom`, `sorry`, `trusted`, equivalents, and permissive flags (e.g., `--allow-holes`). List each hit with location, justification, owner, and authorizing note. Unapproved/broader-than-authorized escapes leave the goal open.

## Honest stopping

- Quote open goals verbatim (name + location), why open (missing lemma, false invariant, weak callee postcondition, bound/assumption gap, tool limit), and what closes it.
- Partial files, drafts, filtered/single-goal runs, and incomplete searches are not completion.
- Missing/unauthorized checker → `UNVERIFIED`; never install, download, enable, or reconfigure to force a pass, and never edit the verifier inline to reach green.
- If closing requires changing the settled property, stop and return to the owner.

## Proof freshness & report excerpt

Key every result to exact inputs: spec/property revision, implementation revision, environment/toolchain, checker version/flags, and model bounds. Any change stales the proof. Include verbatim report lines showing the gated status, goal summary, counterexample trace, or diagnostics (plus log path if long)—never a prose summary.
