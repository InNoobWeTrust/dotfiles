---
metadata:
  sources-read: "2026-10-15"
---

# Training Practice — Earn Trust Before Scaling

For new objectives/pipelines or material changes (reuse attributable receipts for unchanged paths). Run diagnostics with small-run bounds, isolated outputs, and untouched test set. Apply [model-families.md](model-families.md) first (gradient/LR/accum checks are for gradient training; fit-level estimators use fold-local fit/score/reload).

## 1. Inspect data reaching the model

- Inspect representative, extreme, failed, and duplicate examples **after** processing/collation (shapes, dtypes, ranges, missingness, labels, masks, lengths, truncation, balance).
- Confirm feature/label pairing survives filtering, shuffling, packing, augmentation. Check vocab/order, special tokens, padding exclusion, target shifts, and masks (no blanket causal-mask rule for bidirectional models).
- **Zero-`<unk>` invariant:** Explicitly account for ambiguity/OOV symbols; run a zero-`<unk>` property test on prepared datasets (unexpected unknowns veto representation).
- Check domain units/normalization/batch effects/weights. Probe memory with realistic production lengths/sparsity, not tiny short inputs. Audit label quality and provenance.

## 2. Verify objective & update

- State loss definition, reduction denominator, and expected initial scale (e.g., unweighted uniform K-class CE ≈ `log(K)`; pretrained/weighted/smoothed objectives differ).
- Hand-check one example: labels/masks contribute, no NaNs/Infs, inputs matter (suspiciously great scores → check leakage/target shift).
- Verify intended trainable params are in optimizer groups, receive finite grads, and change after one real update; frozen params stay frozen (check active PEFT adapters + heads).
- **Tiny fixed set:** Disable *optional* aug/regularization (keep objective-defining masks); confirm model fits substantially better than baseline under an attainable tolerance/stop rule (zero loss isn't universal for noisy/constrained/stochastic objectives).
- Compare custom vectorization/causality/accum against a simple reference (variable-length token loss needs total valid-token weighting, not average of microbatch means). Avoid double scaling/clipping.

## 3. Baselines first

Measure unchanged pretrained checkpoint (fine-tuning) or simple credible baseline (from scratch), plus constant/majority baseline when meaningful. Track task metrics alongside loss, and retained-task metrics during adaptation. Start simple; add one major complexity at a time; fix data/objective/update bugs before architecture search.

## 4. Bounded tuning

- Start from a validated recipe (no arbitrary copied `3e-4`, `2e-5`, batch, or epoch counts). Classical models tune inside family CV (not neural LR schedules).
- Probe small log-spaced LR range within budget; record failed/divergent runs. Validate scheduler total steps/warmup vs. actual loader/accum; inspect LR early and near boundaries.
- Diagnose inability to fit (objective/data/opt/capacity) vs. overfitting (data/reg/early stopping). Prefer single-factor checks first, then bounded random/adaptive search; freeze selection before test.
- Record hypothesis, changes, control, outcome, next decision. Treat differences smaller than run variance cautiously.

## 5. Optimize throughput after correctness

- Tag throughput/size as **measured** or **projected** with method (warm steady-state samples/valid tokens/s, peak mem, CPU/RAM/I/O, padding %, eval/save time).
- Tune microbatch + accumulation jointly (effective batch changes opt/events/LR). Test mixed precision (FP16 scaling vs. BF16) against reference.
- Activation/gradient checkpointing (recompute to save RAM) ≠ durable training checkpoints (save to recover).
- Add length bucketing, loader tuning, compile, attention kernels, quant, or sharding one at a time for an observed bottleneck; recheck learning/eval/save/restore.

## 6. Reproducibility & credible comparison

- Record data/split/preprocessing fingerprints, source/env versions, hardware/backend, base rev, effective config, seeds (Python/NumPy/framework/workers), and run ID. Seeds never guarantee bitwise replay across hardware/releases/kernels/CPU-GPU.
- Keep stochastic val/masking comparable (fixed protocol or repeated runs). Respect independent donor/group units in uncertainty estimates.
- Inspect failure slices/worst groups; compare training-time eval vs. downstream scoring path (skew check).
- Render and visually inspect reports, verify series vs. receipts, use portable paths.

## Diagnostic triage

| Symptom | Check first |
|---|---|
| Tiny set won't improve | Pairing/masks/objective, trainable optimizer groups, grads, LR, capacity |
| Train improves, val worsens | Leakage/protocol first; then overfitting, reg, selection, data coverage |
| Both flat/poor | Baselines, loss scale, actual updates, LR schedule, objective, capacity |
| NaN/Inf / divergence | Input extremes, reduction, precision/scaler, LR, grad norm, step timing |
| New gain, retained drop | Protocol comparability, dataset coverage, trade-off |
| GPU busy, slow | Valid-token throughput, padding, sync, eval/save overhead, loader bottleneck |

## Sources
[Karpathy 2019](https://karpathy.github.io/2019/04/25/recipe/) · [Zinkevich Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml) · [fast.ai 2018](https://www.fast.ai/posts/2018-04-30-dawnbench-fastai.html) · [Raschka LoRA 2023](https://magazine.sebastianraschka.com/p/practical-tips-for-finetuning-llms) · [HF fine-tuning](https://huggingface.co/docs/transformers/en/training) · [Accelerate accum](https://huggingface.co/docs/accelerate/en/usage_guides/gradient_accumulation) · [PyTorch randomness](https://docs.pytorch.org/docs/2.14/notes/randomness.html).
