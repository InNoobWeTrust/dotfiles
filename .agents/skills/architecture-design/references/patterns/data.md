# Data Patterns

Search tags with `rg`.

### Data Mesh
<!-- tags: data-mesh, domain-driven, decentralized, data-product, federated-governance -->
`Domain A/B → Data Products → Federated Governance → Consumers`.
- **Use when:** Large orgs need decentralized, domain-owned analytical data. **Skip:** Small teams or central warehouses suffice.
- **Tradeoffs:** Autonomous scaling vs high governance/ops overhead. **Key decision:** Data product contracts & self-serve platform.

### Data Lake / Lakehouse
<!-- tags: data-lake, lakehouse, object-storage, parquet, analytics, big-data -->
`Raw Sources → Lake Store → Processing Engine → BI / ML`.
- **Use when:** Raw unstructured/semi-structured/structured data at scale. **Skip:** Low-latency ACID OLTP.
- **Tradeoffs:** Low storage cost & schema flexibility vs data swamp risk & query latency. **Key decision:** Format (Parquet/Iceberg) & engine (DuckDB/Spark/Trino).

### Polyglot Persistence
<!-- tags: polyglot-persistence, database-per-service, multi-model, storage-optimization -->
`App → Postgres (ACID) / Redis (Cache) / Elasticsearch (Search)`.
- **Use when:** Bounded contexts need distinct storage engines. **Skip:** Single RDBMS suffices.
- **Tradeoffs:** Optimal per-domain queries vs ops complexity & cross-DB consistency (CDC vs domain events).

### Database Sharding
<!-- tags: database-sharding, horizontal-partitioning, shard-router, database-scaling -->
`Shard Router → Shard 1 (1–1M) / Shard 2 (1M–2M)`.
- **Use when:** Single-node write throughput/capacity exceeded. **Skip:** Vertical scaling works or complex cross-shard joins needed.
- **Tradeoffs:** Write scale & fault isolation vs cross-shard queries & resharding. **Key decision:** Hash vs range key.

### Materialized Views
<!-- tags: materialized-views, read-model, query-optimization, pre-computation, caching -->
`Events → Projector → Read Model ← Query API`.
- **Use when:** Complex joins/aggs need low-latency reads. **Skip:** Immediate consistency required or constant churn.
- **Tradeoffs:** Fast reads vs staleness window & storage cost. **Key decision:** Refresh trigger (on-write, scheduled, CDC).

### Composable In-Process OLAP (Ibis + DuckDB)
<!-- tags: composable-olap, duckdb, ibis, embedded-analytics, columnar, lakehouse, arrow -->
`Parquet/Iceberg/S3 → DuckDB (In-Process) → Ibis → API/BI/ML (or Cloud DW pushdown)`.
- **Use when:** Analytical querying, feature engineering, local-to-cloud pipelines (<5–10TB) without cluster overhead. **Skip:** Multi-region OLTP or petabyte streaming.
- **Tradeoffs:** Zero infra, vectorized speed, out-of-core streaming, portable expressions vs single-node bounds.

### State Locking & Mutual Exclusion Hierarchy
<!-- tags: locking, mutual-exclusion, lockfile, concurrency, advisory-lock, distributed-lock -->
Choose the lowest sufficient tier:
1. **Single-host / CLI / local file:** Git atomic lockfile (`O_CREAT|O_EXCL` + atomic `rename` + `atexit`/signal trap). Zero external deps; non-blocking readers.
2. **Relational DB:** DB advisory lock (`pg_advisory_lock`) or row lock (`SELECT FOR UPDATE`) / optimistic version col.
3. **Multi-node (no shared DB/disk):** Distributed lease with TTL + fencing token (Redis/etcd/Consul). Never introduce Redlock prematurely.
