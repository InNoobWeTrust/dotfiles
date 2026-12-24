# Task: <user-visible outcome>

## Ownership and outcome
- Mode: autonomous (default) / collaborative / approval-gated · Execution: attended / AFK
- Authority source: <user request + project constraints; no assumed approval>
- Goal & must-ship behavior: <what user can do> · Non-goals: <excluded>
- Hard invariants: <never weaken for PASS>
- Agent-owned vs. human-reserved decisions: <safety/compat/spending/explicit gates>
- Final gate: ready for user acceptance (only actual user feedback marks accepted)

## Scope and execution envelope
- Owned writable paths / out-of-scope / active contract revision: <explicit>
- Compatibility: <preserve/delete; public promises> · Allowed actions/deps/network: <explicit; no global installs>
- Forbidden: secrets, prod/shared mutation, destructive Git, unapproved scope/spend
- Sandbox/isolation proof, per-job bounds (watchdog, concurrency, CPU/mem/PID/storage/net), cancellation/cleanup: <explicit>
- Aggregate limits: `MAX_ITER=null`, `MAX_ELAPSED_SEC=null`, `MAX_COST=null` unless configured
- Observed quota/cost: <receipts; unknown ≠ 0>

## Evaluator contract — before the first slice
- Contract revision & artifact identity: <controller binds receipts>
- Original request evidence: <immutable context/file; exact wording with redaction markers>
- Machine checks / candidate failure classification / E2E journeys: <commands + positive proof + env>
- Release rubric: <criterion → evidence → evaluator; include first-use UX + goal-alignment>
- Independent perspectives: <distinct agent instances; one instance = one perspective; generalist default if ambiguous; `STOP_INPUT_AMBIGUOUS` only if required specialist unavailable>
- Freshness: invalidate affected proof on artifact/contract change · Success streak: `1`

| Verdict | Action |
|---|---|
| `0` / `PASS` | Record positive proof; continue release eval |
| `2` / candidate `FAIL` | Correct implicated in-scope slice |
| `3` / broken verifier | Pause optimizer; repair verifier with negative checks |
| `4` / `UNVERIFIED` | Obtain predeclared independent evidence or report blocker |
| Reviewer `PASS`/`FAIL`/`UNVERIFIED` | Accept only evidenced items; fix specific in-scope blockers ([stop test](../procedure.md#7-release-evaluation)); never override machine `FAIL` |

## Release and stops
- Release requires: must-ship/invariants `PASS`, required independent reviews `PASS`, usable guides, observed cleanup
- Stops: unsafe/unauthorized boundary, missing evidence, resource/quota boundary, configured cap, `STOP_OSCILLATION`, `STOP_CONTEXT_LIMIT`, user cancel/checkpoint
- Repeated/alternating fingerprint: pause retries, diagnose, resume only with supported changed approach
- Checkpoint/handoff: last known good, owned changes/resources, artifact, usage, acceptance journey, proof, limitations

Acceptance/contract changes require versioned evidence-backed decisions **before** the next slice. Delivery does not authorize commit/push/publish/deploy.
