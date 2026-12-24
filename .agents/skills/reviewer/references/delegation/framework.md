# Review Delegation Framework

Decide when to review directly vs delegate to independent agents/workers.

## Core Principles

1. Single-perspective technical reviews may run directly (non-author only) using sub-reviewer refs.
2. Multi-perspective reviews delegate to isolated reviewers with distinct personas to prevent bias contamination.
3. Audit reviews use the strongest available independent reviewer.
4. Specialized aspect reviews delegate to domain-specific reviewers when available (debug, architect, security, performance, browser QA).

## Decision Tree

### Phase/exposure preflight
Carry the Gate 3 contract into every delegated prompt: declared phase (prototype, MVP/first real users, production, or explicitly unknown), exposure, core real-user outcomes/non-goals, and known obligations. If absent, request it; never infer prototype or production. Specialist personas are advisory lenses—they cannot expand scope, waive declared obligations, or import production defaults. A multi-persona panel is not mandatory.

```
Review request received
├─ Did I author/edit the artifacts? → YES: MUST delegate ALL reviews
├─ Is this an AUDIT review? → YES: MUST delegate (strongest independent reviewer)
├─ Multiple perspectives/hats needed (PO/PM/SRE/user/stakeholder)? → YES: MUST delegate per persona
├─ Specialized domain (perf, a11y, security threat model)? → YES: Prefer specialized reviewer
├─ Live browser evidence or test materialization? → YES: Delegate to browser-capable / QA reviewer
├─ Pure technical review (not author)? → YES: Direct + sub-reviewer refs
└─ Mixed (technical + stakeholder)? → Split: direct technical + delegate stakeholder
```

## When to Delegate

### MUST Delegate
| Scenario | Reason | Requirement |
|---|---|---|
| Main agent is author | Confirmation bias invalidates self-review | Independent reviewer matching review type |
| Audit review | Requires unbiased judgment | Strongest available independent reviewer |
| Multi-hat review | Single context contaminates viewpoints | One reviewer per perspective with persona isolation |
| Pre-mortem / Red team | Must try to break, not defend | Adversarial agent without implementation context |
| Stakeholder acceptance | Domain framing separate from code | General agent with stakeholder persona prompt |

### Should Delegate (When Available)
| Scenario | Preferred Reviewer |
|---|---|
| Security threat modeling | Security-specialized agent, else high-capability general |
| Performance analysis | Performance/debug agent |
| Accessibility audit | Accessibility-specialized or general with WCAG persona |
| Browser automation | Browser-capable agent / automation workflow |
| QA suite materialization | Code-oriented or QA-architect reviewer |
| Architecture review | Architect agent, else high-capability general |
| Ops/SRE perspective | SRE/ops agent, else general with ops persona |

### Can Handle Directly (ONLY if NOT the author)
Load the matching file in `references/sub-reviewers/`: `code-quality.md`, `design-rigor.md`, `edge-case-hunter.md`, `security.md`, `adversarial.md`, `editorial.md`, or `black-box-qa.md` (heuristic frontend QA when live browser evidence is not yet required). Quick review: single lens, <200 lines.

## Detecting Available Independent Reviewers

Select a currently exposed route using task-relevant capability and access evidence—not fixed model names or tiers. Role labels ("senior", "architect", "specialist") do not prove competence; verify findings against source evidence.
- **Intelligence indicators** (audits): reasoning/analysis capability descriptions.
- **Specialized agents**: matching terms (debug/root cause, architecture, security/threat model, performance/profiling, browser/playwright/e2e/a11y).
- **General agents**: support persona prompts / stakeholder isolation.

**If no independent reviewers exist:**
- Non-author: fall back to direct review with explicit bias warnings. For audit or browser-evidence requests, downgrade to heuristic/provisional and mark unmet live-evidence claims `UNVERIFIED`.
- Author: do **not** self-review; stop and recommend human or later delegated review.

## Delegation Prompt Patterns

Apply [source-first, two-way review](../core-review.md): send original requirements, authorized artifacts and raw observations first; get a brief provisional verdict before sending the author's explanation for reconciliation. Keep both stages in the same session where supported, or carry the provisional verdict explicitly and disclose any fresh-context limitation. Never defer essential requirements, safety constraints or raw evidence.

### Pattern 1: Audit Review
```
Perform an independent audit review of [artifact].
You are a senior auditor with no prior context:
1. Verify compliance with [standards/requirements]
2. Identify gaps, risks, and non-conformance
3. Challenge assumptions without defending them
4. Provide independent judgment
Do NOT assume author decisions are correct or accept "best practices" without evidence.
Apply the protocol from the supplied contract; use full adversarial protocol only when required or escalated by a Never Defer blocker.
Return findings with severity: CRITICAL / HIGH / MEDIUM / LOW.
```

### Pattern 2: Multi-Perspective (Stakeholder Panel)
Assign a separate reviewer per selected perspective using [personas.md](personas.md) (e.g., [Product Owner](personas.md#product-owner-po), [SRE](personas.md#site-reliability-engineer-sre), [Security Analyst](personas.md#security-analyst)).

### Pattern 3: Specialized Domain Review
- Browser QA: [QA Automation Auditor](personas.md#qa-automation-auditor) — journeys, repro, screenshots/traces, viewport/browser evidence, regression candidates.
- Regression suite: [Regression Suite Architect](personas.md#regression-suite-architect) — durable tests vs exploratory, smallest suite, CI tier.
- Performance: [Performance Engineer](personas.md#performance-engineer) — bottlenecks (`file:line`), impact at declared workload (else mark unknown).
- Accessibility: [Accessibility Specialist](personas.md#accessibility-specialist) — WCAG 2.1 AA criteria, user impacts, remediation effort.

## Synthesis Protocol

1. Aggregate by severity: `CRITICAL → HIGH → MEDIUM → LOW`.
2. Identify conflicts between perspectives (valuable signal).
3. Highlight trade-offs (e.g., security vs usability).
4. Prioritize by severity + feasibility + business impact.
5. Present findings first, then conflicts/trade-offs, then prioritized recommendations.
6. Carry declared phase/exposure into synthesis; mark phase-dependent findings `UNVERIFIED` when contract inputs are missing.

**Format:** Critical Findings → High Priority → Medium Priority → Perspective Conflicts → Recommendations (each with source perspective and `file:line`).

## Examples
See [delegation-scenarios.md](../examples/delegation-scenarios.md).
