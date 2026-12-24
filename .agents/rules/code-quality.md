---
description: "Reuse-first stack/review score, structure-first limits, test-flight->lock->cleanup, and real-first testing."
globs: "*"
alwaysApply: false
trigger: model_decision
---

# Implementation Baseline

- **Reuse first:** Require human-approved stack + exception receipt before design/code. Reuse repo, stdlib/platform, and established tools ([Terminal Trove](https://terminaltrove.com/list/)) first; justify exceptions with unmet needs. No implied install/network permission.
- **Reuse review:** Trace changed capabilities to actual approved calls/evidence. Flag **every** library-free unit to the user even if approved; report **maintainability—reuse policy score**: `max(0, 10 - distinct library-free capabilities)` with floor. Unapproved custom code **FAILS** despite green tests; preexisting code without receipts = approval unknown ([reuse audit](../skills/reviewer/references/reuse-review.md)).
- **Structure first:** Root docs/linters govern; else feature-first, forward-only layers, functional core/imperative shell, banned bucket names, baseline+ratchet limits, ≤400-LOC steps. Settle structure plan before new boundaries. Keep [file nav](../skills/code-craft/references/file-navigation.md) and [module READMEs](../skills/technical-communication/references/progressive-disclosure.md#human-facing-code-module-documentation-modulereadmemd) current ([structure](../skills/code-craft/references/structure-standard.md)).
- **Behavior first:** Map changes to owning README/spec first; visible changes follow [Product change planning](../skills/team-operating-model/references/phased-delivery.md#product-change-planning) before code/tests ([acceptance](../skills/code-craft/references/testing.md#behavior-and-acceptance)).
- **Test flight → lock → cleanup:** Narrow scope never waives limits. After lock, add lock checks + separate maintainability assessment; **in-footprint structural findings = mandatory cleanup** (≤400-LOC steps, gates + locks green). Optional awaits approval; outside debt uses ratcheted batches; never worsen touched files ([cleanup](../skills/code-craft/references/cleanup-pass.md)).
- **Intent & glossary:** Check consumers before patching; no shims for accidental behavior ([intent fit](../skills/code-craft/references/code-intent-fit.md)). Match door reversibility; guard proxy gaming; reconcile links; use owning `docs/` glossary/ontology.
- **Real-first tests:** Retain new scenarios only with contract, invariant/journey, and missed regression in the [test map](../skills/code-craft/references/testing.md#readme-test-map). Mock **only** uncontrolled external services (citing contract). Unavailable owned components = `UNVERIFIED`. Expected values from requirements, never code ([real-first](../skills/code-craft/references/testing.md#real-first-execution)). Never delete, weaken, or bypass existing suites/gates without explicit approval.
- **Scientific ideation:** Exempt from roadmaps/TDD/modularity; glossary, ontology, sources, guardrails, safety, integrity still apply.
