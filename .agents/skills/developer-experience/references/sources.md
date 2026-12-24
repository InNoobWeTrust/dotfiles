---
metadata:
  sources-inspected: "2026-10-23"
  validation-history: |-
    No applications were modified or benchmarked to prove this guide effective.
    Source walkthroughs are not executed recovery/performance evidence.
    DVC pages were unavailable; no DVC-specific advice is included.
  maintenance-review: "After 1–2 real uses, retain/revise/remove prototype guidance from observed outcomes."
---

# Sources, Conditional Judgments, and Limits

Synthesis across configuration, structure, reproducibility, and developer-workflow sources (challenged independently); sources do not prescribe this exact workflow or guarantee benefits.

## Developer workflow & effectiveness
- [DevEx: What Actually Drives Productivity (CACM)](https://cacm.acm.org/practice/devex-what-actually-drives-productivity/) — feedback loops, cognitive load, flow state.
- [Developer Effectiveness (Martin Fowler)](https://martinfowler.com/articles/developer-effectiveness.html) — practitioner framework for friction/feedback.
- [DORA documentation quality](https://dora.dev/capabilities/documentation-quality/) & [capabilities](https://dora.dev/capabilities/) — delivery-context associations, not causal proof for a specific template/runner.
- [Google Engineering Practices](https://google.github.io/eng-practices/review/) — discoverable shared expectations.

*Judgment:* task → friction → bounded slice → verification. Evidence is mostly human/org-scale; agent-specific gains are unmeasured.

## Configuration & invocation
- [Pydantic Settings](https://docs.pydantic.dev/latest/concepts/pydantic_settings/) — framework-specific typed settings/sources; source debugging can leak secrets.
- [JSON Schema metadata](https://json-schema.org/understanding-json-schema/reference/metadata) — `default`/`examples` are annotations, not automatic runtime application.
- [CLI Guidelines](https://clig.dev/) — help, output, errors, non-TTY, secret warnings; recommended precedence ≠ every loader's actual contract.
- [just manual](https://just.systems/man/en/) — command runner, not build engine.
- [Twelve-Factor Config](https://12factor.net/config) — deploy-varying env config; apply project threat model to leakage risks.

*Judgment:* one authoritative declaration, validated templates, runtime default parity checks.

## Comprehension & structure
- [C4 diagrams](https://c4model.com/diagrams), [dynamic](https://c4model.com/diagrams/dynamic), [code](https://c4model.com/diagrams/code) — static structure ≠ runtime collaboration.
- [Nx explore-graph](https://nx.dev/docs/features/explore-graph) — focused/grouped graphs; may miss runtime edges/internals.
- [ArchUnit](https://www.archunit.org/userguide/html/000_Index.html) & [dependency-cruiser case](https://xebia.com/blog/taking-frontend-architecture-serious-with-dependency-cruiser) — structural signals, not domain SRP proof or universal thresholds.

*Judgment:* focused, labeled views with explicit freshness and evidence type.

## Diagnostics & reproducibility
- [OpenTelemetry signals](https://opentelemetry.io/docs/concepts/signals/) & [baggage](https://opentelemetry.io/docs/concepts/signals/baggage/) — optional signals; baggage can leak sensitive data across headers.
- [Reproducible Builds](https://reproducible-builds.org/docs/) — build input/env variance; does not prove generic app replay.
- [PyTorch randomness](https://docs.pytorch.org/docs/2.14/notes/randomness.html) — runtime/platform nondeterminism limits.
- [Temporal Workflow Execution](https://docs.temporal.io/workflow-execution) — product-specific replay semantics; do not generalize to ordinary scripts.

*Judgment:* separate rerun/resume/replay/cache/rollback; test fresh-process restore and external effects. Future uses must verify their own tools, versions, defaults, edges, and side effects.
