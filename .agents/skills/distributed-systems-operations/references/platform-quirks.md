# Platform-Specific Integration Traps

Load only the chosen platform section; verify installed client/worker versions against [sources.md](sources.md). These are integration checks, not authorization to submit, restart, or modify infrastructure.

## Ray
- Tasks (`max_retries`, `retry_exceptions`) and actor methods (`max_restarts`, `max_task_retries`) have **separate** retry settings [C3, C4]. Record effective values; avoid unbounded retries.
- Completed tasks may rerun to reconstruct lost results; timeouts may still apply effects—keep publication idempotent [C3].
- Actor restart reruns its constructor without restoring state; persist critical state externally. Non-detached actors fate-share with their creator; detached lifetime ≠ durable storage [C4].
- Bound running slots (resources) and pending window (`ray.wait`); drain futures so errors aren't silently retained [C1]. Spilling ≠ object loss. Check auth/network exposure for installed version.

## Dask
- Worker loss recomputes from lineage; isolate impure writes [C5].
- `scatter()` data has no regeneration lineage—in-memory replication ≠ backup [C5].
- Scheduler/driver lacks transparent persisted execution state; maintain durable manifests and output IDs [C5].
- Avoid casual `Client.restart()`—it kills workers and flushes state across the shared scheduler [C5]. Avoid huge graphs and tiny chunks [C2].

## Slurm
- Verify partition/account/QoS, units, env policy, and scratch lifecycle (never assume local Conda/Pixi, GPU visibility, or internet on compute nodes).
- `--ntasks` (processes/ranks) ≠ `--cpus-per-task` (threads/task). `sbatch` runs the script once; use site launcher/MPI for multiple ranks [C6].
- `sbatch` transfers the script only, not input files; `#SBATCH` directives do not expand shell vars [C6].
- Bind `SLURM_ARRAY_TASK_ID` to a frozen manifest. `--array=0-15%4` caps simultaneous array tasks, not total threads [C6, C7]. Create log dirs beforehand (`%A_%a`); keep per-attempt logs.
- `sbatch` exit 0 = accepted, not completed. Check accounting/step states + outputs; propagate failures [C6].
- Dependencies: `afterok` (success), `afterany` (termination), `aftercorr` (array index). Requeueing a predecessor doesn't revive a failed dependent [C6, C7]. Cancel only exact owned IDs.

## MPI
Match rank/thread/GPU placement to allocation and site launcher. All ranks must follow compatible collective order (divergent error paths hang peers). Define coordinated failure/timeout/checkpoint behavior; MPI standard listing ≠ transparent rank recovery [C8].

## Spark / Hadoop & streaming sinks
- Separate driver, executors, cluster manager, storage. Avoid collecting huge distributed results on driver; bound shuffle skew, spill, and tiny files [C9].
- Inspect retries, speculative execution, and sink committer; arbitrary writes aren't exactly-once. Test ack-loss behavior.
- Structured Streaming `foreachBatch` is **at-least-once** (micro-batch only, not continuous); deduplicate with batch ID scoped to query/checkpoint lineage atomically [C10]. Never delete checkpoint dirs to "unstick" without replay/loss assessment.
- Hadoop HDFS/YARN/MapReduce have separate auth/security layers; check effective auth [C11].

## Workflow executors (e.g., Nextflow)
Verify resolved executor, task resources, staging/work dir, container digest, and site limits [C12]. Keep work/cache metadata + immutable inputs for resume; confirm release-specific cache keys and reconcile engine retries with scheduler requeues and tool retries.
