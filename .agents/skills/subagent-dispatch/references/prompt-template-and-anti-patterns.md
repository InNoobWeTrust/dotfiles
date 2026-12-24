# Delegation Prompt Template

Default contract shape—fit detail to the task while keeping scope, action bounds, evidence, obstacles, uncertainty, and completion state. Establish [discovery access](worker-contract.md#discovery-access) once per worker context.

| Field | Supply |
|---|---|
| Task & authority | One deliverable, assignment type, agreed outcome/permissions, open questions, no nested delegation. Research/design authorize no edits. |
| Context | Shared scope entry, current revision, necessary sections/examples/deps; optional working-style hint. |
| User requirements | Scoped requirement IDs, governing file locations, supersessions, disputes, audience/constraints. For [conformance check](conformance-check.md), supply full source range, cumulative baseline, artifact revision, prior receipt, changes. |
| Code implementation | Populate [required unit payload](implementation-payload-and-preflight.md#required-unit-payload) + [preflight](implementation-payload-and-preflight.md#preflight) for one approved unit or atomic patch. |
| Phased delivery | Link populated delivery contract + unit, writable scope, evidence, stops, continuation state. Classify adjacent findings (`Never Defer blocker | Must Ship defect | May Defer | Out of Scope`) without implementing them. |
| Allowed actions | Explicit `READ`/`WRITE`/`RUN`/network targets and effects (`NONE` if none). Bind writes to approved revision/unit; list exclusions (no spec/approval edits, no destructive cmds). |
| Result | [Five-section report](pillars-and-templates.md#pillar-2--structured-output-contract) or compact execution receipt. |
| Incomplete handoff | `INCOMPLETE` with completed work, location, remaining steps, evidence, blockers, next safe action. |

**Execution/verification variant:** supply exact script/check path, input/revision, expected evidence, env/actions, and stop boundary. Run unchanged—failures never authorize editing assertions or repairing code. Return compact receipt (command, exit status, passed/failed/skipped, failure excerpts, obstacles, uncertainty, Done Signal).

**Investment research variant (read-only):** state investor rails/assumptions, separate `Observed` (cited) vs `Inferred`, `Regime-relevant signals`, `Blockers / missing data`, `Confidence`, `Done Signal` (`TASK_COMPLETE` / `INCOMPLETE`). `WRITE: NONE`; no buy call unless asked; no fabricated prices.

## Stop Conditions

Stop immediately with `INCOMPLETE` + continuation state if: required file/resource inaccessible; scope larger than described; unlisted action needed; approaching task/context limit; or implementation hits a [stop-before-dispatch condition](implementation-payload-and-preflight.md#stop-before-dispatch-conditions) or undeclared writable surface.

## Preflight Checklist

- [ ] Discovery entry point + explicit task authority (no assumed inheritance or relaxed deny rules)
- [ ] Exact scope (files/URLs/data) and Allowed Actions block
- [ ] Cumulative requirements preserved; dedicated checker assigned when required
- [ ] Code implementation passed [implementation preflight](implementation-payload-and-preflight.md#preflight) + human stack receipt
- [ ] Phased Delivery Contract included when triggered
- [ ] Return contract, domain evidence, obstacles (`NONE` if clean), stop conditions, surgical context

## Receiving Results

Record baseline state before launch (incl. `WRITE: NONE`: revision, staged/worktree/untracked state) so reviewers can distinguish new changes from pre-existing/concurrent work.

1. **Completion state:** `INCOMPLETE` is an explicit partial result—retry only if next decision lacks evidence.
2. **Obstacles & scope:** retain workarounds, env mismatches, skipped checks, boundary violations. Compare actual state (additions/untracked/deletions/renames/staged/out-of-scope edits) against baseline and prompt limits—not just worker claims. Check command receipts for external effects. Unclear attribution → `UNVERIFIED`.
3. **Evidence & uncertainty:** judge against acceptance criteria; verify low-confidence claims. For implementation, verify actual dependency changes and call sites match human-approved materialization choices (unused imports ≠ reuse; unapproved substitutions fail acceptance). For web research, count only retrieved/inspected passages.
4. **Challenge gate (separate agent before synthesis):**

| Delegated output | Challenge lens | Purpose |
|---|---|---|
| Plan, architecture, design, threat model | `pragmatic-triage` → `adversarial` | Filter unjustified complexity; challenge surviving design |
| Review, audit, security, scanner | `findings-skeptic` → `pragmatic-triage` | Catch false positives/severity inflation; challenge defensive complexity |
| Factual research, exploration | Skip (proportional summary) | Low-risk read-only output |
| Code implementation | Existing code-review gates | Already wired |

   CRITICAL issues (false blockers, HIGH×HIGH complexity that is LOW×LOW) → reject and re-scope before synthesis.
5. **Reject unsupported/out-of-bounds work:** confirmed crossing → reviewer reports expected vs. observed without editing; primary stops affected work and coordinates targeted authorized repair (no destructive resets); reviewer rechecks actual result before resuming.
6. **Internal evidence only:** never paste worker prose/transcripts or expose orchestration mechanics/CoT.
7. **Decision brief:** before asking a material choice, present [Material decision brief](pillars-and-templates.md#material-decision-brief-explain-before-question) with challenge results and downgraded findings.
8. **Restate** agreed model and remaining uncertainties after user answers.

## Anti-Patterns to Avoid

| Anti-pattern | Fix |
|---|---|
| Vague scope ("investigate auth") | Name exact files and question |
| Missing return contract / obstacles | Specify evidence, Done Signal, and mandatory obstacles (`NONE` if clean) |
| "Use any tools you need" | Explicit Allowed Actions block |
| Dumping whole conversation / multi-unit plan | Link governing section + revision for **one** coherent unit |
| Missing `TASK_COMPLETE` treated as success | Always verify Done Signal |
| Retrying blindly to force `TASK_COMPLETE` | Accept `INCOMPLETE` if evidence suffices |
| "You are a Python expert" as authority | Discovery entry + bounded task; never assume inherited skills |
| Passing only core logic (no materialization contract) | Carry human-approved library/API choices + sources |
| Prose-only code contracts / silent interface edits | Freeze DTOs/signatures as code; return `INCOMPLETE: CONTRACT_DEFECT` |
| Biased TDD (tests + code in same context) | Clean-Room TDD: forbid reading test files |
| Asking based on hidden worker findings | Present `Material decision brief` first |
| Outsourcing live brainstorming/co-design | Keep dialogue and overall decisions with primary |
