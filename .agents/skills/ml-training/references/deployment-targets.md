---
metadata:
  official-sources-read: "2026-10-15"
---

# Deployment-Target-Aware Training

Use when training must produce a model for a named edge device, runtime, or hardware profile (apply alongside [model-families.md](model-families.md); inference-only packaging is out of scope).

## 1. Pin target contract before model choice

Separate **training hardware**, **inference target**, and **whether the device updates the model**. Record in config:
- Device/SoC, CPU/GPU/NPU, OS/ABI, runtime/API, execution provider/delegate, compiler/converter, drivers, versions (multiple targets need separate profiles).
- Operator versions/params, static/dynamic shapes, batch size, layout, dtype, quantization scheme, I/O signatures, permitted CPU fallback, custom ops, extra runtime deps.
- Pre/postprocessing inside vs. outside the graph: feature order, normalization, color/crop, audio rates, tokenizer, padding/masks, missing-modality rules, labels/thresholds.
- Quality floor/allowed degradation, representative slices, cold/sustained latency & throughput, peak RAM/activation/scratch, artifact + runtime/firmware size, power/thermal limits. Use real batch/stream regime, not server-throughput proxies.
- Target access and approved benchmark compute (no access → `UNVERIFIED`; docs ≠ physical-device evidence).

## 2. Prove representative export early

Before expensive target-dependent training (small-run limits):
1. Check converter/backend support for the *actual* estimator/graph (classical pipelines include fitted preprocessing).
2. Export a representative fitted/small-trained candidate using production I/O; test boundary shapes, batch 1, masks, variable lengths, missing modalities, and stateful/streaming paths.
3. Reload and compare source vs. exported outputs and task scores on fixed val inputs with predeclared tolerances.
4. Test required optimized/quantized representation and inspect actual backend node placement, unsupported ops, fallback, and transfers (conversion success ≠ acceleration).
5. Obtain target resource/quality evidence before marking preflight ready. Host/emulation cannot prove device latency, memory, power, or thermal behavior.

Training-only optimizations (fused attention, custom CUDA, activation checkpointing) need lowering checks against reference semantics.

## 3. Precision & compression against the backend

- Start with FP reference + simplest supported **PTQ** (weight-only vs. dynamic vs. calibrated static). Small file ≠ integer-only execution or lower latency.
- Calibrate static PTQ on representative production-preprocessed inputs (record provenance/coverage; never fit ranges/thresholds on test).
- Verify precision, signedness, per-tensor/per-channel granularity, scales/zero points, I/O dtype, and float islands/casts on integer-only targets.
- Use **QAT** only when backend supports the representation and PTQ misses quality (or recipe requires it). FP16/BF16 training or 4-bit adapter loading ≠ QAT. Preserve source checkpoint, bound budget, repeat learning/eval checks.
- If still over budget: smaller architecture, resolution/window, supported structured sparsity (unstructured zeros rarely accelerate), or distillation with deployable student and protected test.

## 4. Runtime-specific checks

| Route | Key checks |
|---|---|
| ONNX + runtime/provider | Converter coverage, opset/input constraints, preprocessing, provider placement/fallback (ONNX ≠ accelerator). |
| ONNX Runtime quantization | QDQ vs. QOperator, backend/op support, dynamic vs. calibrated static, compare source/export/quantized metrics & quantization error. |
| ExecuTorch | `torch.export.export` → `to_edge_transform_and_lower` → `to_executorch`; keep `.pte` + `.ptd` together; verify backend registration, delegated vs. portable fallback, dynamic bounds, stateful/multimethod support. |
| LiteRT / TFLite `.tflite` | Pin toolchain (Quantizer/CompiledModel vs. legacy Interpreter); built-ins preferred; Select TF Ops/custom ops enlarge binaries/restrict targets. |
| LiteRT Microcontrollers | Board op subset + static memory plan (flash + runtime + scratch arena + app RAM); no on-device training. |
| Other SDKs | Pin that SDK's own support contract (Core ML, TensorRT, OpenVINO, vendor NPU). |

ORT providers and ExecuTorch partitioners claim supported subgraphs and may fall back silently—always inspect actual placement.

## 5. Validate final artifact in application path

- Repeat source → export → optimized/quantized → target checks after training (early export ≠ final quality/calibration).
- Check difficult slices, domain variation, shape extremes, stream state; a few matching logits ≠ task validation.
- Profile cold/warm/sustained latency percentiles, peak RAM (incl. scratch/activation + competing app memory), and actual dispatch/fallback in the real app context (Android shell binaries ≠ foreground app scheduling).
- Record artifact hashes, source checkpoint, exporter/calibration versions, hardware/runtime/build, input profile, and measurements. Freeze before protected test.
- Keep resumable training checkpoints separate from deployment exports (`.onnx`/`.tflite`/programs ≠ optimizer/RNG/loader state).
- On-device adaptation requires its own contract: supported train/infer/save/restore, resource limits, crash recovery, consent/privacy, regression checks, rollback.

## Target receipt

```text
Training HW / inference target(s) / on-device updates or inference-only:
Device, OS/ABI, runtime/API/provider/delegate/compiler & versions:
Ops/opset, shapes/layout, I/O/pre/postprocessing & precision:
Quality tolerance / cold & sustained perf / memory, package, power budgets:
Early source/export/opt reload evidence / placement & fallback:
Calibration provenance / PTQ or QAT fit / protected-test policy:
Final artifact hash, checkpoint, toolchain / app measurements:
Status: VERIFIED-for-profile | UNVERIFIED | BLOCKED; next safe action:
```

## Official sources
[ONNX Runtime quant](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html) · [ORT EPs](https://onnxruntime.ai/docs/execution-providers/) · [ExecuTorch export](https://docs.pytorch.org/executorch/stable/using-executorch-export.html) & [delegation](https://docs.pytorch.org/executorch/stable/compiler-delegate-and-partitioner.html) · [LiteRT](https://developers.google.com/edge/litert), [MCU](https://ai.google.dev/edge/litert/microcontrollers/overview), [ops](https://developers.google.com/edge/litert/conversion/tensorflow/ops_compatibility), [Select TF](https://developers.google.com/edge/litert/conversion/tensorflow/ops_select), [opt](https://developers.google.com/edge/litert/quantization/model_optimization), [on-device training](https://developers.google.com/edge/litert/conversion/tensorflow/build/ondevice_training), [benchmark](https://developers.google.com/edge/litert/next/benchmark) · [TF QAT](https://www.tensorflow.org/model_optimization/guide/quantization/training).
