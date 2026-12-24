# Custom Report Format Guide

Use when none of the standard templates in [report-template selector](../references/code-exploration.md#report-templates-pick-one) fit (e.g., build/deploy pipelines, test infra, docs, migrations, perf bottlenecks, security boundaries, logging/monitoring).

## Custom Format Template

Specify the decision supported and a brevity target (`Short < 50 lines`, `Medium < 100 lines`, `Comprehensive`).

```markdown
Explore [specific goal/question].
**Context:** [1–2 sentences on why this matters]

Return a discovery report with:
1. **[Section Name]:** [data points + format: table/list/code/prose]
2. **[Section Name]:** [what to capture and how to present it]
3. **Confidence & Gaps:** Confidence [H/M/L], unclear areas, assumptions

Format: Markdown with `file:line` refs; prioritize [actionable/concise/comprehensive]; code examples [Yes/No, count].
Brevity: [Short < 50 / Medium < 100 / Comprehensive].
```

## Example Prompts

- **Build pipeline** (`Medium`): stages + script locations + I/O; artifact outputs; env vars; common failure points; slow/redundant stages.
- **Test infra** (`Medium`): categories + paths; runners/configs; fixtures/mocks; coverage tooling; CI integration; slow/flaky/missing tests.
- **Perf profiling entry points** (`Short`): existing profiling hooks; critical paths; known slow DB/API/IO ops; past perf history; monitoring integration.
- **Security boundaries** (`Medium`): trust boundaries; input validation; auth points; authz checks; sensitive data/PII flow; known vulnerabilities/TODOs.

## Best Practices

- **Do:** Be specific ("list schema files", not "data stuff"), request tables/lists, set brevity targets, require confidence/gaps/assumptions, require `file:line` refs.
- **Don't:** Be vague, ask for everything, omit format guidance, forget edge cases/gotchas, skip verification/test hooks.
- **Compose templates:** Mix elements as needed (e.g., Logic Bubble + API Surface + Security Boundaries for auth).

## Output Validation Checklist

- [ ] Requested sections present
- [ ] `file:line` refs on claims
- [ ] Confidence level stated
- [ ] Gaps/assumptions acknowledged
- [ ] Length matches brevity target
- [ ] Actionable next steps clear

For novel domains, run a broad first pass, identify gaps, then run a focused second pass.
