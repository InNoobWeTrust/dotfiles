# Performance & Scalability Redesign

## When
Triggered when breaching latency SLOs, encountering DB connection exhaustion, preparing for peak traffic events, or addressing high cloud infrastructure bills. Use this workflow to systematically resolve bottlenecks.

---

## Phase 1 — Profiling & Diagnostics
```mermaid
flowchart LR
    Metrics[Telemetry Traces] --> APM[APM / Slow Query Logs] --> Flame[Flame Graphs / GC Metrics]
```
**Do:**
- Collect flame graphs, distributed APM traces, DB slow query logs, and garbage collection metrics.
- Establish baseline latency (p50, p95, p99) and resource utilization metrics under production load.
- If throughput stalls while individual queries look healthy, measure **at the pool where callers queue** (application driver or proxy backend). Separate time waiting to acquire a connection, time from acquisition to release, and SQL execution time. A transaction can hold a connection between fast statements. See [database pool wait and use metrics](https://opentelemetry.io/docs/specs/semconv/db/database-metrics/).
**Ask:**
- What empirical diagnostic data isolates the exact component causing performance degradation?

---

## Phase 2 — Bottleneck Categorization
```mermaid
graph TD
    Diagnostic[Root Cause] --> CPU[CPU-Bound]
    Diagnostic --> IO[I/O-Bound]
    Diagnostic --> Net[Network-Bound]
    Diagnostic --> Lock[Lock Contention]
    Diagnostic --> Mem[Memory Leak]
```
**Do:**
- Identify the constrained resource: CPU, storage I/O, network, locks, memory, or a finite pool such as database connections.
- Trace resource starvation down to specific queries, inefficient loops, or thread pool blockages.
- If callers wait for a connection or are turned away by a full pool, group **total connection hold time** by business operation over the same traffic window. Use bounded operation labels on pool traces or SQL tags observed at the proxy. Rank callers by connection-seconds: many short transactions can occupy more of the pool than one slow query. Check acquisition failures as well as waits; if all callers acquire promptly during the stall, investigate the next queue.
**Ask:**
- Which resource has a growing queue, and who is using it while other callers wait?

---

## Phase 3 — Redesign Strategy
```mermaid
flowchart LR
    Opt[Query / Code Tuning] --> Cache[Redis Caching] --> Scale[Read Replicas / Async Queues]
```
**Do:**
- Implement targeted fixes: query optimization, Redis caching, read replicas, sharding, or async queues.
- If other callers account for most of the connection time, shorten their transactions or remove unnecessary database round trips, then remeasure pool wait.
- If work waits or is turned away at a configured concurrency limit, identify what it protects and measure headroom there. In an authorized test, vary only the limit under the same workload. Keep the change only if correct completions improve without degrading neighboring callers. Low CPU alone does not justify raising it.
- Restructure blocking calls into non-blocking asynchronous event processing.
**Ask:**
- Does caching solve the underlying bottleneck, or does it merely mask un-indexed or flawed queries?

---

## Phase 4 — Load Testing
```mermaid
flowchart LR
    Staging[Staging Env] --> Load[k6 / Locust Load Test] --> Target[Check correct completions and tail latency]
```
**Do:**
- Execute realistic load and stress testing using k6 or Locust in staging environments.
- Verify target throughput (RPS), p95/p99 latency bounds, and failure modes under 2x-5x peak load.
- For a shared database, compare completed operations per second, pool wait, and neighboring callers' tail latency under the same workload mix. A change that improves one operation at the cost of a neighboring one has moved the bottleneck, not removed it.
- **Count correct outcomes in the burst.** Separate valid completions, legitimate refusals and errors. A path that refuses every request can have excellent p99 latency. Compare final state with the workload’s expected results to catch both lost and duplicate work.
**Ask:**
- At the target workload, did the system meet throughput and tail-latency goals **and** preserve the business invariants?

---

## Phase 5 — Canary Deployment
```mermaid
flowchart LR
    Rollout[Canary cohort] --> Decision{Correct outcomes and SLOs met?}
    Decision -->|No| Stop[Stop promotion and use verified recovery]
    Decision -->|Yes| Expand[Expand to next cohort]
```
**Do:**
- Perform progressive canary deployment with real-time automated telemetry monitoring.
- Set canary stop criteria for invariant violations as well as p95/p99 latency and error rate; use the verified recovery path for a stateful change.
**Ask:**
- Can the canary distinguish a valid rejection from lost or duplicate work before promotion?

---

## Deliverables
- [ ] Profiling baseline report (Flame graphs, APM, slow query logs)
- [ ] Bottleneck classification & root cause analysis
- [ ] Performance-redesign ADR only when the canonical ADR threshold is met
- [ ] Staging load test report with correct completions, legitimate rejections, errors and p95/p99 latency at the stated workload
- [ ] Canary promotion and stop criteria, with a verified recovery path for stateful changes

## Pitfalls
| Temptation | Mitigation |
|---|---|
| Blaming the caller that first reports pool timeouts | Compare acquisition wait and hold time by caller alongside traces and slow queries; identify which operation kept the scarce connections occupied |
| Caching over flawed queries | Fix database indexes and N+1 queries before introducing caching |
| Premature optimization | Measure baseline first; optimize only proven bottlenecks exceeding SLOs |

## Approvers
Performance Lead, DBA, Platform Architect
