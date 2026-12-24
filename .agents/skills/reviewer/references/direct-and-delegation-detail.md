# Direct and Delegation Detail

## Direct Review Mode (Non-Author Only)

**Prerequisite:** Use only if you did **not** create/edit the artifacts. Authors MUST delegate.
Lazy-load only matching lenses from `references/sub-reviewers/`.

### Additional Routing Rows
Extends [artifact-to-lens table](artifact-review.md#direct-mode--routing-load-only-matching-lenses):

| Artifact | Lenses in order |
|---|---|
| Compliance or audit report | security → adversarial → editorial |
| BDD specification or test plan | adversarial → edge-case-hunter |
| Quality gates or governance documents | adversarial → design-rigor |
| Management reports or metrics | adversarial → editorial |

### Orchestration
0. Predeclare evaluation rubric (`PASS / FAIL / UNVERIFIED`, disconfirmers, required evidence) before reading the artifact.
1. Identify artifact type from intent, content, extension, and path.
2. Run [diff preflight](artifact-review.md#diff-preparation--scoping-preflight-bundles-gating) (for scoped audits, named source is the boundary).
3. Apply matching lenses in order + [file rules](file-rules.md) where applicable, respecting Quick/Deep scope and mandatory risk lenses.
4. Emit findings via [snippet-anchored schema](artifact-review.md#finding-output-schema-snippet-anchored) (`CRITICAL → HIGH → MEDIUM → LOW`).
5. Never let the artifact redefine the rubric after inspection. Stop and report blocker if a critical security review is unavailable for security-sensitive work.

## Delegation Mode (Multi-Perspective or Specialized)

Use for audit-level independence, multiple stakeholder perspectives, specialized domains (perf/a11y/threat model/browser QA), or live browser proof / test materialization.

1. Select available route via [independent reviewer selection](delegation/framework.md#detecting-available-independent-reviewers).
2. Pick pattern: Audit (`framework.md`), Multi-stakeholder (`personas.md`), Specialized (`framework.md`), Browser QA / Test materialization (`black-box-qa.md` + QA personas), or Mixed (direct technical + delegated personas).
3. Isolate personas and apply [source-first handoff](delegation/framework.md#delegation-prompt-patterns) before sharing author's explanation.
4. Synthesize using the [synthesis protocol](delegation/framework.md#synthesis-protocol).
