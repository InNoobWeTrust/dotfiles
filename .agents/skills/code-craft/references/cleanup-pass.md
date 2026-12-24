# Test flight, lock, clean up

**Inputs:** working slice, structure standard (project override or default), change footprint, lock evidence, authorized checks. **Output:** behavior-preserving cleaned change with gate output and change map, or an explicit stop.

## 1. Test flight

Deliver the smallest working slice early to expose misunderstanding. Speed comes from **scope**, not skipped structure: keep planned homes and limits. List shortcuts taken (hard-coded values, missing edge paths). Do not polish yet.

## 2. Lock

Behavior is **locked** when the user confirms the test-flight behavior. Protect it with end-to-end or characterization checks of observable outcomes before cleanup (reuse existing checks first). Without a lock check for a path, cleanup is not behavior-preserving — add the check first or leave that path untouched and report it.

## 3. Assess and classify

A separate assessor (not the implementer) classifies footprint findings against the standard:

| Class | Examples | Consequence |
|---|---|---|
| **Structural** | Gate failure/limit breach, wrong home, layer/boundary violation, duplicated rule, banned bucket name, pass-through layer, dead code/old path, mixed concerns | **Mandatory cleanup** in this task |
| **Optional** | Naming polish, extra extraction without second consumer, stylistic preference within limits | Recorded; apply only with explicit approval |
| **Defect** | Correctness, safety, integrity, required compatibility | Normal repair; never hide as cleanup |

Optional adversarial pruning pass: locked revision, footprint, lock/behavior checks. An existing independent assessor may be simplifier (reusing findings) but **cannot judge** them — separate judge required. Missing independence/checks → simplification pending; mandatory cleanup continues.

## 4. Clean up

Lock authorizes behavior-preserving structural cleanup **inside the footprint** (no separate refactor approval needed).
- Plan steps first (same structure-plan form).
- One kind of change per step: pure move/rename → extraction → dedupe → dead-code removal; within step budget (`<= 400` non-test changed LOC).
- After every step: lock checks and structure gates pass. Behavior change = stop and return to user.
- Do not widen into adjacent legacy code (record for §6).

## 5. Hand off

Deliver: change map in reading order, gate commands + actual output (before/after counts), lock-check evidence, suppressions with reasons, remaining optional findings, out-of-footprint debt. Acceptance stays with user.

## 6. Legacy remediation (existing projects)

1. **Baseline:** Configure gates; record violation counts (debt is baselined, not a blocker for unrelated work).
2. **Ratchet:** New violations and worsened files fail; counts only decrease.
3. **Target map:** Feature homes & layer order (design direction; user approves).
4. **Touched-unit rule:** Never worsen a touched file; in-budget fixes are a separate tidy step.
5. **Batches:** Feature-by-feature (lock checks → pure moves → fixes); user approves each batch scope.
6. **Recurring pass:** Report hotspots (limit breaches, duplication, dead code, stale maps) as small single-purpose proposals.

## Stops

- No lock evidence for a path → do not restructure that path.
- Cleanup would change behavior or consumer contract → stop; user decision.
- Required placement exceeds writable scope/target map → return to primary.
- No separate assessor available → report assessment pending; never self-certify.
