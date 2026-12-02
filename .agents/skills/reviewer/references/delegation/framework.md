# Review Delegation Framework

This guide helps you decide when to perform reviews directly vs when to delegate to independent agents/workers for multi-perspective or specialized analysis.

## Core Principles

1. **Single-perspective technical reviews** can be performed by the main agent using sub-reviewer references
2. **Multi-perspective reviews** should delegate to isolated reviewers with distinct personas to avoid bias contamination
3. **Audit reviews** must use the strongest available independent reviewer (check reviewer descriptions for capability indicators)
4. **Specialized aspect reviews** should delegate to domain-specific reviewers when available (debug, architect, security-specialist, browser-automation QA, etc.)

---

## Decision Tree

### Phase/exposure preflight (before any pattern)

Carry the Gate 3 contract into every delegated review prompt: declared phase (prototype, MVP/first real users, production, or explicitly unknown), exposure, core real-user outcomes/non-goals, and known obligations. If absent, request it; do not infer prototype or production. A specialist persona is an advisory lens, not an accountable role; it cannot expand scope, waive a declared obligation, or import a production default. Use only patterns warranted by the contract; a multi-persona panel is not mandatory. For a genuine scope-versus-risk trade-off, an available decision-support capability or one bounded PO/PM/QA lens may advise; absence is not a blocker.

```
Review request received
│
├─ Did I (main agent) just create/edit the artifacts being reviewed?
│  └─ YES → MUST delegate to independent reviewers for ALL reviews
│           (Author cannot objectively review own work — confirmation bias)
│           (Proceed to delegation selection below)
│
├─ Is this an AUDIT review?
│  └─ YES → MUST delegate to the strongest available independent reviewer
│           (Audit requires independent, unbiased judgment)
│
├─ Does it need MULTIPLE PERSPECTIVES/HATS?
│  (PO, PM, stakeholder, domain expert, end-user, ops, etc.)
│  └─ YES → MUST delegate with persona prompts
│           (Main context would bias all perspectives)
│
├─ Does it need SPECIALIZED DOMAIN KNOWLEDGE?
│  (Performance analysis, accessibility, security-specific threat modeling, browser QA)
│  └─ YES → Prefer delegation to a specialized reviewer if available
│           (Check the environment for: debug, architect, security, performance, browser reviewers)
│
├─ Does it need LIVE BROWSER EVIDENCE OR TEST MATERIALIZATION?
│  (Runnable app, E2E proof, accessibility smoke, regression suite generation)
│  └─ YES → Delegate to a browser-capable reviewer or QA suite architect
│           (Use QA personas; reviewer should not own the execution workflow itself)
│
├─ Is it PURE TECHNICAL REVIEW?
│  (Code quality, design patterns, edge cases, security vectors)
│  └─ YES → Main agent can handle using sub-reviewer references
│           (Single technical perspective, no persona needed)
│           (ONLY if main agent did NOT create the artifacts)
│
└─ Is it MIXED?
   (Technical + stakeholder perspectives)
   └─ SPLIT: Technical review (main agent if not author), 
             then delegate stakeholder perspectives
```

---

## When to Delegate

### ✅ MUST Delegate

| Scenario | Reason | Subagent Requirements |
|----------|--------|----------------------|
| **Main agent is author** | Cannot objectively review own work; confirmation bias makes self-review ineffective | Any suitable independent reviewer; choose based on review type (technical/audit/multi-perspective) |
| **Audit review** | Requires independent, unbiased judgment; main agent context creates confirmation bias | Strongest available reviewer; check descriptions for reasoning/analysis capability |
| **Multi-hat review** | Each perspective needs distinct context/persona; single-context review contaminates all viewpoints | One delegated reviewer per perspective OR one general reviewer with explicit persona isolation |
| **Pre-mortem / Red team** | Adversarial thinking requires genuine attempt to break, not defend | General or specialized adversarial agent; must not have implementation context |
| **Stakeholder acceptance** | Product Owner, PM, business analyst perspectives need domain context separate from technical | General agent with stakeholder persona prompt |

### ⚠️ Should Delegate (When Available)

| Scenario | Reason | Preferred Subagent |
|----------|--------|-------------------|
| **Security threat modeling** | Deep security expertise, current CVE/attack pattern knowledge | Security-specialized agent if available, else general with high intelligence |
| **Performance analysis** | Profiling, bottleneck detection, optimization patterns | Performance/debug agent if available |
| **Accessibility audit** | WCAG compliance, assistive technology considerations | Accessibility-specialized agent or general with explicit persona |
| **Browser automation** | Live user-journey proof, screenshots, traces, viewport/browser matrix | Browser-capable agent or automation workflow |
| **QA suite materialization** | Turning journeys into durable regression tests | Code-oriented or QA-architect reviewer with explicit regression scope |
| **Architecture review** | System design patterns, trade-off analysis at scale | Architect agent if available, else general with high intelligence |
| **Ops/SRE perspective** | Operational concerns, observability, failure modes | SRE/ops agent if available, else general with ops persona |

### ✅ Can Handle Directly (ONLY if main agent is NOT the author)

| Scenario | Approach |
|----------|----------|
| **Code quality review** | Load `references/sub-reviewers/code-quality.md`, apply SOLID/smells |
| **Design rigor check** | Load `references/sub-reviewers/design-rigor.md`, verify investigation process |
| **Edge case hunting** | Load `references/sub-reviewers/edge-case-hunter.md`, trace control flows |
| **Security vector scan** | Load `references/sub-reviewers/security.md`, check auth/injection/secrets |
| **Adversarial challenge** | Load `references/sub-reviewers/adversarial.md`, debate decisions |
| **Editorial review** | Load `references/sub-reviewers/editorial.md`, check prose clarity |
| **Quick review** | Single sub-reviewer, artifact <200 lines |
| **Routine PR review** | Code + tests, standard patterns, no novel architecture |
| **Heuristic frontend QA** | Load `references/sub-reviewers/black-box-qa.md` when runnable browser evidence is not required yet |

**Critical rule**: If you (main agent) created or edited the artifacts, you MUST delegate to an independent reviewer. Author self-review is ineffective due to confirmation bias.

---

## Detecting Available Independent Reviewers

**Environment-agnostic approach**: Most execution environments provide capability information for delegated reviewers/workers. Look for:

### Intelligence Indicators (for audit reviews)
- Select a currently exposed route using task-relevant capability and access evidence, not fixed model names or tiers.
- Capability descriptions such as "advanced reasoning" or "expert analysis" are selection hints, not proof of expertise or availability.
- Role descriptions such as "senior", "architect", or "specialist" do not establish competence; verify findings against source evidence.

### Specialized Agents (for domain-specific reviews)
- **Debug/Investigation**: descriptions mentioning "debug", "troubleshoot", "root cause", "systematic investigation"
- **Architecture**: descriptions mentioning "system design", "architecture", "design patterns", "trade-off analysis"
- **Security**: descriptions mentioning "security", "threat modeling", "vulnerability", "penetration testing"
- **Performance**: descriptions mentioning "performance", "optimization", "profiling", "bottleneck"
- **Browser / QA**: descriptions mentioning "browser", "automation", "playwright", "e2e", "accessibility", "lighthouse"

### General Agents (for persona-based reviews)
- **General-purpose**: descriptions mentioning "general", "multi-purpose", "flexible", "broad capability"
- Check if they support: persona prompts, role-playing, stakeholder simulation

**If no suitable independent reviewers exist**: Fallback to main agent review with explicit bias warnings in output **only when the main agent is not the author**. If the main agent authored the artifact, do not fall back to self-review; stop and recommend human or later delegated review instead. If the original request was an audit or browser-evidence request, downgrade the result to heuristic / provisional review and mark any unmet live-evidence claims as `UNVERIFIED`.

---

## Delegation Prompt Patterns

For each pattern, apply [source-first, two-way review](../core-review.md): first send the original requirements, authorized artifacts and necessary raw observations; obtain a brief provisional verdict before sending the author's explanation for reconciliation. Keep both stages in the same reviewer session where supported. Otherwise carry the provisional verdict explicitly to the continuation and disclose any fresh-context limitation; if separation is impossible or the narrative was already exposed, report that limitation rather than claiming blinding. Never defer essential requirements, safety constraints or raw evidence.

### Pattern 1: Audit Review

```
Perform an independent audit review of [artifact].

You are a senior auditor with no prior context. Your role is to:
1. Verify compliance with [standards/requirements]
2. Identify gaps, risks, and non-conformance
3. Challenge assumptions without defending them
4. Provide independent judgment

Do NOT assume the author's decisions are correct.
Do NOT accept "best practices" without evidence.

Apply the review protocol declared in the supplied contract; use the full adversarial protocol only when the contract requires it or an evidenced Never Defer blocker justifies escalation.
Return findings with severity: CRITICAL / HIGH / MEDIUM / LOW.
```

### Pattern 2: Multi-Perspective (Stakeholder Panel)

Assign a separate reviewer to each selected perspective. Use the role's prompt and output format from [stakeholder and domain personas](personas.md). For example:

- [Product owner](personas.md#product-owner-po) reports acceptance gaps, user impact and an advisory verdict.
- [SRE](personas.md#site-reliability-engineer-sre) reports risks and mitigations against the declared workload, failure model and operational obligations.
- [Security analyst](personas.md#security-analyst) reports severity, supporting evidence, exploitability and mitigations.

### Pattern 3: Specialized Domain Review

Select the prompt for the evidence needed:

| Review | Prompt and expected evidence |
|---|---|
| Browser QA | [QA automation auditor](personas.md#qa-automation-auditor). Return journey outcomes, reproducibility, screenshots/traces and browser/viewport evidence. Include stable regression candidates. |
| Regression-suite materialization | [Regression suite architect](personas.md#regression-suite-architect). Distinguish durable tests from exploratory cases and give the smallest suite and CI tier for each. |
| Performance | [Performance engineer](personas.md#performance-engineer). Locate bottlenecks with file and line evidence. Rank improvements by impact at the declared workload. If the workload is unknown, give current observed or estimated behavior. |
| Accessibility | [Accessibility specialist](personas.md#accessibility-specialist). Identify WCAG 2.1 AA criteria, user impacts and remediation effort. |

---

## Synthesis Protocol (After Delegation)

When you receive findings from multiple delegated reviewers:

1. **Aggregate by severity**: CRITICAL → HIGH → MEDIUM → LOW
2. **Identify conflicts**: Where perspectives disagree (this is valuable signal)
3. **Highlight trade-offs**: Where one perspective's fix harms another (e.g., security vs usability)
4. **Prioritize**: Combine severity + feasibility + business impact
5. **Present**: Findings first, then analysis, then recommendations
6. Carry the declared phase/exposure into synthesis; a specialist's default depth cannot expand the contract. Mark phase-dependent findings `UNVERIFIED` when the contract lacks the needed input.

**Format:**
```markdown
## Critical Findings (Address Immediately)
[List with source perspective and file:line refs]

## High Priority (Address Before Merge)
[List with source perspective]

## Medium Priority (Address in Follow-up)
[List with source perspective]

## Perspective Conflicts
[Where PO, SRE, Security disagree — trade-off decisions needed]

## Recommendations
[Prioritized action items]
```

---

## Examples

See `references/examples/delegation-scenarios.md` for worked examples showing:
1. Audit review delegation (independent judgment required)
2. Multi-stakeholder review (PO + SRE + Security)
3. Specialized domain review (performance + accessibility)
4. Single-agent technical review (code quality, no delegation needed)
5. Mixed approach (technical direct, stakeholder delegated)
