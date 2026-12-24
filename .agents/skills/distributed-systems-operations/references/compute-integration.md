---
metadata:
  prototype-desk-cases-added: "2026-10-28"
  review-after: "1–2 authorized uses or 2027-01-15"
  maintenance-review: "Review after 1–2 authorized uses; retain counterexamples."
---

# Compute Integration

Apply to an already-chosen pool, task runtime, HPC allocation, or data engine. Establish [run-contract.md](run-contract.md) first; see [sources.md](sources.md) for platform citations.

## 1. Partition by correctness and cost

**Output & decision contract (before fan-out):** Declare what must survive: *one aggregate decision*, *every qualifying item*, or *complete counts/diagnostics*.
- When collecting every match, short-circuit checks *within an item*, not across other items. Required full histograms still need all observations. Inspect existing lazy/native predicates before assuming short-circuiting is absent [C13].
- Pure boolean merges need identity + decisive value: AND (`all`, identity true, stops on false); OR (`any`, identity false, stops on true). For "at least k" (`s` matches, `r` known remaining): true if `s >= k`, false if `s + r < k` (never apply false bound if `r` is unknown). Merge counts (or counts saturated at k), not per-partition threshold booleans. Regrouping needs an associative merge with compatible identity; preserve ordering/tie rules for witnesses [C13].
- Push cheap decisive checks before expensive transforms when side effects/ordering/evidence permit; remote filters may need local rechecks when data mutates [C16]. Timeouts/errors are *unresolved*, never false or empty partitions. Decisive booleans never waive coverage, audit, error, or commit checks.
- Generic future cancellation need not stop running work [C14]; keep task/item IDs, ignore late results only when contract allows, and reconcile effects (§4). Never kill a shared pool to reject one item.

**Worker boundaries:**
- Keep inputs serializable and small (IDs, paths, config—not live DB clients, locks, or large closures). Initialize process-local clients/models in workers.
- Verify partition coverage, ordering, joins, overlap/halos, and reduction semantics (compare FP reductions within declared tolerance).
- Batch tiny units to amortize scheduling/serialization; split skewed stragglers. Reuse immutable assets at worker/node level. Stateful actors retain RAM, not durable state.

## 2. Bound execution and demand

Running slots ≠ outstanding submissions. Bound queued descriptors/futures/results and stream completed outputs (e.g., Ray `ray.wait` pending window [C1]; calling `ray.get` per submission serializes).
- Start from `worker_processes × native_threads_per_process ≤ C` (minus coordinator load). Cap nested BLAS/OpenMP/data-loader threads, ranks, GPU processes, and simultaneous jobs. Scheduler CPU/GPU labels ≠ hard RAM/VRAM isolation—verify and measure.
- Budget peak concurrent chunks, temp copies, serialization buffers, object store, spill, and metadata ops (not input size alone).

## 3. Move references, minimize transfers

Resolve paths from each worker's perspective (shared FS vs. node-local scratch vs. object storage). Copy durable results/checkpoints before scratch eviction. Avoid embedding huge objects in task graphs [C2]; cache ≠ recovery copy. Pass stable references (IDs, paths, digests), and persist large descriptor inventories as a single manifest URI instead of serializing bulk collections through coordinators.

## 4. Treat failures by effect

| Observation | Action |
|---|---|
| Transient read/network error, no visible effect | Bounded retry with deadline/backoff if permitted |
| Bad input/schema, deterministic code error | Record failing ID; stop/quarantine per policy (no infinite retries) |
| OOM / repeated worker kill | Inspect resource/partition evidence; don't blindly scale or migrate crashing task |
| Timeout / lost ack during write | Outcome unknown; **reconcile commit/request ID before replay** |
| Coordinator/driver loss | Reconstruct from durable manifest/commits/checkpoints |
| Cancelled job/task | Track remaining descendants/late effects; cancel ≠ rollback |

Make side effects idempotent or sink-commit controlled. Combined framework retries + wrappers + requeues + speculative attempts multiply execution—bound the total. Separate logical task ID, attempt count, and replicate ID.

## 5. Observe useful work & tune one bottleneck

Record queue delay, staging/startup, compute, shuffle/transfer, publication, skew, errors/retries, and committed-valid outputs (incl. failed/duplicate attempts). Audit frequent-path cost as **calls × cost per call** (incl. growing retained-state scans). Incremental accounting requires a reconciliation contract and bounded overshoot—never drop safety checks for speed. Tune one lever at a time; roll back concurrency increases that lower useful throughput.

## 6. Resume safely

Inventory expected units, valid commits, active attempts, and incomplete work. Verify input/config/env compatibility before reusing checkpoints/cache. Resume only reconciled missing/failed units and re-validate the full aggregate. For local execution, protect multiprocessing entrypoints, verify start method, and cap nested threads. See [platform-quirks.md](platform-quirks.md).

## Desk cases
- **Representative:** Retain valid windows; reject each window on first invalid symbol (skip encoding) while still processing all other windows.
- **Boundary:** If exact counts of every invalid symbol are required, boolean verdicts are insufficient—finish counting; if workers block sending results, inspect downstream before shrinking tasks.
- **Unavailable runtime:** Mark partition/merge, cancellation, and measurement checks `UNVERIFIED`.
