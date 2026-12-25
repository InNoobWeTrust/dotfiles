---
name: ml-training
description: "Use when planning, running, monitoring, or recovering ML training/fine-tuning (tabular, neural, multimodal, edge); libraries, splits, eval; not inference-only."
metadata:
  lifecycle: "prototype"
  created: "2026-10-15"
  updated: "2026-12-26"
  review-after: "1–2 real uses or 2027-01-15"
  maintenance-review: "Check API fit, tiny-set learning, cadence, classical reload, modality/attention/target semantics, missing events, retention after 1–2 uses. Recheck JEPA/latent-prediction objectives, collapse diagnostics, and 1-bp/high-resolution sequence contracts."
---

# ML Training

A configured eval or checkpoint is an intention; a persisted, attributable, reloadable artifact is evidence. Prefer Hugging Face for compatible new neural workflows (not incompatible rewrites).

**Modes:** *new/changed run*, *analysis-only* (steps 1 & 5), or *recovery* (load [recovery.md](references/recovery.md) first; bypass launch). Unavailable access → `UNVERIFIED` (never install, upload, launch, or raise budgets). Grants no compute/spending or destructive authority.

## Workflow

1. **Claim & split contract:** Write the contract ledger (`R-___`) and gate plan (`G0`–`G6`) per [agent-execution-gates.md](references/agent-execution-gates.md). Define claim, prediction unit, actual-loader train/val/test IDs, independence unit (subject/donor/time/site), train-only preprocessing, and full vs. subset val. Test stays untouched by tuning.
2. **Stack, schedule & recovery (new/changed):** Load [model-families.md](references/model-families.md), [library-selection.md](references/library-selection.md), and [preflight.md](references/preflight.md) (+ [deployment-targets.md](references/deployment-targets.md) for edge/runtime targets). Derive units (fits/folds/trials, rounds, or updates), enumerate eval events/boundaries, separate eval/log/save schedules, lock selection metric/direction/ties, and budget **best**, **latest resumable**, **final**, and justified **trajectory** artifacts. For latent-predictive / JEPA objectives, load [latent-predictive-training.md](references/latent-predictive-training.md) before choosing the loss.
3. **Prove before scaling:** Apply [training-practice.md](references/training-practice.md) (+ [transfer-and-attention.md](references/transfer-and-attention.md)). Run bounded real-data smoke: iterative runs cross intermediate eval/log/save; fit-level estimators prove fit → held-out score → reloadable export. Verify promised resume state; compare smoke vs. production configs without overwriting baselines. Add collapse/linear-probe checks per [latent-predictive-training.md](references/latent-predictive-training.md) when using latent-prediction objectives.
4. **Execute & observe:** Record effective config, versions, seeds, split ID, init, and run ID. Verify first production val/save against durable records (not console text alone). Watch finite metrics, loss/LR/progress, disk, and artifact health. Never kill/restart user jobs or claim monitoring without a real wake-up owner.
5. **Assess & recover before rerunning:** Join raw events to run, split, artifact, unit, metric, and aggregation. Separate train vs. held-out val loss and final vs. best checkpoint. Freeze selection before test. Follow [recovery.md](references/recovery.md) before proposing any rerun; never interpolate missing validation.

## Stop conditions

- Unresolved leakage, units, claim, config, or `open` contract row → block launch; ask owner.
- Missing preflight/target proof, unsafe outputs, or capacity → block launch (export ≠ target proof).
- Missing events, non-finite values, retention breach, or exhausted budget → preserve, pause safely, block claims.
- Verifier `VETO`, claim without receipt, projected value framed as measured, or invented resource cap → veto/block.
- Recovery needing unauthorized compute, disclosure, deletion, or rerun → return options only.

## Deliverable check

Claim/splits/leakage explicit · library/API/version + learning/baseline proof · expected vs. observed events & checkpoint purposes · smoke/export/target proof & bounds · attributable charts · final/best selection & reproducibility limits · contract ledger + gate plan · receipts + independent verifier verdict · rendered, visually inspected reports with portable paths · recovery next action.
