# Python Default Stack

**Greenfield defaults only.** Existing projects win: inspect `pixi.toml`, `Makefile`, `pyproject.toml`, and CI first. Never migrate a Pixi/`ty` project to `uv` or replace `ty` with Pyright/mypy.

## Code style — `python-ruff`

Follow applicable [PEP 8](https://peps.python.org/pep-0008/) and [PEP 257](https://peps.python.org/pep-0257/) conventions with [Ruff formatting](https://docs.astral.sh/ruff/formatter/) (default [line length 88](https://docs.astral.sh/ruff/settings/#line-length), an explicit exception to PEP 8's 79). Check with `ruff format --check <files>`; run `ruff check --select I <files>` separately if import sorting is required. Carry the resolved [style contract](../style-policy.md) to reviewers.

## Baseline & Manifests

- `pyproject.toml` + `uv` (or single unified `pyproject.toml` with `[tool.pixi.*]` tables for Conda/CUDA/binary deps — avoid split `pixi.toml` + `pyproject.toml`).
- Ruff for lint/format; Pyright (`strict`) or mypy (`strict = true`) for greenfield (`ty check` if already configured).
- `pytest` (`pytest-asyncio` only for async tests); `coverage.py` if required. Prefer stdlib for small scripts (`pathlib`, `logging`, `argparse`, `json`).

## Types, Boundaries & App Capabilities

- Annotate public APIs, domain data, and non-trivial internals. `TypedDict` for shaped mappings; frozen/standard `dataclass` for already-validated internal records; **Pydantic v2** for runtime boundary validation/parsing/serialization (not every local value).
- `pydantic-settings` `BaseSettings` for config (env vars authoritative; pass explicit `env_file=...` only when required — never auto-discover `.env`).
- **CLI/TUI:** Typer + Rich + Textual (inline: InquirerPy); validate external input with Pydantic/explicit checks. See [CLI & TUI Stacks](cli-tui-stacks.md).
- **Web/DB/Obs:** FastAPI + Pydantic; SQLAlchemy 2 typed mappings + Alembic (unless direct drivers fit better); OpenTelemetry + stdlib `logging`/structlog.

## Data Workflows: Composable Data Stack

Default to **Ibis + DuckDB + Arrow** (`ibis-framework[duckdb]`, `pyarrow`) over legacy Pandas, isolated Polars, or dialect silos. Details & recipes: [python-data-stack.md](python-data-stack.md). For Rust/Arrow-native custom engines, see [Apache DataFusion](python-data-stack.md#conditional-engine-apache-datafusion).

| Use case | Default | Why |
|---|---|---|
| Local ETL / exploration / scripts | **Ibis + DuckDB** | Lazy portable DataFrame, out-of-core streaming, zero-ETL Parquet/CSV/Arrow |
| Cloud warehouse / lakehouse | **Ibis (warehouse backends)** | Same expressions pushed down without rewrite |
| In-memory ML interchange | **Apache Arrow (`pyarrow`)** | Zero-copy handoff |
| Local function DAG | **Hamilton** | Typed transforms without distributed runner |
| Reproducible project catalog | **Kedro** | Structure & dataset cataloging |
| Asset-centric lineage | **Dagster** | Durable tables/files as primary product |
| Scheduled control plane | **Prefect** / **Airflow** | Pair with execution engine (not DataFrame engines) |
| Warehouse SQL modeling | **dbt Core** / **SQLMesh** | Automated lineage & testing |
| Massive batch (>5–10TB) | **PySpark** / **Ray** | Only when single-node DuckDB/warehouse pushdown is insufficient |
| Stateful streaming | **Bytewax** / **Beam** | Verify SDK/runner capability matrix before Beam |

Avoid `pythonflow` (obsolete). Weigh volume, batch/streaming, platform, lineage, pushdown, state/retry, and ops capacity together.

## HPC and Edge Execution

Packaging (Pixi/`uv`) ≠ execution. Discover the site before coding:
- **Runtime/modules** (`module avail`), **scheduler** (Slurm/PBS/LSF/none), **allocations** (partitions, flags, walltime, arrays), **container runtime** (Apptainer/Docker/Podman/none), **GPU** (host driver/CUDA/ROCm), **I/O paths** (read-only data vs scratch/cache quotas), **network** (offline compute nodes need pre-bundled wheels/channels), **quotas**.
- **Smoke-test gate:** Requires site permission, user authorization, and an allocated compute node (never login node); otherwise report "GPU/compute execution unverified". Verify env activation, bind paths, GPU access, and clean exit before large runs.
- **Slurm specifics:** Map `$SLURM_ARRAY_TASK_ID` to inputs; gate downstream with `--dependency=afterok:<job_id>`; set explicit `#SBATCH` limits and log paths; review via `sacct`; least-privilege container bind paths; bind interactive notebooks to `127.0.0.1` via approved portal/SSH tunnel.

Sources: [Ibis](https://ibis-project.org/) · [DuckDB](https://duckdb.org/docs/) · [Arrow](https://arrow.apache.org/docs/python/) · [uv](https://docs.astral.sh/uv/) · [Ruff](https://docs.astral.sh/ruff/) · [Pixi pyproject](https://pixi.prefix.dev/latest/python/pyproject_toml/)
