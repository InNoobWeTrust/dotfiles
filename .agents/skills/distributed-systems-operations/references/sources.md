---
metadata:
  initial-source-sweep: "2026-10-15"
  reduction-guidance-added: "2026-10-28"
  validation-history: "No jobs, benchmarks, restores, partitions, CRDT apps, or ledger txs were run for this skill. No user effective settings inspected."
  maintenance-review: "Record platform/version, integration, checks, failures, and unknowns on first use; keep untested branches as discovery gates."
---

# Operational Source Ledger

Primary product docs (except S7 first-party incident). `latest`/`stable` URLs drift—recheck deployed-version docs before relying on defaults.

## Compute

| ID | Source | Verified behavior / limit |
|---|---|---|
| C1 | [Ray pending-task backpressure](https://docs.ray.io/en/latest/ray-core/patterns/limit-pending-tasks.html) | `ray.wait` pending window; separate running-resource cap |
| C2 | [Dask best practices](https://docs.dask.org/en/stable/best-practices.html) | Chunk memory, graph overhead, data placement |
| C3 | [Ray task fault tolerance](https://docs.ray.io/en/latest/ray-core/fault_tolerance/tasks.html) | Crash vs. app retries; lost-result reconstruction reruns work |
| C4 | [Ray actor fault tolerance](https://docs.ray.io/en/latest/ray-core/fault_tolerance/actors.html) | Restart/constructor vs. checkpoint; method retries & lifetime |
| C5 | [Dask resilience](https://distributed.dask.org/en/stable/resilience.html) | Lineage recompute, `scatter` limits, scheduler state, disruptive restart (2026.8.0) |
| C6 | [Slurm sbatch](https://slurm.schedmd.com/sbatch.html) | Submit vs. complete, resource/task flags, directives, deps (26.05) |
| C7 | [Slurm arrays](https://slurm.schedmd.com/job_array.html) | Index ID, concurrency caps, outputs, deps |
| C8 | [MPI Forum docs](https://www.mpi-forum.org/docs/) | Standard discovery only; not site fault-recovery proof |
| C9 | [Spark cluster overview](https://spark.apache.org/docs/latest/cluster-overview.html) | Driver/executor/manager separation |
| C10 | [Spark Structured Streaming](https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html#using-foreach-and-foreachbatch) | `foreachBatch` at-least-once, batch-ID dedup (4.2.0) |
| C11 | [Hadoop docs](https://hadoop.apache.org/docs/stable/) | HDFS/YARN/MapReduce separation, insecure-cluster warning (3.3.5) |
| C12 | [Nextflow executors](https://docs.nextflow.io/en/latest/executor.html) | Executor launch/resource/storage boundary |
| C13 | [Java SE 21 Stream](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html) | Short-circuit match, empty identities, associative reduction, ordering |
| C14 | [Python concurrent.futures](https://docs.python.org/3/library/concurrent.futures.html) | Cancel cannot stop running future; `map(buffersize=...)` is Python 3.14+ |
| C15 | [Hadoop MapReduce tutorial](https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html) | Local combiners & task granularity |
| C16 | [PostgreSQL FDW planning](https://www.postgresql.org/docs/current/fdw-planning.html) | Cost-based pushdown, reordering, concurrent-update rechecks |

## State & integrity

| ID | Source | Verified behavior / limit |
|---|---|---|
| S1 | [etcd API guarantees v3.5](https://etcd.io/docs/v3.5/learning/api_guarantees/) | KV/read/watch guarantees differ |
| S2 | [IPFS pinning](https://docs.ipfs.tech/how-to/pin-files/) | Default recursive add pin, GC/availability limits |
| S3 | [Automerge](https://automerge.org/docs/hello/) | Offline edits, convergence; no app-invariant proof |
| S4 | [etcd runtime config v3.6](https://etcd.io/docs/v3.6/op-guide/runtime-configuration/) | Sequential changes, majority, learner promotion |
| S5 | [etcd disaster recovery v3.6](https://etcd.io/docs/v3.6/op-guide/recovery/) | Snapshot/restore, WAL caveats, new cluster ID, revision bump/compaction |
| S6 | [Rekor overview](https://docs.sigstore.dev/logging/overview/) | Inclusion/consistency, witnessing; not truth/split-view proof |
| S7 | [Cloudflare incident](https://blog.cloudflare.com/a-byzantine-failure-in-the-real-world/) | Partial connectivity + recovery cascade; omission fault |

Needs version-specific research before use: MPI fault recovery, Nextflow cache details, HDFS admin, BFT membership, validator/signer recovery, public provider SLAs.
