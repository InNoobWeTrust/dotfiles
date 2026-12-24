# Verifier Gates, Job Bounds, and State Schema

Supporting detail for [Procedure](procedure.md).

## Machine verifier (`verify.sh`) exit codes

Predeclare commands, expected positive proof, failure classifications, environment requirements, and freshness. Test counts must reflect real assertions; echoing "18 tests passed" is a fixture, not proof.

| Exit | Meaning | Next action |
|---|---|---|
| `0` | Machine criteria `PASS` with positive proof | Record streak; still evaluate release rubric |
| `2` | Known retryable **candidate** failure | Optimize the implicated in-scope slice |
| `3` | Verifier/config/tool execution broken | Pause optimizer; diagnose/repair verifier within authority |
| `4` | Machine gate cannot establish criterion | Route to predeclared independent evidence/reviewer gate, or `UNVERIFIED` |

Unknown exit codes, malformed/stale summaries, contradictory proof, or untrusted timeouts never pass and are not retryable product failures. Project adapters must distinguish product failures from missing tools/network/infrastructure. The [template](templates/verify.sh) is intentionally not ready by default; invoke it inside the sandbox with an external watchdog. Subjective criteria may be reviewer-scored only when predeclared in `TASK.md`; reviewers cannot override required machine failures or unexecuted E2E.

## Job bounds and workspace ownership

No default total `MAX_ITER`, `MAX_ELAPSED_SEC`, or `MAX_COST` (serialize unset as `null`). Observe actual quota/cost where exposed; unknown is not zero. Work stops at provider/permission/resource limits even without an aggregate cap.

Per job, record: sandbox, action scope, watchdog, max concurrency, CPU/memory/PID/storage/network limits + active-control evidence, cancellation, and cleanup. Do not raise defaults without authorization or pretend prompt prose is hard isolation. Native read-only review may stay process-free with bounded scope, concurrency, and cancellation.

For AFK, prefer an isolated worktree/container (a worktree separates files, **not** host processes/secrets—combine with sandbox). Record baseline changes and ownership; shared workspaces without exclusive ownership allow only attended scoped edits or read-only work. Never reset someone else's work. Use agent-owned names/labels; catch termination, stop owned children/services, checkpoint, and observe cleanup before claiming completion.

## State and handoff files

Persist `.ralph-state.json` atomically ([example](examples/ralph-state.json)):
- schema version, task ID, mode, execution mode, iteration, current phase
- contract revision and current artifact identifier
- optional aggregate limits (`null` when unset), observed resource/cost usage and unknowns
- per-job controls/receipts and owned active resources
- streak, failure fingerprints/remedies, checkpoint, evidence paths
- reviewer verdicts (worker ID when exposed, perspective/role, artifact digest, evidence) and freshness
- `release_status`: `working` / `blocked` / `ready_for_user_acceptance`
- `user_acceptance`: `pending` / `accepted` / `changes_requested` (changed only from actual user feedback)
- stop code and continuation on stop

Write `.ralph-verify.json` with machine status, retryable flag, executed check evidence, fingerprint, and notes. Keep proof paths portable and logs redacted (no secrets). On delivery, emit `STOP_SUCCESS` only for `ready_for_user_acceptance` with artifact location, startup/usage instructions, acceptance journey, proof, limitations, and deeper-decision links. Do not commit/push/deploy merely because release passed.
