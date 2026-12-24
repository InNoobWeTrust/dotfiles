# Inspectable Dataflow Stack Selection

Focused selection guide for analytical/scientific pipelines, notebook transformations, and code-derived DAGs / auditable data flow.

**Inputs:** repo conventions, representative transform code, source/output contracts, execution env, inspection needs. **Output:** short researched stack recommendation (current flow, visibility gap, smallest adequate option, alternatives/fit, sources/constraints, custom insufficiency). Stop at research/suggestions if requested. Require **explicit human stack approval** (task/scope/revision/receipt) before design, interfaces, pilot plans, or code. **Backward compatibility is OFF** unless root docs enable it with scope.

## Selection sequence

1. **Map one real flow:** sources → transforms → consumers; mark I/O, mutation, materialization, failures.
2. **Name the visibility gap:** notebook cells, Python functions, SQL relations/models, column expressions, or run provenance.
3. **Compare smallest adequate options** below (repo constraints win; never install just because listed).
4. **Define an inspection contract:** graph + source identity, node contracts, checks, run receipts. Propose one bounded pilot, not a full migration.

## Layer ownership

| Layer | Owns | Not a substitute for |
|---|---|---|
| DuckDB / engine | Relational query execution | Pipeline structure or provenance |
| Ibis | Typed lazy relational expressions in Python | Multi-artifact DAG or automatic backend parity |
| marimo | Reactive notebook cell deps | Lineage inside one large SQL/Python cell |
| Hamilton | Python function/node DAG | DB engine, scheduler, or hidden-effect audit |
| dbt | Relational model DAG, tests, docs | Ingestion, streaming, cluster lifecycle |
| Dask / Slurm / scheduler | Parallel/distributed execution | Result correctness or reproducibility |

For custom Rust/Arrow embedded engines, **Apache DataFusion** is a conditional candidate (in-process, not distributed/OLTP/orchestrator/provenance; Ballista/Comet need separate justification). Keep DuckDB default; verify ops/types/versions, restrict untrusted SQL/FS/object-store access, set CPU/timeout/memory/spill limits.

## Decision table

| Option | Prefer when | Inspectable | Reject / cost |
|---|---|---|---|
| **Plain functions + SQL/Ibis + marimo** | Small stable pipeline | Function contracts, expr plans, cell graph | Manual cross-module provenance; large cells hide deps |
| **Hamilton (± Ibis)** | Branching reusable Python transforms/features | Function/node DAG, upstream/downstream impact | Wiring convention; hidden reads/mutation weaken graph |
| **dbt + DuckDB/warehouse** | SQL-first relations with stable grains & shared consumers | `ref`/`source` DAG, compiled SQL, tests, manifest | YAML/Jinja/incremental state overhead; poor for per-record loops |
| **Hamilton + dbt** | Substantial Python flow **and** substantial SQL model layer | Both graphs with explicit artifact boundary | Two graphs/configs/owners; never duplicate transforms |

Default: improve names, module boundaries, and explicit inputs/outputs first.

### Hamilton guardrails
- Name nodes after data/products, typed params/returns, no hidden global reads or input mutation (Hamilton doesn't enforce immutability).
- Generate graphs (`display_all_functions` / `visualize_execution`) labeled as definition/plan graphs, not run proof. Imports must stay free of expensive side effects.
- Returning Ibis keeps SQL lazy; materialize deliberately at outputs. Function graph ≠ column lineage.
- Leave caching off unless reuse + invalidation are specified (same path + changed contents = stale cache). Preserve no-overwrite/receipt contracts.

### dbt guardrails
- Use `source`/`ref` (never hard-coded downstream names). Document **grain**, key, units, join cardinality, null policy.
- Prefer direct SQL over deep macros; test conservation totals, join fan-out, ranges, invariants. Keep definition artifacts separate from run artifacts.
- **Version-sensitive:** dbt Core 1.x + `dbt-duckdb` vs Rust dbt v2 (ADBC) differ — verify driver, adapter, license, env. Note dbt v2 supports local column lineage (`dbt compile --generate-info-schema --static-analysis strict` + `dbt show --info column_lineage`).
- Define/validate how SQLite/file inputs become queryable sources.

## Minimum inspection contract (pilot)

- **Graph:** code-derived view linking to definitions; separate expected vs observed.
- **Source identity:** pinned revisions/content digests + schema + completeness/partial status (path alone ≠ identity).
- **Node contracts:** grain, keys, units, cardinality, null policy, side effects/materialization.
- **Checks:** small known-output fixture + failure case (changed source at same path, join fan-out, missing metadata, partial scan).
- **Run evidence:** code/env identity, params/seeds, statuses/errors, tests, output identities; label cached/partial outputs.
- **Ownership:** single owner per transformation/orchestration; connect hybrid graphs via identified artifacts + receipts.

Keep artifacts local; avoid secrets/controlled payloads in shared diagrams/logs.

## Worked example (NTv3 POC)

`pilot_eda/runner.py` parses headers via Dask → coordinator-owned SQLite; `eda.py` runs large `ANALYTICS_SQL` imported/re-run by `export_report.py`. Cell graph hides SQL dependencies and puts reusable logic in a presentation module.
- **Lowest cost:** extract named SQL/Ibis transforms into shared module; keep marimo/DuckDB/Dask/Pixi.
- **Hamilton pilot:** if Python reuse/branching dominates. **dbt pilot:** if SQL relation lineage/tests dominate.
- **Not first move:** adopting both, replacing Dask/Slurm, or graphifying per-record scanner loops.

Sources: [Hamilton viz](https://hamilton.apache.org/concepts/visualization/) · [Ibis](https://hamilton.apache.org/integrations/ibis/) · [Immutability](https://hamilton.apache.org/concepts/best-practices/output-immutability/) · [Caching](https://hamilton.apache.org/how-tos/caching-tutorial/) · [dbt models](https://docs.getdbt.com/docs/build/sql-models) · [Tests](https://docs.getdbt.com/docs/build/data-tests) · [Lineage](https://docs.getdbt.com/docs/collaborate/column-level-lineage) · [dbt v2](https://duckdb.org/2026/09/22/dbt-fusion) · [dbt-duckdb](https://github.com/duckdb/dbt-duckdb)
