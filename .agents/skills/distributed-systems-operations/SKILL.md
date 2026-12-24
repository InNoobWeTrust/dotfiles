---
name: distributed-systems-operations
description: "Integrate, operate, or recover a chosen parallel runtime, distributed job, storage, or sync system (HPC, Spark, retries, replicas). Not runtime selection."
metadata:
  created: "2026-10-15"
  review-after: "1–2 real uses or 2027-01-15"
  lifecycle: "Stage 1: Prototype"
  maintenance-review: "Review after 1–2 real uses."
---

# Distributed Systems Operations

Operate an already-chosen distributed platform: throughput, valid results, and recoverable failures. Scheduler completion ≠ replica health ≠ application success.

**Contract:** Resolve project/input/scratch/output/log roots at runtime and verify worker visibility. Redact secrets and sensitive dataset IDs. Missing access → `UNVERIFIED` + next check (never install or fabricate). Grants no launch, transfer, billing, destructive, cluster-admin, key-custody, or signing authority.

## Workflow

1. **Inspect & pin:** Choose *integration*, *observe/tune*, or *recovery*. Read effective settings (cluster/chain ID, allocation, versions, digests, storage semantics, owner, active work). Recovery: preserve evidence first—**never rerun or restart as diagnosis**.
2. **Contract before fan-out/mutation:** Fix unit, partitions, stable ID, effects, commit point, retry/timeout, bounds, success check, and cancel owner. Load only needed tracks:
   - Workers/batch/HPC/map-reduce/early exit → [compute-integration.md](references/compute-integration.md)
   - Ray/Dask/Slurm/MPI/Spark/Hadoop/Nextflow → also [platform-quirks.md](references/platform-quirks.md)
   - Replicated storage/sync/locks/consensus/ledgers → [state-integration.md](references/state-integration.md)
   - Version guarantees → [sources.md](references/sources.md) · Template/receipt → [run-contract.md](references/run-contract.md)
3. **Smallest bounded path:** Reuse existing entrypoints; isolate pure work from publication, bound submissions, isolate outputs. Test 1 unit/1 worker, then bounded concurrency.
4. **Verify before scale-up:** Follow [verification.md](references/verification.md) (baseline incl. staging/queue/startup/aggregation). Test duplicates/recovery in an isolated target (else `UNVERIFIED`). Scale one limit at a time; never fault-inject shared services.
5. **Observe, reconcile & hand off:** Track running vs. pending, retries, commits, saturation, progress age. On timeout/lost ack, **reconcile sink/tx ID before resubmitting**. Cancel owned work only; return the [completion receipt](references/run-contract.md#completion-receipt).

## Stop conditions

- Unknown/wrong target, missing auth, secret leak, or residency issue → stop.
- Unknown duplicate/commit semantics or partition correctness → no fan-out or write retry.
- Budget/disk/RAM/queue/retry bound hit → stop new submissions; reconcile & cancel owned work.
- Uncertain quorum/validator safety, signer ID, history, or restore auth → preserve evidence; no force flags, auto membership repair, or live restore.
- Verification contradicts contract → don't scale or claim success.

## Anti-patterns

Unlimited calls → bounded window · Retry all timeouts → classify & reconcile · More workers → measure useful work/cost · Shared output file → per-unit + controlled commit · Exit 0 = valid data → validate outputs · Restart shared runtime → scope to owned units · Replica/CID = backup → retained copy + restore test · Lock/ledger = correctness → fence writes.
