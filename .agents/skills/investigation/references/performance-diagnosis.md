---
metadata:
  prototype-added: "2026-10-28"
  sources-checked: "2026-10-28"
  review-after: "1–2 authorized uses or 2027-01-28"
  maintenance-note: "Curated prototype; review after 1–2 authorized uses."
---

# Performance Diagnosis: Avoid Work Before Adding Workers

For stalled services, slow batch jobs, pipelines, or reductions.
- **Input:** expected outputs (incl. audit/error behavior), current flow, representative input and retained-state size, observed timings, authorized inspection/resource bounds.
- **Output:** evidence-ranked limiting-path hypothesis, discriminating check, and correctness-preserving candidate (when supported). Absent profiler/deployment/workload access = `UNVERIFIED` + exact proposed check (never install, restart, or run unapproved reruns).

## 1. Locate Time and Waiting, Not Just Busy Resources

Define useful committed-output throughput and end-to-end latency. Map `read/decode → filter/transform → transfer/drain → reduce/write → publish/accounting` (incl. feedback/backpressure). Verify actual call sites—diagrams need not match process boundaries.

Measure stage service time, calls, queue depth/age, and CPU vs. waiting (USE for resources; TSA for threads [P1, P2]).
- A sleeping worker may lack input or block sending results; a full result queue points downstream, not automatically to fewer workers.
- Distinguish throttling, I/O, locks, and useful compute. Overlapping stage times don't sum to wall time; aggregate CPU hides one saturated core.
- **Shared pools:** In the same busy interval, measure acquisition wait, timeouts, and immediate pool-full refusals (zero-wait rejections happen!). Sum slot hold time (borrow → return, incl. gaps) by caller/operation and compare against correctly completed outputs. Zero-wait acquisitions throughout a stall → follow the next queue; unobserved borrowers/failures → request that evidence before ruling the pool out.
- **Concurrency ceilings:** Identify the protected resource. Change the ceiling only if work waits/rejects **at the ceiling** and the resource + other users have headroom; compare completions, latency, and neighbors under the same workload.

## 2. Audit the Algorithm and Required Work

- Specify required output contract: single decision, all matching records, ordered witness, or complete counts/evidence. Check existing lazy predicates and pushed-down filters first.
- Skip work only when contract-preserving: cheap decisive predicates before expensive transforms, reusable summaries, local partial aggregation, native/vectorized ops. Predicate reorder depends on dependencies, side effects, and evidence requirements [P3, P4].
- Estimate **invocations × cost/call** as input **and** accumulated output/cache/catalog size grow. Watch for repeated global scans, reconstruction, sorting, copying, serialization, metadata, logging, or accounting. A small empty-cache fixture cannot refute a state-size bottleneck.
- Compare rival causes: worker compute, source starvation, coordinator housekeeping, ordered head-of-line blocking, reducer/writer capacity, shared storage saturation. Name a disconfirmer for each leading hypothesis. More workers/smaller tasks can worsen sink pressure.
- **Parallel reductions:** Require partition coverage, associative merge/identity, empty-input behavior, per-item vs. global stopping, unknown/error policy, and output completeness. Hand off execution design; a scheduler won't fix a bad algorithm.

## 3. Test One Supported Change, Preserving Safeguards

Compare baseline and one candidate with identical input, output criteria, env, resource limits, and accumulated-state size—incl. startup, transfer, drain, publication, and validation. Record work avoided (calls/bytes/obs), wall time, peak memory, queue waits, and valid output equivalence (incl. no-match/late-decision/skewed cases and bounded small/large retained-state cases).

- Never disable quotas, validation, diagnostics, or recovery bookkeeping to win a benchmark.
- Incremental summaries need reconciliation; less frequent guard checks need a proven worst-case overshoot bound within reserve.
- Reprofile end to end after the change (bottleneck may move). Local speedup ≠ full-scale resolution. Report `NOT RUN` branches and residual complexity.

## Desk Check & Sources

- *Representative:* workers run lazy rejection yet block sending results while a per-item guard scans accumulated outputs → check guard calls/cost vs. state size before adding workers.
- *Counterexample:* output needs every invalid-symbol count → stopping at first rejection loses required data.
- **P1:** [Gregg, USE](https://www.brendangregg.com/usemethod.html) — resource utilization/saturation/errors.
- **P2:** [Gregg, TSA](https://www.brendangregg.com/tsamethod.html) — per-thread CPU/lock/I/O/idle state.
- **P3:** [PostgreSQL FDW planning](https://www.postgresql.org/docs/current/fdw-planning.html) — pushdown, clause ordering, recheck constraints.
- **P4:** [Java SE 21 Stream](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html) — short-circuit matching, associative reductions, ordering/side-effect limits.
