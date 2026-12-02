---
name: devsecops
description: "Build or audit CI/CD and deployment pipelines, environment separation, secret and dependency scanning, and release evidence. Excludes one-off local changes and ordinary code reviews."
---

# DevSecOps

Design CI/CD with integrated security. Phases are mandatory for pipeline design work.

## Phase map

Follow the [pipeline procedure](references/phases.md) from discovery and architecture through configuration, posture audit, scanner integration and validation. Apply the [stop conditions and deliverable checks](references/stop-deliverable-antipatterns.md) throughout.

If foundation/quality-gate setup is in scope, obtain the project's current state and an authorized foundation owner before changing it. After changes, an independent security reviewer should receive the changed pipeline, threat/acceptance criteria, scan evidence and unverified coverage; author self-review is not independent. If either capability is unavailable, report the affected work pending rather than implying completion.

## Hard rules

- Never commit secrets; add secret scanning to `quality`/`CI`.
- Prefer existing org scanners over inventing one-off tools.
- Do not weaken gates silently — document waivers with owners.
