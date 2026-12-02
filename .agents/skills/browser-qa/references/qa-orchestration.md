# QA orchestration

Choose the smallest workflow that produces the requested result. A review of a PR, screenshot, acceptance criterion or QA plan can finish with a user-visible risk or a request for live evidence. A direct repro or page operation belongs to [Interaction](../SKILL.md#interaction). Use QA orchestration to grade a flow against explicit expectations, design reusable scenarios, or communicate recorded outcomes.

## Load paths by intent

| Requested result | Start here |
|---|---|
| Runnable QA with a missing input file or unclear scope | [Groom the request](audit-request-grooming.md). Obtain the human QA owner's approval of an auditable input file before execution. A risk note alone leaves the scope open. |
| Spot check of a named flow | Use the approved scope and [audit protocol](browser-audit-protocol.md) for the run card and evidence. Keep the check bounded to that flow. |
| Structured audit or release smoke | Follow the [audit protocol](browser-audit-protocol.md). Use the [run cookbook](browser-run-cookbook.md) for startup, fixtures, auth, artifact storage or teardown. |
| Reusable scenario design | Use the [scenario schema](scenario-schema.md) for steps, assertions, evidence and prerequisites. |
| Plan durable E2E, accessibility, responsive, visual or performance checks | Map agreed scenarios with the [materializer contract](materializer-contract.md). Planning can use existing inputs without opening a browser or generating tests. Generate or regenerate only within separately authorized implementation scope. |
| Report existing findings or plan a stakeholder deliverable | Start from the agreed audience and available evidence. For mixed, business or release-owner readers, or an explicit Excel, PDF or HTML request, use the [stakeholder report pack](stakeholder-report-pack.md). Deliver the projections after the canonical machine record exists and the disclosure, provenance and count checks pass. |
| Assess QA maturity | Use the [benchmark rubric](benchmark-rubric.md). Score core readiness out of 18. Score the additional 3 points only for non-dev delivery in scope. |

For each executed scenario, record pass, fail or unverified with evidence grade, observed browser and viewport, artifacts and blockers. Use [shared browser controls](terminal-browser.md) for the authorized steps. Preserve the requested evidence contract, including specialist collectors when required.

Keep YAML and engineering Markdown canonical. An engineering-only run with no requested pack ends with the engineering summary and omits the Stakeholder Pack section. For requested PDF narratives, compile the final Typst source and inspect the PDF. If compilation is unavailable, report the build as blocked.
