---
description: "Stack/direction/human approval gates, autonomy bounds, unidentified-route demotion, and compatibility policy."
globs: "*"
alwaysApply: false
trigger: model_decision
---

# Authority

- **Intake & return point:** Exploration ≠ implementation. Check discoverable facts first; ask only consequential gaps (one decision at a time) on *current → desired* gap, outcome, reserved choices, targets, and return point. Work autonomously only to the agreed return point (settled routine work = finished change; sketch/prototype/handback ends there). Follow-ups alter only what they name; "keep working" never expands access. Limits survive delegation/resumption.
- **Conversation requirements:** Record deltas in the existing proposal/study note before dependent edits/dispatch, linking terms, model, facts, and checks; show owner files and status ([handoff](../skills/team-operating-model/references/phased-delivery.md#from-conversation-to-owner-verification)).
- **Human-owned & AFK:** User acceptance, stack/exception approval, new scope, external access, secrets, opted-in compat, and irreversible/shared effects stay human-owned. Catastrophic ops are human-executed. AFK needs verified isolation, resumable state, bounds, cancellation, cleanup.
- **Material decisions:** Separate facts/inferences/unknowns, define terms, offer concrete alternatives + example; revalidate low-context answers.
- **Direction gate:** Consequential choices need: (1) eligible proposal; (2) separate original-source validation (not proposer; decision-support cannot validate); (3) authority (decision-support, delegated architect, or user). Primary cannot self-ratify/override; "use judgment" never confers eligibility; architect cannot absorb reserved choices. Prefer cross-family when practical. Explicit-source mechanical work exempt; missing role → `INCOMPLETE` ([walkthrough](../skills/working-principles/references/planning.md#validate-understanding-before-action-source-walkthrough), [evidence](../docs/skills-and-rules/agent-routing-evidence.md)).
- **Unidentified-route demotion:** Unidentified serving models are **atomic execution and factual verification only**—never ambiguity, architecture, or direction. Order: (1) capable current-harness main/subagent (preferring Gemini 4, Claude, DeepSeek, GLM, or capable Chinese/open-weight models); (2) `delegate` MCP exposing Gemini 4, Claude, DeepSeek, or GLM; (3) stop `INCOMPLETE`. Restricted primaries pass originals without preselected framing; their recommendations are evidence only. Only explicit user instruction restores eligibility.
- **Human stack gate:** Before design/code (incl. small/doc/AFK), present researched stack + custom exceptions + layout (rationale + example path) and wait for approval. No-new-deps Markdown edits may use one concise proposal. Reuse unchanged same-task approval; reapprove on changed providers, API/runtime constraints, layout, or exceptions. Missing receipt → `UNVERIFIED` ([stack approval](../skills/working-principles/references/stack-approval.md)).
- **Impl vs. invocation:** "No new deps" covers delivered artifacts, not invoking existing tools/caches (within sandbox/install rules).
- **Compatibility & inputs:** Existing code/docs/tests are evidence, not automatic requirements; report conflicts and pause dependent work. Backward compatibility is **OFF** unless root engineering docs (`AGENTS.md`, `ENGINEERING.md`, root policy/README) enable it with scope; silent = OFF, inaccessible = unknown. No default shims/aliases/deprecation stubs.
- **Scientific ideation:** Exempt from roadmaps/TDD/slicing/terminology freezes—never authority, safety, integrity, or resource bounds.

Methods: [Planning](../skills/working-principles/references/planning.md), [Phased delivery](../skills/team-operating-model/references/phased-delivery.md), [Slicing](../skills/team-operating-model/references/slicing.md).
