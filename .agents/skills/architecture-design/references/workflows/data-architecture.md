# Data Architecture Design

Enterprise data warehouse/lakehouse platforms, real-time streaming, or data mesh. For bounded analytical/scientific pipeline stack selection or inspectable DAGs, use `../dataflow-stack-selection.md` instead.

## Phases

1. **Data Domain Modeling:** Conceptual, logical, and physical ER models aligned with bounded contexts, keys, normalization, and read/write patterns.
2. **Engine & Storage Selection:** Match access pattern — OLTP (Postgres), embedded OLAP (**DuckDB** for <5–10TB local/single-node before cloud DW/Spark), cloud columnar OLAP (Snowflake/BigQuery/ClickHouse), document/graph/time-series. Consider **Ibis** for portable Python expressions (verify backend semantics) or readable SQL/dbt for SQL-first contracts. Isolate analytics from OLTP.
3. **Ingestion & Pipeline Architecture:** ETL/ELT, CDC, streaming (Kafka/Flink), or Composable Lakehouse (Parquet/Iceberg + DuckDB + Ibis). Ensure idempotency, retry safety, and out-of-order/late-event handling.
4. **Data Governance:** Data contracts, schema registry blocking breaking drift, lineage (e.g., OpenLineage), automated quality checks (e.g., Great Expectations).
5. **Storage Lifecycle:** Time partitioning, indexing, hot/warm/cold tiering, retention, anonymization, and regulatory deletion.

## Deliverables & Pitfalls

- [ ] Conceptual/logical/physical ER models & data ownership
- [ ] Engine benchmark & ADR (only when canonical threshold met)
- [ ] Ingestion topology, data contract, lineage & schema registry
- [ ] Storage lifecycle, partitioning & compliance retention policy

**Pitfalls:** Running analytics on OLTP; premature distributed clusters; dialect lock-in without verified portability; ungoverned data swamp; uncontrolled schema drift. **Approvers:** Chief Data Architect, Data Eng Manager, Analytics Lead.
