# Artifact review

Hybrid review: **direct** technical lenses or **delegated** multi-perspective/audit. Read only the warranted section of [working principles](working-principles.md). Lazy-load sub-reviewers—never load all at once.

## Gate 1 — Author bias

**If you created or edited the artifact → MUST delegate** all reviews. Self-review with sub-reviewer files is not independent judgment.
Trivial exception: <10 lines, no structural impact → skip review rather than fake self-review.

## Gate 2 — Self-grounded verification

State acceptance criteria and run a **disconfirming check** (counter-example, alternate reading, or missing-evidence test) **before** judging; report `PASS`/`FAIL`/`UNVERIFIED` with evidence.
- **Behavior-primary** artifacts require executed checks, test output, logs, or browser/run evidence. Reasoning-only walkthroughs are hypotheses and cannot yield behavior `PASS`.
- **Text-primary** artifacts (docs, prose, specs, skill files): editorial reading is valid. Phase order and failure handling live in [SKILL.md](../SKILL.md#phased-review).
- Evaluator discipline: score against declared criteria; never rewrite the rubric after seeing the artifact.
- Apply [source-first, two-way review](core-review.md): judge requirements and source evidence before the author's explanation, check unsupported outcomes and unjustified changes, then reconcile. Record a brief provisional verdict in the existing review response/checkpoint; if the explanation was already seen, disclose that isolation was unavailable.
- Optional assigned cold-reader / “Goldfish” pass: use [cold-reader techniques](cold-reader.md) with fresh-context evidence and neutral inputs.

**Mandatory for code, design, stack or materialization review (including Quick):** apply [actual reuse and human approval review](reuse-review.md). Obtain researched proposal and current human receipt before judging authorization; inspect actual API delegation (not imports). Surface all library-free units and numerical reuse-policy deductions directly to the user, including approved custom work.

## Gate 3 — Contract-Bounded Phase Review

Before trusting a new/changed automated reviewer or reducing scrutiny based on it, run [calibration](calibration.md).

For phased-delivery artifacts, obtain the populated delivery contract/active packet before judging. It must specify: outcome, must-ship/may-defer/never-defer requirements, scope/prerequisites, acceptance evidence, hard invariants/recovery, root-opted-in compatibility scope (OFF if checked and silent, unknown if unavailable), human-approved stack/receipt, approved behavior/consumer interfaces, current unit/authority/stops, review/corrective-pass budget, and declared delivery phase/exposure (`prototype`, `MVP/first real users`, `production`, or explicitly `unknown`) with core outcomes and non-goals.
- Missing contract → stop and request it (not permission for reduced review).
- Missing phase/exposure → stop only phase-sensitive depth judgment; do not infer prototype or production.
- Explicitly `unknown` phase → apply only obligations certain from exposure/public contracts, omit speculative production depth, mark unresolved phase-dependent coverage `UNVERIFIED`, and return `INCOMPLETE: CONTRACT_DEFECT` if phase is material to the verdict.

Every finding needs evidence, severity, and one canonical classification. Reviewers recommend; the orchestrator decides scope, acceptance, correction, or trajectory. Review only contracted surface; after a fix, verify only failed acceptance items and changed surface. Budget exhaustion forbids broader review unless an evidenced Never Defer blocker requires escalation.

## Gate 4 — Anti-Context-Bleed (Diff Boundary Invariant)

Trace the changed contract through affected callers, types, imports, tests, and config (including untouched consumers).
- Anchor each finding to a modified/added root-cause line in the active changeset; cite untouched consumers as evidence when broken by the change.
- **Hard prohibition:** do not report unrelated pre-existing legacy defects or smells found while tracing.
- For explicitly scoped artifact audits, the named artifact is the boundary.

For code/architecture changes (including Quick), inspect responsibility ownership, actual import/package/external-dep/runtime-wiring edges, dependency direction, and combined cycles independently of supplied maps. If unchanged, state so and keep local. Missing graph/source evidence is scoped `UNVERIFIED`.

## Diff Preparation & Scoping (Preflight, Bundles, Gating)

1. **Preflight filter:** Drop binaries, secrets (`.env*`, `*.pem`, `*.key`, `auth.json`, `credentials.json`), and vendor dirs (`vendor/`, `node_modules/`, `target/`).
2. **Metadata bundling:** If files > 1, group into semantic bundles (≤10 files) by path, status, and line counts (`+X / -Y`). Never dump raw diffs into clustering.
3. **Threshold-gated planning (50/100 rule):** Single file ≥50 changed lines OR bundle ≥100 changed lines → read-only Plan Phase (3–5 high-risk invariants and failure hypotheses). Otherwise go directly to lenses.

## Finding Output Schema (Snippet-Anchored)

Never guess line numbers. Include verbatim snippets:
- **path**: `<relative file path>`
- **severity**: `CRITICAL | HIGH | MEDIUM | LOW`
- **category**: `bug | security | performance | maintainability | test | style | doc`
- **existing_code**: `<verbatim excerpt from root-cause diff hunk or named source>`
- **suggestion_code**: `<concrete replacement snippet or empty>`
- **content**: `<crisp explanation of root defect, failure scenario, and fix>`

## Direct vs delegate (summary)

| Situation | Approach |
|---|---|
| You are author | Delegate always |
| Audit / independent judgment | Delegate (strongest independent reviewer available) |
| Multi-stakeholder personas | Delegate separately per persona |
| Pure technical, you are **not** author | Direct + sub-reviewer refs |
| No independent reviewers + you are author | Do not self-review; ask human / external tools |

See [delegation framework](delegation/framework.md), [persona prompts](delegation/personas.md), [direct/delegated detail](direct-and-delegation-detail.md), [fallback modes](fallback-modes-quickstart.md), and [worked scenarios](examples/delegation-scenarios.md).

## Direct mode — routing (load only matching lenses)

**Behavior-primary artifacts:** Phase-1 proof gate runs before any lens, including Quick (`behavior proof` is not a lens; a Quick pass is a behavior-phase verdict, not both-phases PASS).

| Artifact | Load (in order) |
|---|---|
| Code / PR | security → edge-case-hunter → code-quality → design-rigor → adversarial |
| Web frontend feature / UI PR | black-box-qa → code-quality → design-rigor → adversarial → security |
| Responsive / mobile UI | black-box-qa → editorial |
| Accessibility audit | black-box-qa → editorial |
| Browser QA / automation plans | black-box-qa → adversarial |
| Regression suite / test materialization plans | black-box-qa → adversarial |
| Specs / PRD / TRD | pragmatic-triage → adversarial → editorial |
| Architecture | pragmatic-triage → code-quality → design-rigor → adversarial → security |
| Docs / prose | editorial |
| Config / infra | security → edge-case-hunter |
| Bug fix / incident | design-rigor → code-quality → adversarial → edge-case-hunter |
| API contracts | code-quality → design-rigor → adversarial → security → edge-case-hunter |
| Skills / commands | adversarial → editorial |
| Investment memo / allocation / sizing | investment-memo → adversarial → editorial |
| Bond / credit subset of investment memo | investment-memo → adversarial |
| Delegated review / audit / scanner output | findings-skeptic → pragmatic-triage |

Resolve lens names under `references/sub-reviewers/`.
- **Quick:** first lens only (declared safety/privacy/data/legal/recovery/public-contract obligations keep their required lens).
- **Deep:** every lens warranted by contract, phase/exposure, and obligations. Aggregate by severity + disposition with `file:line` evidence.
- **File-targeted micro-rules:** [file rules](file-rules.md). **Code style:** [style guides](style-guides.md).

## Delegation mode (short)

1. Pick audit / multi-persona / specialized pattern ([framework](delegation/framework.md)) with Gate 3 phase/exposure contract.
2. Isolate personas ([personas](delegation/personas.md))—one agent per hat.
3. Synthesize: `CRITICAL → HIGH → MEDIUM → LOW`; highlight conflicts and trade-offs.

## Modes of use

1. **Explicit** — user requested review.
2. **Self-review before present** — delegate (author bias).
3. **Proactive** — flag structural/security/assumption issues mid-conversation (skip hot-fix/throwaway).
4. **Evaluator for a loop** — score named artifact `PASS | FAIL | UNVERIFIED` against supplied predeclared rubric; do not author rubric, implement fixes, or convert PASS into user acceptance.
