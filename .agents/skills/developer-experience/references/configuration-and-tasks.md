# Discoverable Configuration and Task Invocation

Keep the authorized current task contract; backward compatibility for old names, invocations, or precedence requires affirmative scoped opt-in in root docs (missing = unknown; checked and silent = OFF). Source lineage: [sources.md](sources.md).

## Configuration: one authority, three products

Inspect the actual loader, types/schema, and runtime validation (external files/env/CLI still need boundary validation). Prefer existing typed settings tooling. Keep distinct:

1. **Declaration:** keys, types, required/null/empty semantics, ranges, descriptions, code-authoritative defaults.
2. **Safe template/example:** generated from declaration where supported (or checked against it). Placeholders ≠ runnable defaults; never expose live secrets.
3. **Effective config:** resolved runtime values + winning source where useful. Redact secrets before output (including debug logs).

JSON Schema `default`/`examples` are annotations, not automatic assignment or validation—inspect actual runtime behavior.

### Improvement path
- Reuse existing schema/default export or init/template commands; avoid copied default constants.
- Link template from real help/entry page with required inputs, types/units, and safe examples.
- Document **actual** precedence, merging, unknown-key, and missing/empty/null semantics.
- Reject wrong types/ranges and misspelled keys usefully before destructive work; identify field, expected form, and fix without echoing secrets.
- Show provenance only via allowlisted/redacted projections matching the project threat model.

### Verification (including small configs)
- Validate the **whole** safe template with the real parser/validator using safe fixtures for required/secret fields; confirm placeholders fail usefully or are clearly non-runnable.
- Compare all exposed nonsecret defaults from declarations/templates against resolved runtime defaults (or manually compare the bounded set and mark omitted/dynamic fields unverified).
- Exercise override precedence, invalid/missing values, and secret-leakage checks.
- *Counterexample:* template says `timeout: 30`, code defaults to `10`—type-rejection smoke checks pass while default parity is still broken.

## Common tasks: one discoverable path

Reuse existing CLI, package scripts, Makefile, justfile, or equivalent; do not wrap just to introduce another runner.

- List tasks / show help without reading code, installing deps, contacting services, or mutating data. Include minimal example, prerequisites/cwd, and expected result.
- Keep defaults safe; surface expensive, destructive, or remote effects before invocation.
- Meaningful nonzero exit codes, actionable errors, results on stdout / diagnostics on stderr where contract permits.
- Support non-interactive/non-TTY execution (no unexpected prompts, ANSI, or progress noise in machine output). Keep secrets out of command args/examples.
- Avoid duplicating incremental-build dependency logic inside a command runner.

### Copyable task brief (optional)
```text
Project: <root>; entry point: <help/list command>
Task: adjust <setting> and run <task>
Scope: config/template/help only; Approval: <human stack approval/rev>
Compat: <scope/OFF/unknown>; Effects allowed: <limits>
Check: template parses; defaults match runtime; invalid input fails usefully; non-TTY works
Unrun checks: <reason>
```

Execute help/list + one ordinary path + one invalid/non-TTY path within authority; label source-only checks separately.
