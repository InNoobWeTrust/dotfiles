# Training Preflight

Apply before a new/changed run using the existing run record. Combine with [model-families.md](model-families.md), [library-selection.md](library-selection.md), [training-practice.md](training-practice.md), [agent-execution-gates.md](agent-execution-gates.md), and (when applicable) [transfer-and-attention.md](transfer-and-attention.md) / [deployment-targets.md](deployment-targets.md).

## Update & event arithmetic

- **Classical/boosting:** Count trials × folds × fits (+ refits) or boosting rounds with validation/stopping semantics.
- **Neural:** Separate samples/tokens, microbatches, optimizer updates, epochs, wall time. `effective_batch = per_device × data_parallel_replicas × grad_accum` (TP/PP ranks ≠ data replicas). Cross-check trainer totals against real loader, `drop_last`, sharding, and partial accum.
- **Events:** For integer interval `I` and length `T`, periodic events fire at `I, 2I, …, floor(T/I)I` (plus separate baseline/final). *Example:* `T=11,304, I=10,000` → 1 eval (insufficient for trajectory); `I=1,000` → 11 evals + final. Recompute after batch/accum/dataset/world-size/resume changes; reassess LR, warmup, cadence, and patience together.

## Evaluation & comparison contract

- Fix primary metric, direction, denominator, padding/masking, and weighting (avoid averaging uneven batch means).
- Eval mode + no-grad where appropriate; check dropout, BatchNorm, stateful layers, stochastic masking/RNG.
- Compare checkpoints/before-after under identical split/preprocessing/objective/protocol (train loss ≠ eval loss).
- Fixed diagnostic subset + less frequent full eval is fine if labeled clearly; select best under the declared protocol.
- Verify installed-version constraints for best-model loading, save/eval strategy alignment, metric names, and early stopping.

## Artifacts & retention

| Purpose | Required state |
|---|---|
| Final scoring | Complete fitted model/pipeline or weights + arch/processors + config/provenance |
| Best selection | Comparable metric linked to saved candidate; direction/ties explicit |
| Resumption (if promised) | Required estimator state or neural model/optimizer/scheduler/scaler/progress/RNG/loader state |
| Trajectory (if required) | Saved states at known rounds/updates + eval protocol |
| Metric recovery | Structured events preserved independently of rotating checkpoints |
| Deployment target | Source checkpoint + export/toolchain, preprocessing, calibration, target proof |

Adapters need exact base rev/config; sharded checkpoints need all shards/metadata. Budget disk/count/eval overhead/cost/durable storage; protect promised purposes from rotation; never prune prior runs without authorization.

## Executable smoke evidence

1. Distinct small-run outputs + bounded compute; verify data/loss, grad/update or estimator fit, and learning.
2. Real train/val paths (test untouched): iterative runs cross an intermediate eval/save boundary; fit-level models finish fit + held-out score.
3. Inspect durable records (not console text alone).
4. Reload via production restore path and compare within tolerance.
5. Test isolated resume only where supported/promised; verify retention on disposable artifacts.
6. Named deployment target: early export/quantized reload + target proof before expensive training.

## Preflight template

```text
Run/claim & authorized budget:
Framework version / effective config / source rev:
Model family / libraries & public APIs / HF preference or exception:
Train/val/test IDs & independence unit:
Seed roles (prep/train/eval/masking + config names):
Data/label/objective sanity / grad or fit proof / baselines:
Optimizer/LR/precision or fit/search settings:
Throughput & peak mem (measured|projected + method):
Units & event counts (measured|projected + method):
Data-path evidence / stop rule / expected eval-log-save events:
Selection metric / direction / stopping / artifact purposes & retention:
Resource limits & approved config/default source for each:
Smoke: intermediate eval or fit-score / durable log / save / reload / resume|N/A:
Production-config diffs / deployment target receipt / verifier verdict:
Status: READY | BLOCKED; missing proof & next safe action:
```

`READY` requires applicable executed proof; without execution, mark `BLOCKED`.
