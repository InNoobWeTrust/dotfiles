---
metadata:
  official-sources-read: "2026-10-15"
---

# Library Selection — Hugging Face First, Fit Before Adoption

Choose [model-families.md](model-families.md) first (classical/statistical estimators are first-class; HF-first applies to compatible new neural workflows). Resolve [deployment-targets.md](deployment-targets.md) before locking architecture/precision when targeting a named device/runtime.

## Selection order

1. Inspect existing working pipeline and closest credible recipe; preserve compatible proven choices (no forced migrations).
2. For **new compatible neural workflows**, prefer PyTorch + Hugging Face after verifying objective, batch schema, metrics, save/resume, and hardware fit.
3. Use the highest-level supported API that preserves the scientific protocol: configure → extend public interface → custom loop (only with explicit justification and ownership of eval, accumulation, scheduler, distributed reduction, persistence, resume).
4. Missing packages/access = blocked capability, not permission to install. Don't force JAX/TF/domain/sparse scientific workflows into Trainer.

## Components & extension points

| Need | Preferred candidate | Verify |
|---|---|---|
| Classical/tabular/statistical | Existing stack, scikit-learn Pipeline, boosting/domain lib | Fold-local transforms, group/time splits, fitted-pipeline reload |
| Vision / Audio / Multimodal | timm/HF, torchvision, Keras, or domain trainer | Pretrained transforms, pairing, rates/geometry, missingness, all component states |
| Pretrained models/processors | Transformers `Auto*` | Exact revision, license, vocab/preprocessing, head |
| Conventional neural train/eval | `Trainer` + `TrainingArguments` | Forward/label/loss contract, real val loader, update/event units |
| Custom batch / loss / loader | Collator or narrow `Trainer` subclass (`compute_loss`, `get_train_dataloader`) | Installed signature, `num_items_in_batch`, column filtering, accumulation |
| Timing / logging / save | `TrainerCallback` | Effective flags, `DefaultFlowCallback`, persistence, restore |
| Custom PyTorch loop/dist | Accelerate `prepare`, `backward`, `accumulate` | Single owner for placement, sync, optimizer/scheduler, scaling |
| Adapters / LM post-training | PEFT (`get_peft_model`); TRL (`SFTTrainer`, `DPOTrainer`) | Target layers, active adapter/head, full restore; TRL only for matching LM tasks |
| Large dataset / eval / weights | `datasets` (Arrow), existing metric/Evaluate, `safetensors` | Split IDs, caching, weights ≠ optimizer/RNG/loader state |
| Transfer / attention / edge | [transfer-and-attention.md](transfer-and-attention.md), [deployment-targets.md](deployment-targets.md) | Modes, masks, backward, actual dispatch, early export/reload |

LoRA is a method choice, not a universal replacement for full fine-tuning—test target layers, rank/alpha, and trainable params rather than trusting config intent.

## Mandatory version & operational checks

- Pin installed versions (PyTorch, backend, libs) + base/tokenizer/adapter revisions (observed: Trainer v5.19.0, Accelerate v1.15.0, PEFT v0.21.0; verify installed release).
- In Trainer v5.19.0: step-based best-model loading needs matching save/eval strategies (except `save_strategy="best"`) and `save_steps` a multiple of `eval_steps`. Best-model load replaces the live model—export/label final vs. best separately.
- For Trainer resume: verify `save_only_model=False` (True omits optimizer/scheduler/RNG), `restore_callback_states_from_checkpoint`, and data-skip behavior.
- For Accelerate: `save_state`/`load_state` + `register_for_checkpointing` for custom stateful objects (expects same script).
- Never double-apply accumulation scaling, clipping, scheduling, or wrapping. Avoid private method overrides.
- Explicitly disable unapproved external reporting/Hub uploads (`report_to`, `push_to_hub`). HF-first = local library reuse, never consent to upload data/models/logs. Do not enable `trust_remote_code` or load untrusted pickles silently.
- Hub examples using `train_test_split` / `eval_dataset=dataset["test"]` are tuning holdouts, not protected final tests.

## Selection receipt

```text
Requirement / library / exact public API / version:
Preserves model, objective, data & eval semantics because:
Existing stack retained / HF preference or exception + reason:
Extension points / custom-loop obligations / compatibility evidence:
Model, processor, adapter revisions / save & restore APIs:
Reporting, remote-code & download policy / authorized destinations:
Missing capability or verification; next safe action:
```

## Sources
[Trainer](https://huggingface.co/docs/transformers/en/trainer) · [v5.19.0 API](https://huggingface.co/docs/transformers/v5.19.0/en/main_classes/trainer) · [subclassing](https://huggingface.co/docs/transformers/en/trainer_customize) · [callbacks](https://huggingface.co/docs/transformers/en/trainer_callbacks) · [Accelerate](https://huggingface.co/docs/accelerate/en/index) ([accum](https://huggingface.co/docs/accelerate/en/usage_guides/gradient_accumulation), [ckpt](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)) · [PEFT](https://huggingface.co/docs/peft/en/quicktour) · [TRL](https://huggingface.co/docs/trl/en/index) · [Datasets](https://huggingface.co/docs/datasets/en/about_arrow) · [Evaluate](https://huggingface.co/docs/evaluate/en/index) · [safetensors](https://huggingface.co/docs/safetensors/en/index).
