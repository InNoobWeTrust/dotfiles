# Parallel Compute Selection

Source-backed provisional selection brief — not permission to install, submit jobs, rent machines, or move data.

## 1. Frame the workload first

Obtain task, current impl, representative input, output-equivalence criterion, bottleneck evidence, CPU/RAM/GPU/storage, data-access policy, scheduler, and resource/cost limits. Without timings, propose a bounded profile check instead of asserting a speedup.

Separate layers: **runtime** (executes tasks) · **scheduler** (allocates resources) · **workflow engine** (tracks deps/runs) · **storage** (inputs/outputs). Adding a DAG library does not distribute execution; see [dataflow selection](dataflow-stack-selection.md).

Before adding workers/partitions, settle the output/reduction contract (decision-only vs full diagnostics, stopping rule, merge/identity, error behavior) and rule out repeated O(accumulated-state) coordinator work.

Classify work: **independent inputs/sweeps**, **partitioned arrays/tables**, **stateful services/actors**, **tightly coupled numerical (MPI)**, or **model training** (distinguish independent runs from distributed training; requires training contract for splits/eval/state/recovery).

## 2. Smallest fitting layer

| Need | Candidate | Condition / Watch out |
|---|---|---|
| Fits 1 machine | Vectorized engine (DuckDB), threads, bounded process pool | Identify CPU/I/O/RAM/GPU bottleneck first; GIL/serialization/memory costs |
| Independent HPC batches | Slurm job arrays [S1] | Cap concurrency; separate outputs; not shared memory or distributed reduction |
| Reproducible multi-tool pipeline | Nextflow (local/Slurm) [S2] | Orchestration only; verify storage & resume semantics |
| Chunked arrays/dataframes | Dask [S3] | Chunks must fit worker RAM; shuffle/graph overhead can erase gains |
| Remote tasks / stateful actors | Ray [S4] | Batch fine-grained work; measure transfers/placement |
| Existing large SQL/ETL estate | Spark [S5] | Driver/executor/shuffle ops cost; not for small local data |
| Existing Hadoop estate | HDFS + YARN + MapReduce [S6] | Separate layers; never deploy bundle just for parallelism |
| Frequent inter-rank comms | Site-supported MPI [S7] | Algorithm decomposition + interconnect measurements required |
| Public/decentralized compute | Separate provider diligence | Consensus/payment ≠ correctness, confidentiality, or speed |

## 3. Bound execution & recovery before any trial

1. **Keep a baseline:** Compare end-to-end (incl. staging, queue wait, startup), peak RAM, I/O, and output correctness.
2. **Mind serial fraction & oversubscription:** More workers cannot cut serial work; tiny remote tasks can be slower [S3, S4]. Avoid `array jobs × worker procs × BLAS threads`.
3. **Reads near data:** Budget chunk size and simultaneous resident chunks; don't serialize full datasets from coordinator [S3].
4. **Assume retries repeat side effects:** Stable task IDs, isolated temp outputs, validation, atomic publish. Scheduling ≠ exactly-once.
5. **Define failure contract:** Worker loss, retry cap, timeout, cancel, checkpoint/resume, partial cleanup, final aggregation. Array index order is never guaranteed [S1].
6. **Security:** Scope credentials; never expose unauthenticated clusters [S6]. External compute needs data-transfer, billing, and security approval.

## 4. Desk checks & handoff

- Batch tiny calls or improve local engine before distributing; frequent rank comms need MPI, not job arrays.
- Next authorized check: compare baseline vs one candidate on the same small approved input with fixed limits + correctness checks.
- **Handoff:** workload/evidence, chosen & rejected options, data placement, resource bound, correctness/retry contract, proposed measurement, unknowns, required authority.

Sources: [S1 Slurm arrays](https://slurm.schedmd.com/job_array.html) · [S2 Nextflow](https://docs.nextflow.io/en/latest/executor.html) · [S3 Dask](https://docs.dask.org/en/stable/best-practices.html) · [S4 Ray](https://docs.ray.io/en/latest/ray-core/patterns/too-fine-grained-tasks.html) · [S5 Spark](https://spark.apache.org/docs/latest/cluster-overview.html) · [S6 Hadoop](https://hadoop.apache.org/docs/stable/) · [S7 MPI](https://www.mpi-forum.org/docs/)
