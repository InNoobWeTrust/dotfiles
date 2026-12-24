---
metadata:
  sources-read: "2026-10-15"
---

# Transfer Learning and Attention Backends

Apply for pretrained feature extraction, fine-tuning, or attention-backend changes alongside [model-families.md](model-families.md).

## Transfer choices

| Choice | Changes | Pre-scale evidence |
|---|---|---|
| Frozen backbone + classical model | Task estimator only | Feature/transform rev, train-only fit, baseline |
| Frozen backbone + neural head | Head only | Optimizer groups/updates, frozen weights + BatchNorm/dropout mode |
| Partial fine-tuning | Selected blocks + head | Named layer policy, optimizer groups, mode/state, comparable val |
| Full fine-tuning | Full model | Capacity/data fit, memory, LR/reg, retained capabilities |
| Adapters / LoRA | Supported adapters + task modules | Valid target layers, active adapter/head, base rev, full save/reload |

- Establish unchanged-pretrained + simple task baselines first; match input size/channels/norm/rate/vocab/head shape (`timm`: `pretrained_cfg`; `forward_features` may return a feature map).
- Feature caches must record source/transform/backbone revs (fixed transform ≠ fresh stochastic aug). Fit scaling/dim-red/selection on train folds only.
- Separate **gradient eligibility**, **optimizer membership**, and **forward mode**: PyTorch `requires_grad=False` does **not** freeze BatchNorm running stats or disable dropout; Keras needs recompile after `trainable` edits.
- When unfreezing/changing stages: confirm new params enter optimizer groups, decide state reset vs. keep, justify stage LR, recompute boundaries/budget.
- Save stage, freeze policy, model/head/adapters, preprocessing, and resume state; reload and check predictions + modes. Quantized inference support ≠ full fine-tuning backward support. Monitor retained capabilities; freeze selection before test.

## Attention selection (correctness before speed)

FlashAttention is IO-efficient dense softmax attention (not a new objective or universal layer swap). Native PyTorch SDPA may already dispatch fused kernels.

1. **Bottleneck:** Measure representative lengths, valid-token throughput, peak mem, full update cost.
2. **Native first:** Use public config or PyTorch SDPA; record actual dispatch/fallback (requested name ≠ fused kernel ran).
3. **Compatibility:** Check arch, CUDA/ROCm, PyTorch/backend version, dtype, head size, layout, causal/varlen/cross-attn, and **forward + backward** support (inference KV-cache API without backward ≠ training path).
4. **Masks & alignment:** Test padded/packed data, unequal Q/K, bidirectional/causal/cross-attn, modality boundaries (packed examples must not cross-attend).
5. **Reference check:** Disable dropout initially; compare outputs, loss, grads, and one update vs. math/reference path within tolerance, then re-enable dropout/production masks.
6. **Benchmark:** Warm up, sync, compare identical shapes/precision/objective/effective batch; recheck eval/save/schedule if batch changes.

### Concrete traps
- PyTorch SDPA applies `dropout_p` even in `model.eval()`—pass `0.0` explicitly for eval.
- SDPA bool mask `True` **permits** participation; `MultiheadAttention` key-padding `True` **excludes**.
- PyTorch 2.14: explicit `attn_mask` + `is_causal=True` errors; non-square causal alignment differs from FlashAttention 2.1's bottom-right alignment.
- Transformers 5.19.0: multimodal sub-configs can select different backends (don't force fp32 vision onto unsupported dtype backends).
- Custom Transformers attention backends require mask registration (missing registration may pass `attention_mask=None`). Check download/remote-code policy before kernel paths fetch compiled Hub kernels.

## Receipt

```text
Transfer strategy / stages / input contract / trainable groups:
Forward modes & norm policy / optimizer-state transitions:
Attention path or N/A / release-HW-dtype compatibility:
Mask/dropout/alignment & backward reference evidence:
Measured throughput/mem / dispatched kernel or fallback:
Artifacts & restore evidence / blocked capabilities / next action:
```

## Sources
[Chollet Keras transfer](https://keras.io/guides/transfer_learning/) · [Chilamkurthy PyTorch transfer](https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) · [timm](https://huggingface.co/docs/timm/en/quickstart) · [FlashAttention README](https://github.com/Dao-AILab/flash-attention) · [PyTorch SDPA 2.14](https://docs.pytorch.org/docs/2.14/generated/torch.nn.functional.scaled_dot_product_attention.html) · [Transformers AttentionInterface](https://huggingface.co/docs/transformers/en/attention_interface).
