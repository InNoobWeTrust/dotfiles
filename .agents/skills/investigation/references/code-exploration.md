# Code exploration

Apply the [exploration principles](exploration-principles.md#exploration) to a bounded, read-only question. Use available LSP symbols/definitions/references first for structural questions, checking which methods the workspace supports before tracing symbols or callers. Use path and literal searches for configuration or messages. Read the owning source and relevant consumers to confirm the result. Avoid rename, format, tool installation or repository edits during exploration. See [quick exploration tools](quick-exploration-tools.md) for command examples and LSP-first tool selection.

If the answer is clear, return its location and supporting evidence. For an architecture, dependency or change-placement question, follow [structural tracing](structural-tracing.md) through the relevant imports, manifests and runtime wiring. Use headers and dependency notes as leads and confirm their claims in current source. If a larger exploration can be delegated within authority, pass the question, strategy, permitted sources and report template to a worker. The [scenarios](quick-vs-delegate-scenarios.md) illustrate this choice.

## Report templates (pick one)

Use the matching [navigation strategy](navigation-strategies.md) and report only what the question requires.

| Requested evidence | Method or report |
|---|---|
| Entry point, output and affected code for a bug or feature | Strategy 1, [logic bubble](../assets/logic-bubble-report.md) |
| How the system works | Strategy 2, [architecture map](../assets/architecture-map-report.md) |
| Comparable feature and how it is registered | Strategy 3, [existing implementation pattern](../assets/clone-pattern-report.md) |
| Migration impact and module dependencies | Strategy 4, [dependency audit](../assets/dependency-audit-report.md) |
| Integration points | [API surface](../assets/api-surface-report.md) |
| Configuration change | [Configuration schema](../assets/config-schema-report.md) |
| A question outside these formats | [Custom report](../assets/custom-report-guide.md) |

Stop when the question is answered with file and symbol or line evidence, or when the remaining gaps exceed scope. For system understanding, include the wiring diagram, read path, write path and registration edges. Mark missing evidence `NOT FOUND` with the sources inspected and report the map's incomplete coverage.
