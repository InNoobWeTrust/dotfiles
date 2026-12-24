# Composable Data Stack: Ibis + DuckDB

Default Python data engineering/science stack: **Ibis** (`ibis-framework`) portable lazy DataFrame API + **DuckDB** embedded vectorized OLAP engine + **Apache Arrow** (`pyarrow`) zero-copy interchange.

## Conditional engine: Apache DataFusion

Keep **DuckDB** as the general local-analytics default. Consider **Apache DataFusion** (Rust/Arrow query engine) when embedding queries in Rust/Arrow apps needing custom table providers, functions, optimizer rules, or operators. Retrieve `reason-datafusion-embedded-analytics` from [code-reasoning.csv](../../assets/code-reasoning.csv) (candidate, not adoption authority).

Python options: `datafusion` (`SessionContext`) or `ibis-framework[datafusion]` (`ibis.datafusion.connect()`). Verify required ops, types, null/timestamp/decimal semantics, connectors, and memtable support on exact versions (do not assume DuckDB parity). Core DataFusion is single-process threaded (not distributed, OLTP, orchestrator, or provenance); **Ballista** (distributed) and **Comet** (Spark accelerator) require separate justification.

**Agent-exposed queries & trial:** App owns security — reject unneeded DDL/DML (e.g. Rust `SQLOptions`), disable URL tables unless required, restrict FS/object-store creds. Set CPU, timeout/cancellation, memory, and spill-disk budgets (memory pool ≠ hard total-process bound; use process/container limits). Verify spill per query. Without authorized packages, return a fit assessment + trial proposal (exact versions, identical inputs, timing, peak memory, spill) — never auto-install or migrate.

Sources: [DataFusion](https://datafusion.apache.org/) · [FAQ](https://datafusion.apache.org/user-guide/faq.html) · [Python](https://datafusion.apache.org/python/) · [Ibis backend](https://ibis-project.org/backends/datafusion/) · [Security](https://datafusion.apache.org/library-user-guide/securing-datafusion.html)

## Architecture & Why

| Legacy Trap | Problem | Composable Stack Fix |
|---|---|---|
| Pandas | Single-threaded, eager, 5–10× RAM bloat, index friction, OOM | **Ibis** lazy relational DAG compiled/pushed down to backend |
| Isolated Polars | Proprietary dialect; cannot push down to remote warehouses | **Ibis** compiles identically to DuckDB, Snowflake, BigQuery, ClickHouse, Postgres, Trino |
| Premature PySpark | Heavy JVM/cluster cost for workloads fitting 1 node | **DuckDB** vectorized out-of-core streaming directly on Parquet/CSV/JSON/Arrow/Iceberg/Delta |
| Dialect silos | String SQL locked to one DB | Swap only `con = ibis.connect(...)`; transform code stays unchanged |

```text
Ibis (lazy typed DataFrame API) -> DuckDB / Cloud Warehouse (execution) -> Arrow (zero-copy ML/downstream)
```

## Standard Recipes

```bash
uv add "ibis-framework[duckdb]" pyarrow
```

```python
import ibis

# 1. Lazy direct scan (no ETL ingestion)
con = ibis.duckdb.connect()
events = con.read_parquet("data/events/*.parquet")
users = con.read_csv("data/users.csv")

# 2. Relational transform (still lazy)
summary = (
    events.join(users.filter(users.status == "active"), events.user_id == users.id)
    .filter(events.event_time >= ibis.date("2026-01-01"))
    .group_by(["country", "device_type"])
    .aggregate(total_events=events.count(), unique_users=events.user_id.nunique(), total_revenue=events.revenue.sum())
    .mutate(revenue_per_user=ibis._.total_revenue / ibis._.unique_users)
)
print(ibis.to_sql(summary))

# 3. Window function
w = ibis.window(group_by="country", order_by="event_date", preceding=6, following=0)
rolling = summary.mutate(rolling_7d_revenue=summary.total_revenue.mean().over(w))

# 4. Explicit terminal materialization
con.to_parquet(rolling, "output/rolling_stats.parquet")  # out-of-core stream
arrow_table = rolling.to_pyarrow()                       # zero-copy Arrow
small_df = rolling.limit(100).execute()                  # small summaries only
```

## Out-Of-Core Memory Tuning

```python
con.raw_sql("""
    SET memory_limit = '16GB';
    SET max_temp_directory_size = '100GB';
    SET temp_directory = '/tmp/duckdb_temp';
    SET threads = 8;
""")
```

Avoid `.execute()` on large tables (pulls everything into RAM as Pandas). Stream sinks via `con.to_parquet(...)` or `con.to_csv(...)`.

## Anti-Patterns & Checklist

- Avoid eager `pd.read_csv`/`read_parquet` on large data, row loops (`iterrows`/`itertuples`/`apply(axis=1)`), MultiIndex slicing, string-interpolated SQL, and premature PySpark.
- [ ] Lazy scans (`read_parquet`/`read_csv`), no row iteration, composable Ibis expressions, explicit terminal materialization.
- [ ] Functions accept `con: ibis.BaseBackend` so engines swap cleanly.
- [ ] Large outputs stream to disk sinks.
