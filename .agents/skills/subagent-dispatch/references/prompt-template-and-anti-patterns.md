# Delegation Prompt Template

Use this as a default contract shape, not a mandatory execution strategy. Fit the detail and reporting format to the task while retaining scope, action boundaries, evidence, obstacles, uncertainty, and completion state. Establish [discovery access](worker-contract.md#discovery-access) once per worker context. Workers infer and load useful working principles; references and short hints are optional, not required personality payloads. See [Context Stewardship](context-stewardship.md) for allocation principles and compact execution receipts.

Use these fields to bound the assignment. Link to the governing files at the approved revision. Keep the worker’s message to the unit, source pointers, permitted actions, checks and stops.

| Field | Supply |
|---|---|
| Task and authority | One deliverable, assignment type, agreed outcome and permissions, open questions and what the result will establish. Research and design authorize no implementation. Keep to the assigned scope and prohibit nested delegation. |
| Context | Shared scope entry, current revision and necessary sections, examples and dependencies. An optional working-style hint can point to an accessible reference. |
| User requirements | Requirement IDs and their governing file locations, including supersessions, disputes, audience and constraints relevant to this unit. For a [dedicated conformance check](worker-contract.md#dedicated-user-requirement-conformance), include the full source range and baseline, artifact revision, prior receipt and changes. |
| Code implementation only | Populate the [required unit payload](implementation-payload-and-preflight.md#required-unit-payload) and apply the [preflight](implementation-payload-and-preflight.md#preflight) for exactly one approved plan unit or bounded atomic patch. Resolve design and materialization choices before dispatch. |
| Phased delivery only | Link the populated delivery contract and identify the assigned unit, writable scope, evidence, stops and continuation state. Retain the contract's classifications, budgets, compromises and trajectory. Classify adjacent findings and report them without implementing them. |
| Allowed actions | Name allowed READ/WRITE paths, RUN commands, and network destinations and operations, with their permitted effects or `NONE`. Bind writes to the approved spec/plan revision and unit (or the approved atomic contract in its owning file); otherwise state `WRITE: NONE` or `no product writes` and name any permitted scratch outputs. List exclusions: no changes to approved specs, approval records, or evidence unless explicitly authorized, and no destructive commands by default. Give the stop and return point. |
| Result | Supply the [report and relevant findings format](pillars-and-templates.md#pillar-2--structured-output-contract) or compact execution receipt. For phased work, classify each finding as Never Defer blocker, Must Ship defect, May Defer or Out of Scope. |
| Incomplete handoff | Return `INCOMPLETE` with completed work, current location, remaining steps, evidence, blockers and next safe action. Identify a Never Defer blocker, remaining Must Ship work, or only deferred or out-of-scope items. |

### Execution / verification variant

For an execution-only assignment, provide the exact script/check and authoritative path or content, relevant input/revision, expected evidence, approved environment/actions, and failure/stop boundary. The worker discovers useful verification guidance itself; a reference or short hint is optional. The worker runs it unchanged; a failure is not permission to edit assertions or repair the application. Use a compact receipt identifying actual command/location, exit status, passed/failed/skipped checks, relevant failure excerpts, obstacles, uncertainty, and `TASK_COMPLETE` or `INCOMPLETE` with continuation state. Retain access to approved supporting evidence when necessary; do not forward whole successful logs by default. This is execution evidence, not an independent assessment of the check's adequacy.

### Investment research variant

When delegating research for an authorized investment-analysis task (the investment decision and suitability remain with its owner):

```
You are acting as an investment research analyst (read-only).

## Understanding and Authority
[State agreed investor rails and unresolved assumptions. Cite inspected sources only;
label facts/inferences/unknowns; no nested delegation. The worker discovers useful
research/domain guidance itself; an accessible reference or short hint is optional.]

## Task
Collect [facts for ASSET/PRODUCT or macro series] from [sources]. Decision type: [single name | sleeve | portfolio].

## Context
Investor rails: [max pain / horizon / job of money if known]. Separate Observed vs Inferred. No buy call unless asked.

## Delivery Contract (for phased delivery)
Include the canonical Delivery Contract and the delegation-only scope-expansion, adjacent-work, and continuation/resumption fields from the standard template above. Otherwise omit these sections.

## Allowed Actions
- READ: [paths/URLs]
- RUN: data fetch / pdf extract / OCR if needed
- WRITE: NONE
- NO informal illegal workarounds; NO fabricated prices

## Output Format
### Observed (with source)
### Inferences (labeled)
### Regime-relevant signals (if any)
### Blockers / missing data
### Confidence
### Done Signal
Write exactly one: `TASK_COMPLETE`, or `INCOMPLETE` with the continuation / resumption state from the applicable Delivery Contract.
```

## Stop Conditions
Stop immediately and report partial findings with `INCOMPLETE` and continuation/resumption state if:
- You cannot access a required file or resource.
- The task scope is larger than described here.
- You encounter an action not listed in Allowed Actions.
- You are approaching the task/context limit — preserve useful evidence and uncertainty with `INCOMPLETE` and continuation state rather than losing the ability to report accurately.
- For implementation, any [selected unit stop condition](implementation-payload-and-preflight.md#stop-before-dispatch-conditions) holds, or the work would touch another unit or an undeclared writable surface.

---

## Preflight Checklist

Run through this before every delegated worker launch:

- [ ] **Discovery and authority**: Do named, fallback, and dynamic workers have a usable guidance entry point and explicit task authority? Are required task/rule sources accessible, and permitted guidance reads available, without assumed inheritance or relaxed native deny permissions? A reference, short hint, or no personality direction are all valid; copied principle paragraphs are not required.
- [ ] **Scope**: Does the prompt name the exact files, URLs, or data — not a vague domain?
- [ ] **Cumulative requirements**: Are earlier applicable constraints preserved with sources, rather than replaced by latest steering? When required, is a separate dedicated checker assigned with original requirement evidence and revision-bound whole-baseline coverage?
- [ ] **Code implementation**: Has the selected unit passed the [implementation preflight](implementation-payload-and-preflight.md#preflight), including its human-approved capability choices? If it fails, return the incomplete handoff above.
- [ ] **Delivery Contract**: When the phased-delivery trigger applies, does every implementation, exploration, or review prompt include the canonical populated contract plus scope-expansion, adjacent-work, and continuation/resumption instructions?
- [ ] **Return contract**: Does the chosen report or receipt preserve observed evidence, obstacles, uncertainty, and completion state without unnecessary output?
- [ ] **Domain evidence**: Are the required findings or execution evidence defined for this assignment?
- [ ] **Obstacles**: Are workarounds and missing capabilities reported, with NONE where applicable?
- [ ] **Allowed Actions**: Is the block present and does it match what the task actually requires?
- [ ] **Stop Conditions**: Is there at least one condition that triggers early termination?
- [ ] **Context is surgical**: Did you include only what the delegated worker needs — not the entire conversation?

---

## Receiving Results

Before a worker uses a shared workspace, record enough of its starting state for a reviewer to distinguish new changes from existing ones. This includes `WRITE: NONE` jobs: no product changes is an outcome to check. Use the revision and a proportionate record of staged, worktree and untracked state as relevant; do not copy unrelated private content into prompts. Give the unit's independent, read-only reviewer the original assignment, applicable approval, baseline and authorized access to the returned state. The primary checks that the reviewer's own actions stayed in scope; do not assign another reviewer merely to verify that read-only handoff. If the reviewer authored an unexpected change, it cannot clear its own change. Existing substantive challenge requirements still apply.

When the delegated worker returns:

1. **Check completion state** in the report or receipt. `INCOMPLETE` is an explicit partial result, not an automatic retry: continue only if the evidence is insufficient for the next decision.
2. **Check obstacles and scope**. Retain relevant workarounds, input/environment mismatches, skipped checks, or boundary violations; a completion marker is not proof of contract compliance.

   Compare the returned state to the baseline and the prompt's limits, not just the worker's report or a diff filtered to allowed paths. Check additions (including untracked files), deletions, renames, staged changes and out-of-scope edits inside allowed files. For read-only jobs, distinguish any new product edit from existing or concurrent work. A clean diff says nothing about a command's external effects: check relevant execution or source receipts within the reviewer's read scope. Mark missing evidence or unclear attribution `UNVERIFIED`; resolve a confirmed crossing under step 5.
3. **Check evidence and uncertainty**. Judge the return against acceptance criteria; inspect relevant underlying evidence when risk, contradictions, or missing diagnostics require it. Do not automatically reread every transcript or rerun every check. Low-confidence claims must be verified before acting on them.
   For implementation, compare actual dependency changes and call sites with the approved materialization choices and behavior evidence. Installed or imported-but-unused libraries do not satisfy reuse; unapproved substitutions/reimplementations fail acceptance even when tests pass. Missing reuse evidence remains UNVERIFIED.
   For research requiring public sources, count only material actually retrieved and inspected as evidence; label bare links and unverified leads separately.
4. **Challenge gate — route through independent reviewer before synthesis.**
   The host produced nothing, so agreement bias is the primary risk: you are primed to accept what the delegated worker returned. Before synthesizing for the user, route the output through a **separate** challenger agent using an available independent review capability with the appropriate lens. Do not self-review — delegate the challenge.

   | Delegated output type | Challenge lens (loaded by separate agent) | Purpose |
   |---|---|---|
   | Plan, architecture, design proposal, threat model | `pragmatic-triage` → then `adversarial` | Filter unjustified complexity; challenge reasoning on surviving design |
   | Review findings, audit report, security assessment, scanner output | `findings-skeptic` → then `pragmatic-triage` | Cross-validate findings for false positives and severity inflation; challenge any recommended defensive complexity |
   | Factual research, exploration, data collection | Skip — proportional summary suffices | Low-risk read-only output; no design or severity claims to challenge |
   | Implementation (code) | Apply the implementation's existing code-review gates | Code review is already wired; this gate adds nothing new for code |

   The challenger receives the delegated output as its artifact and the original task context. Its findings feed into step 6 synthesis. If the challenger identifies CRITICAL issues (false findings presented as blockers, or HIGH×HIGH complexity that is actually LOW×LOW), reject and re-scope the delegated work before synthesizing.

5. **Reject unsupported claims or out-of-bounds work.** Treat scope expansion, forbidden actions, or missing implementation continuation state after a stop as `INCOMPLETE`. Reject returns missing the evidence or format required for the decision. Repeat a handoff only when the next decision needs corrected work or missing evidence.

   For a confirmed boundary crossing, the reviewer reports the expected limit versus the observed effect with concrete evidence and does not edit. The primary stops affected work and coordinates a targeted, authorized correction with the owner. Preserve pre-existing and concurrent work; do not silently expand scope or use destructive resets or rollbacks. Surface ambiguous ownership or irreversible effects rather than guessing at a repair. The reviewer rechecks the actual result before affected work resumes.
6. **Treat results as internal evidence.** Do not paste worker prose or transcripts to the user and do not describe orchestration mechanics or chain-of-thought.
7. **Explain a material choice before asking.** Apply the [decision brief and follow-up rules](pillars-and-templates.md#material-decision-brief-explain-before-question). Include challenge results, identifying unjustified complexity, downgraded or false findings, and severity changes.
8. Record the agreed understanding and remaining uncertainties after the user answers.

---

## Anti-Patterns to Avoid

| Anti-pattern | Why it fails | Fix |
|---|---|---|
| "Investigate the auth module" | No scope → delegated worker wanders | Name the exact files and question |
| No decision-relevant return contract | Worker returns either a dump or unsupported verdict | Specify needed evidence and completion state; use the default report or a proportionate receipt |
| Omitting obstacle information | Workarounds get lost → main agent rediscovers | Preserve obstacles and missing capabilities regardless of report headings |
| "Use any tools you need" | Accidental writes or destructive commands | Always include Allowed Actions block |
| Delegating the entire conversation context | Expensive, distracting, often wrong | Link the governing section and revision. Give original wording only to a role authorized to resolve or audit the interpretation. |
| Treating a missing TASK_COMPLETE as success | Silent partial results slip through | Always scan for the Done Signal |
| Forcing a retry just to obtain `TASK_COMPLETE` | Wastes work when partial evidence already supports the decision | Accept `INCOMPLETE` with a continuation state; retry only for decision-blocking evidence |
| Delegating phased work without a bounded contract | Worker optimizes for a future state or expands scope | When the phased-delivery trigger applies, include the canonical Delivery Contract and delegation-only behavior |
| Sending a whole multi-unit plan to code implementer | Worker absorbs adjacent units, expands scope, and returns partial work that cannot be verified against any single acceptance criterion | Give each implementer one authorized unit and a link to its recorded scope and checks. |
| Treating "You are a Python expert" as proof of expertise | A short hint cannot establish credentials, evidence, or authority | Allow hints, but have the worker discover useful guidance and obey the bounded task |
| Assuming parent skills or old profile bodies reach the worker | Dynamic/fallback worker may lack a usable discovery entry point | Establish accessible guidance discovery once per worker context; do not require copied personalities |
| Passing only core logic or “follow an unnamed domain method” | Worker reconstructs library/API choices from training memory | Pass the approved capability/provider contract and accessible sources; verify real API use, not just imports |
| Requiring a full personality for every request | Adds prompt bulk and mixes working style with task content | Reference, short hint, or no style direction; workers infer and load useful principles |
| Changing models changes task authority | Fallback loses the original task's safety and evidence obligations | Retain the assignment and constraints; reassess route limits and discovery access |
| Handoff of inseparable cross-task reasoning | Essential interpretations or unresolved contracts get lost | Keep integrated judgment in the primary; a bounded worker result may still supply prerequisites |
| Test runner returning only “tests failed” | Hides evidence needed for acceptance or diagnosis | Supply the check and failure boundary; return an execution receipt with relevant diagnostics, and request more only when needed |
| Biased TDD Implementation | Writing tests and implementing them in the same context, leading to tests being "cheated" with hardcoded values. | Delegate implementation to a separate worker or new session, explicitly forbidding it from reading test file contents (Clean-Room TDD). |
| Asking "Should we go with the worker's recommended approach in `src/auth/jwt.ts`?" with no prior explanation | Question depends on hidden context — user never saw the findings, files, or terms | Present the canonical `Material decision brief` first (facts, model, definitions, project-specific example, options with consequences), then ask |
| Outsourcing interactive brainstorming or interface co-design | Worker replaces live alignment with an isolated all-in proposal | Keep dialogue and overall decisions in the primary; bounded supporting evidence does not replace that dialogue |
| Dispatching implementer with prose-only contracts | Worker invents DTO fields and method shapes, breaking consistency across units and causing compiler/runtime hallucination loops | Lock concrete DTO schemas, method signatures, and error variants as code in the plan/payload before dispatch |
| Implementer silently altering declared interfaces | Subtle contract drift breaks callers across the repository; cascading compiler errors | Enforce frozen contract rule; worker must report INCOMPLETE: CONTRACT_DEFECT instead of modifying signatures |
| Dispatching a full-repo dump or omitting scope | Excess context obscures ownership and permits unrelated edits | State writable/excluded paths and cleanup; use exact file deltas when disjoint ownership needs them |
| Dispatching an unbounded plan as executable scope | Worker absorbs adjacent phases | Select one coherent unit; link its section in the shared contract or its independently resumable phase file |

---

## Quick Reference Card

Choose independently checkable work, keep live user decisions with the primary, and give each worker bounded actions and a usable discovery entry point. Assemble the prompt above and apply the [preflight](#preflight-checklist). On return, check evidence and scope, apply the [challenge and synthesis procedure](#receiving-results), and report remaining uncertainty.
