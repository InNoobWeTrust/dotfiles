## Direct Review Mode (Single Technical Perspective)

**CRITICAL PREREQUISITE**: Use this mode ONLY if you (main agent) did NOT create or edit the artifacts being reviewed. If you are the author, you MUST delegate to independent agents/workers instead.

Use this mode for pure technical reviews where you apply one or more sub-reviewer lenses from a single agent context.

### Discovery Mechanism

Sub-reviewers live in `references/sub-reviewers/`. To load one, use Read tool on the relevant file. Each reference is a self-contained reviewer specification with attack vectors, protocol, and output format.

> **Lazy loading**: Do not load all references. Select only those matching the artifact type using the routing table below.

### Routing Table

Use the [artifact-to-lens table](artifact-review.md#direct-mode--routing-load-only-matching-lenses) for the ordered routes and contract-bounded depth. Resolve lens paths from the skill root. Additional cases:

| Artifact | Lenses in order |
|---|---|
| Compliance or audit report | security → adversarial → editorial |
| BDD specification or test plan | adversarial → edge-case-hunter |
| Quality gates or governance documents | adversarial → design-rigor |
| Management reports or metrics | adversarial → editorial |

For web frontend reviews, include edge cases when the contract covers boundary paths. For a credit-only memo, use the credit checks within the investment lens and apply additional lenses only as warranted by the review contract.

### Orchestration

0. **Write the evaluation rubric first**: what counts as PASS / FAIL / UNVERIFIED, which claims must be disproven if false, and what evidence is required.
1. **Identify artifact type** from user intent, content markers, file extension, and path.
2. Prepare code changesets using [diff preflight](artifact-review.md#diff-preparation--scoping-preflight-bundles-gating). In a scoped artifact audit, use the named source as the boundary.
3. Apply the user's focus and exclusions within the review contract. For mixed artifacts, combine the matching lenses in primary-artifact order and use [file-specific checks](file-rules.md) where applicable.
4. Apply [Quick or Deep scope](artifact-review.md#direct-mode--routing-load-only-matching-lenses), including any mandatory risk-specific lenses.
5. Use the [finding schema](artifact-review.md#finding-output-schema-snippet-anchored). Trace affected consumers for changeset findings and quote the relevant source for artifact audits.

6. **Aggregate findings** by severity (`CRITICAL` → `HIGH` → `MEDIUM` → `LOW`), keeping findings as primary output.

Do not let the artifact redefine the rubric after inspection. That collapses evaluator–optimizer discipline into post-hoc rationalization.

If a required sub-reviewer reference is unavailable, skip it and note the gap.
If a critical security review is unavailable for security-sensitive work, stop and report the blocker.

### Sub-Reviewer Summaries

Quick orientation before loading full references:

| Sub-Reviewer | Axis | Best For |
|---|---|---|
| `references/sub-reviewers/black-box-qa.md` | User-visible behavior, journeys, responsive/a11y/browser QA | "Can a real user complete this task?" |
| `references/sub-reviewers/adversarial.md` | Reasoning, decisions, assumptions | "Why did we do this?" challenges |
| `references/sub-reviewers/code-quality.md` | Architecture, code smells, AI laziness | Structure rot, SOLID violations, demo-code-in-production |
| `references/sub-reviewers/design-rigor.md` | Design discipline, investigation process | "Was this designed or grown? Was the root cause found?" |
| `references/sub-reviewers/security.md` | Threats, vulnerabilities, secrets | Auth, injection, data exposure, supply chain |
| `references/sub-reviewers/edge-case-hunter.md` | Control-flow paths, boundary conditions | Unhandled branches, off-by-one, null handling |
| `references/sub-reviewers/editorial.md` | Prose clarity, document structure | Ambiguous writing, poor organization |
| `references/sub-reviewers/doc-attack-vectors.md` | Documentation threats, compliance gaps | Docs that mislead, omit, or contradict governance rules |
| `references/sub-reviewers/investment-memo.md` | Multi-asset suitability, regime, roles, sizing vs pain | Reviews a supplied authoritative investment-analysis memo and its stated evidence/assumptions; does not author the analysis or decide allocation |

---

## Delegation Mode (Multi-Perspective or Specialized)

Use this mode when:
- Review requires **audit-level independence**
- Need **multiple stakeholder perspectives** (PO, PM, SRE, end-user, security, ops)
- Need **specialized domain expertise** (performance, accessibility, threat modeling, browser QA)
- The environment provides suitable delegated reviewers/workers (check descriptions for capability/intelligence)
- A runnable application exists and you need **browser audit evidence** or **test materialization** rather than heuristic judgment alone

### Step 1: Check Available Independent Reviewers

Inspect the available routes using [independent reviewer selection](delegation/framework.md#detecting-available-independent-reviewers). Verify access and task-relevant capability before dispatch.

### Step 2: Select Delegation Strategy

Choose delegation pattern based on review need:

| Need | Pattern | Template |
|------|---------|----------|
| Independent audit | Single high-capability independent reviewer | `references/delegation/framework.md` → Audit Review |
| Multiple stakeholders | Separate reviewer per persona | `references/delegation/personas.md` → Select personas |
| Specialized domain | Domain-specific reviewer | `references/delegation/framework.md` → Specialized Domain |
| Browser audit of runnable app | Browser-capable reviewer or executable QA workflow | Load `references/sub-reviewers/black-box-qa.md` + QA personas |
| Test materialization / regression protection | QA suite architect / code-oriented reviewer | Load `references/sub-reviewers/black-box-qa.md` + QA personas |
| Mixed (technical + stakeholders) | Technical direct + persona delegation | Hybrid approach |

### Step 3: Delegate with Persona/Context Isolation

Select a [persona prompt](delegation/personas.md) and assign it to a separate reviewer. Include the artifact or its location, focus, scope and required evidence. Apply the [source-first handoff](delegation/framework.md#delegation-prompt-patterns) before disclosing the author's explanation.

### Step 4: Synthesize Multi-Agent Findings

Use the [synthesis protocol and report template](delegation/framework.md#synthesis-protocol-after-delegation) to reconcile severity, evidence, conflicts and the agreed review scope.
