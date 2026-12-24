# Performance & Scalability Redesign

Use when breaching latency SLOs, exhausting DB connection pools, preparing for peak load, or reducing infra cost.

## Phases

1. **Profiling & Diagnostics:** Collect flame graphs, APM traces, slow query logs, GC metrics; baseline p50/p95/p99 and utilization. If throughput stalls while queries look fast, measure **at the connection pool** (wait to acquire vs hold time vs SQL exec time; see [OTel DB metrics](https://opentelemetry.io/docs/specs/semconv/db/database-metrics/)).
2. **Bottleneck Categorization:** Isolate CPU, storage I/O, network, locks, memory leak, or finite pool. For pool waits/exhaustion, rank callers by **total connection hold time (connection-seconds)** — many short transactions can starve a pool worse than one slow query.
3. **Redesign Strategy:** Fix indexes/N+1 queries first, shorten transactions/round trips, then add caching, read replicas, sharding, or async queues. When tuning a concurrency limit, vary only the limit under the same workload and keep only if correct completions improve without degrading neighbors (low CPU alone ≠ raise limit).
4. **Load Testing:** Run k6/Locust at 2–5× peak in staging. Measure neighboring callers too. **Count correct outcomes** (valid completions vs legitimate refusals vs errors) — refusing every request yields great p99! Verify final state for lost/duplicate work.
5. **Canary Deployment:** Progressive rollout with automated stop criteria for invariant violations as well as p95/p99 and error rates; use verified recovery for stateful changes.

## Deliverables & Pitfalls

- [ ] Profiling baseline & bottleneck classification
- [ ] Redesign ADR (only when canonical ADR threshold met)
- [ ] Staging load test (correct completions, refusals, errors, p95/p99)
- [ ] Canary stop criteria & verified stateful recovery path

**Pitfalls:** Don't blame the first caller reporting timeouts without hold-time breakdown; never cache over unindexed/N+1 queries; measure baseline before optimizing. **Approvers:** Performance Lead, DBA, Platform Architect.
