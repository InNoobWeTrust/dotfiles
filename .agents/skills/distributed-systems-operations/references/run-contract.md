# Run Contract and Completion Receipt

Include relevant fields in the existing run record or response (not a mandatory new file format).

## Contract before execution

| Field | Required answer |
|---|---|
| Target & authority | Platform/version, cluster/chain ID, owner, read/write/run/network limits, launch scope |
| Objective | Useful completed work/invariant, baseline, acceptable tolerance |
| Input identity | Immutable snapshot/version/digest, schema, partition manifest, code/config/env ID (no secrets) |
| Unit identity | Stable logical task/request ID from inputs/config (attempt ID separate) |
| Partition/merge | Coverage, overlap/halos, skew, ordering, reduction/tolerance, aggregation owner |
| Data path | Worker-readable input, approved scratch, durable result/checkpoint store, authoritative sink |
| Effects/commit | What changes, visibility point, atomicity scope, dedup, unknown-outcome reconciliation |
| Bounds | Workers/ranks, threads/proc, pending window, RAM/VRAM, scratch, I/O, time, retries, spend (+ single authority per limit) |
| Failure policy | Retryable/nonretryable errors, deadline, backoff/jitter, worker/coord/storage/quorum loss, stale writers |
| Evidence | Run/task/attempt IDs, statuses, expected outputs, validation, metrics, sanitized logs |
| Recovery/lifecycle | Cancellation owner, drain/late-write behavior, resume source, retention/cleanup, RPO/RTO |

Resolve `<PROJECT_ROOT>`, `<INPUT_ROOT>`, `<SCRATCH_ROOT>`, `<OUTPUT_ROOT>`, `<LOG_ROOT>` at runtime. Never log credentials, signing material, PII, or private URLs.

## Worked pattern: independent region processing (illustrative)

1. Freeze manifest of region IDs, coordinates, reference ID, tool/config ID (check overlap/halo dedup).
2. Derive stable logical unit ID from immutable inputs/config; track attempt ID separately.
3. Read reference from approved storage (stage once per node/process); return small descriptors, not raw tables.
4. Write each attempt to its own temp artifact; validate schema, ID, counts, checksums before publish.
5. Designated publisher accepts ≤1 valid result per unit (tested FS commit protocol—ordinary rename can overwrite; on object store use conditional writes/versioning/transactional metadata, never copy+delete as "atomic").
6. On lost ack after publish, read authoritative commit record and verify digest before retry (conflicting digest for deterministic unit = error to investigate).
7. Aggregate only when manifest has exact required units and passes checks. Resume submits only reconciled missing/failed units.

Reuse the engine/sink's built-in commit protocol rather than building a new framework (a "done" marker is not a cross-store transaction).

## Critical crash window

`request(task_id, attempt_id) → compute → write/validate temp → publish under task_id → ack`

- Fail **before** publish → safe replay if inputs/effects allow.
- Fail **after** publish, before ack → outcome unknown; inspect authoritative state before replay (check-then-insert without atomic conditional semantics races).

## Completion receipt

```text
Target/version & run ID: verified / missing evidence
Contract: ownership, scope, unit/invariant, partitions, effects, commit/retry, data paths, bounds (flag gaps)
Units: expected N; committed-valid K; failed F; unresolved/active U
Reconciliation: disjoint IDs covering manifest; extras/conflicts listed
Correctness: baseline/tolerance & artifact validation
Performance: units/time; staging/queue/compute/commit breakdown; peak resources
Fault checks: duplicate, cancel, recovery outcomes (list untested branches + reasons)
Cleanup/outstanding: owned jobs, leases, scratch, unconfirmed commits
Next action: safe resume/cancel/recovery step + required authority
```
