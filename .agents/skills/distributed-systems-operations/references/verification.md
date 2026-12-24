# Verification, Scale-Up, and Incident Checks

Execute only within approved bounds and data policy. Destructive fault injection requires authorized isolated targets—never disrupt a shared cluster.

## Evidence ladder

1. **Inspection:** Target ID, versions, effective config, ownership, credential scope, I/O paths (docs ≠ live inspection).
2. **Single unit:** Imports, env, data access, correctness, output commit vs. baseline/tolerance.
3. **Bounded concurrency:** Coverage, duplicates, skew, peak resources, end-to-end throughput on fixed representative input matching accumulated-state size (include late/no matches, early/late decisive cases, empty partitions, errors, required counts). Observe coordinator/drain waits before tuning.
4. **Failure/recovery:** Relevant matrix rows on synthetic data in an isolated target (if unauthorized → `NOT RUN`, constrain claims/scale-up).
5. **Handoff:** Reconcile effects, active work, artifacts, resume/cancel path. Required unperformed check = `UNVERIFIED`.

## Failure matrix (pick relevant rows)

| Scenario | Observable pass |
|---|---|
| Duplicate task/request | One intended effect (or documented tolerance); attempts retained |
| Crash before publish | No partial artifact accepted; bounded replay allowed |
| Publish ok, ack lost | Reconciliation finds prior effect; no duplicate charge/append/commit |
| Race / stale writer | Conditional commit/fencing rejects late writer; no silent overwrite |
| Worker lost / actor restart | Declared lineage/checkpoint recovery or explicit failure |
| Coordinator lost | Resume inventory rebuilt from durable state |
| Slow/skewed task / queue growth | Backpressure bound holds; stall observable |
| Cancel with active tasks | Owned work stops/drains; late effects blocked/reconciled; partials rejected |
| Quorum/storage down | Declared degraded/fail mode; no unsafe ack or retry storm |
| Offline concurrent edits / dup watch | App invariant & dedup hold, or conflict explicit |
| Watch compacted / old restore | Invalid cursor detected; version-specific relist runs |
| Corrupt/missing bytes | Retrieval fails visibly; surviving copy or tested backup restores |
| Restore / schema change | Compatibility & invariants checked; clients target recovered cluster only |

Add MPI rank-error/collective checks or ledger finality/reorg/signer checks when applicable (never improvise public-network faults/signing).

Report **performed**, **source-verified**, **desk-analyzed**, and **not run** separately; happy paths ≠ duplicate safety or recoverability.

## Incident response (real use)

1. Stop new owned submissions/writes when safety/budget threshold triggers; preserve logs/IDs/partials (never kill user sessions or unrelated jobs).
2. Classify outcome: failed, committed, or unknown—query authoritative state before replay.
3. Isolate failing layer (app, runtime, scheduler, network, storage, quorum, client recovery); repeated blind retries ≠ diagnosis.
4. Apply only approved scoped recovery (membership/restore/signing need specific operator procedure & authority).
5. Revalidate outputs/invariants, reconcile active/late attempts, and update the run contract.
