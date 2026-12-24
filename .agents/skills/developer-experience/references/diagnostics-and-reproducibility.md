# Optional Diagnostics, Run Identity, and Recovery

Source lineage: [sources.md](sources.md). Recipes here are conditional synthesis; domain owners retain their execution contracts.

## Question-led diagnostics

Start from the question ("which operation failed?", "where was time spent?", "which boundary lost context?"). Check existing errors/logs first. **Event logs and distributed tracing are optional.**

- Add structured events for bounded operation history; add spans/context propagation only when crossing boundaries needs causal/latency visibility. Reuse existing instrumentation.
- Define name, time/duration, outcome, correlation, and schema/version; disclose missing sampling/propagation.
- Allowlist and redact before emission (no raw config/env/credentials/payloads). Baggage can leak across headers.
- Bound retention, cardinality, and overhead; instrumentation never authorizes export, new services, or production access.

Verify representative failure correlation and leakage checks. A trace evidences an observed path, not replayable state.

## Declare the promise before capturing state

Distinguish **fresh rerun**, **checkpoint resume**, **event-history replay** (engine-specific), cache reuse, and rollback—none implies the others. State environment scope, equivalence tolerance, and non-reproducible elements. Bitwise output requires separate evidence; seeds/lockfiles alone ≠ reproducibility.

### Run identity / manifest

| Input/state | Record safely |
|---|---|
| Code | Revision + clean/dirty state (dirty runs need durable authorized snapshot/patch + relevant untracked files) |
| Config | Effective values/provenance from [configuration-and-tasks.md](configuration-and-tasks.md), schema/version, safe overrides |
| Toolchain/deps | Runtime/tool versions, lock/resolution/container identity |
| Inputs/external | Content hashes or immutable snapshot/version refs (mutable URLs/tags/DB state = gaps) |
| Execution | Command, cwd, run ID, relevant seeds/env/hardware |
| Results/recovery | Output IDs, equivalence check, checkpoint/version/location, restore procedure |

A hash without access to content cannot rerun. Keep redacted inspection logs distinct from replay-complete records; never publish secret values to "complete" a manifest. Label missing identities/dirty content as incomplete replay.

### Checkpoints (conditional, explicit, tested)

For cheap/stateless tasks, state why fresh rerun suffices. If resume is promised:
1. Define complete resumable state boundary, input/config/code compatibility, format/version, and integrity.
2. Use the runtime's durable checkpoint mechanism; reject incomplete/incompatible state safely; never deserialize untrusted checkpoints to inspect them.
3. Account for external writes/notifications/payments: require idempotency/reconciliation or a safe manual boundary (checkpointing ≠ exactly-once).
4. Interrupt at a supported boundary, restore in a **fresh process**, compare with uninterrupted run, and test failures around external effects; disclose untested boundaries.

Require the domain owner's explicit contract for ML state/eval, distributed retry/commit/recovery, or transactional sinks (missing contract → `UNVERIFIED`). Never generalize Temporal replay guarantees to ordinary scripts.

## Verification receipt

Record manifest scope/omissions, declared promise, commands/context, rerun/restore comparison, external-effect checks, and tolerated variance. Never trigger expensive reruns, overwrite checkpoints, or repeat writes just to satisfy a check.
