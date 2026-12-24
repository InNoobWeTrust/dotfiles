# Release Evaluation

Full release-evaluation contract for [Procedure](procedure.md#7-release-evaluation).

## Blind live-consumer acceptance (default first)

**Default order:** author machine checks (tests/lint/typecheck/build) → freshness/possibility preflight → blind live-consumer acceptance vs. separately run plain-text baseline (default: grep/rg + windowed reads) → gate verdict (`ACCEPT`, `ACCEPT WITH CAVEATS`, `REJECT`, or `UNVERIFIED`/`BLOCKED`) → independent text-based review, conformance check, and final report. Pre-implementation design review and stack approval remain before code and never satisfy this gate. User acceptance remains user-owned. Later behavior-affecting changes re-enter preflight and the affected live gate; text-only edits recheck only affected text. `REJECT` returns to implementation before text-based acceptance review; `ACCEPT WITH CAVEATS` requires every caveat recorded and dispositioned (fixed or explicitly owner-risk-accepted).

**Freshness & possibility preflight:** Identify the live target and verify it serves the current revision: compare process/artifact start/load time against changed mtimes; check no older build/cache/wrapper/sibling install is loaded; probe a revision-specific contract marker through the real consumer path. If stale, perform only an authorized reload/rebuild and re-probe; else mark `BLOCKED (stale live target)`. Confirm prerequisites: runnable live target, permitted fresh read-only consumer route, authorized access, no safety/authority block.

**Blind consumer brief:** Verify freshness and action scope (never assume from a new session ID). Withhold author rationale, implementation details, expected answers, baseline values, prior findings, and verdicts. Omit any target-tool name and evaluation framing; give a plain user goal for one bounded multi-file/cross-file semantic task with checkable answer/relative paths, workspace/revision, read-only/no-product-write/no-network/no-secrets/no-process-touch limits, time/turn bound, and missing-capability reporting without guessing/installing/substituting. Require: (1) ordered action log (tool, args/purpose, result size, fallback/error); (2) tool-call count, total UTF-8 serialized response bytes, largest result, spill/truncation yes/no; (3) answer with `file:line` citations and uncertainty; (4) `ACCEPT`/`ACCEPT WITH CAVEATS`/`REJECT` verdict with evidence. Include ≥1 different harness/provider/model family when available; same-family-only coverage is a disclosed limit. If naming the target is unavoidable, label it `guided live acceptance`.

**Baseline, oracle, and verdict:** Run baseline separately with identical task, revision, allowed actions, limits, and predeclared correctness oracle (never move criteria afterward). Verify correctness against disk/source and recompute metrics from per-call logs. Report local bytes/calls, not inferred token costs.
- `ACCEPT`: correct vs. oracle, verified freshness, met baseline/claim criteria, no material caveat.
- `ACCEPT WITH CAVEATS`: task succeeds with listed caveats.
- `REJECT`: incorrect/incomplete work, stale target, worse-than-baseline results, or material usability failure. A consumer `REJECT` cannot be waived by primary self-check, machine `PASS`, or source review—requires remediation + fresh gate run, new evidence, or explicit owner risk acceptance. A consumer `ACCEPT` contradicted by oracle/source/metrics is not gate `ACCEPT`.

**Impossibility, anti-gaming, and recording:** Attempt whenever a runnable surface and permitted live path exist. "Not possible" requires naming the concrete missing prerequisite discovered by attempting discovery, recording `UNVERIFIED` or `BLOCKED`, continuing text-based review, and reporting the gap. Prohibited: author self-run, machine `PASS`, source reading, conformance, or text review standing in for live gate; hinting target or expected answers; tailoring tasks; discarding stale/failed runs; re-rolling briefs; editing criteria afterward; overriding `REJECT`; hiding caveats; simulating consumers. Record revision, freshness evidence, route/family limits, task/oracle, metrics, per-route verdicts, caveats, gaps, and final verdict in the existing task/change note.

**Win-criterion scope:** Efficiency wins apply to multi-file / cross-file semantic navigation. For localized single-file tasks, consumers choose freely; record honest negative results and fix only real product defects.

## Rubric, independence, and specialist triggers

Predeclare the rubric before reviewing. For substantial delivery, use bounded read-only independent perspectives:
- **First use / everyday UX** (non-skippable for user-visible onboarding, install/startup, primary journey, docs, errors/recovery)
- **Failure / recovery / operations**
- **Applicable safety / compatibility / accessibility**
- **Goal alignment / original intent** (mandatory for substantial work; supply immutable original request/feedback with secrets redacted—never the primary's summary)

**Independence:** Reviewer must be a different agent/subagent instance from primary and implementers. One instance = one perspective; simulated panels are not independent. Single-file mechanical/cosmetic fixes with negligible risk may omit independent review.

**Perspective ambiguity:**
1. List candidate reviewer roles from task type, audience, and risks.
2. Check domain-sensitive/compliance signals (institutional communication, inter-org collaboration, human subjects/research data, pre-publication results, data sharing, regulatory, biosafety, export control, legal commitments, regulated finance).
3. Record ambiguity and detected signals in the task record.
4. Default for technical/code work: consult ≥1 independent generalist reviewer (**do not skip**). For compliance signals, do **not** default to generalist-only—identify and consult appropriate specialist/compliance perspectives with explicit compliance criteria in the rubric. Use `STOP_INPUT_AMBIGUOUS` only if specialist judgment is materially required and no qualified reviewer exists.

**Findings & retry rule:** Do not give reviewers chain-of-thought, persuasive self-evaluation, prior pass/fail claims, or approval framing. Resolve findings with evidence and independent challenge (no majority voting). A reviewer `FAIL` is retryable only for a specific in-scope correction; vague findings without a concrete fix produce `STOP_MANUAL_INTERVENTION`. Compliance/safety/legal/regulatory/biosafety findings require `STOP_MANUAL_INTERVENTION` when they need human-reserved approval, cross an authority boundary, or need unavailable specialist judgment. Unavailable required evaluators/E2E yield a blocker or partial handoff, never `STOP_SUCCESS`.

Release requires all must-ship and non-deferrable criteria `PASS`, current machine checks and independent reviews `PASS`, no required evidence `UNVERIFIED`, usable guides, and observed cleanup.
