# JEPA Sources and Recipes

Sources read: 2026-12-26.

Cold reference for JEPA-inspired training. Decision table, collapse diagnostics/stop conditions, resolution-preserving recipe, and label-free validation protocol: [latent-predictive-training.md](latent-predictive-training.md). `[V]` verified paper/code fact; `[I]` design recommendation. Genomic lineage, preprints, and 1-bp adaptation: [jepa-genomic-adaptation.md](jepa-genomic-adaptation.md).

## Foundations

- `[V]` LeCun 2022 v0.9.2: §4.4 Eqs. 10–12 energy `E(x,y,z)=D(s_y, Pred(s_x,z))`, `z` minimized; §4.5 four non-contrastive criteria — max info in `s_x` and `s_y`, `s_y` predictable from `s_x`, min info in `z`; §4.6 H-JEPA hierarchy; §4.7 hierarchical planning (not “HTP”).
- `[V]` Van Assel et al. 2505.12477: joint-embedding imposes a strictly weaker view-alignment condition than reconstruction when irrelevant features have large magnitude.

## I-JEPA (Assran et al., ICCV 2023)

`[V]` Recipe:
- Context encoder on visible patches; EMA target encoder on full image; narrow predictor (width 384, depth 6/12/16) with shared learnable mask token + positional info.
- Masks apply to target-encoder OUTPUT, not input (Table 11: 67.3 vs 56.1).
- Multi-block mask sampling: M=4 target blocks scale (0.15, 0.2) / aspect (0.75, 1.5); one context block (0.85, 1.0); `allow_overlap=false`; `min_keep=10`.
- EMA momentum 0.996 → 1.0; AdamW 300 epochs; weight decay 0.04 → 0.4.
- No negatives, no variance/covariance term; asymmetry = stop-grad + EMA + narrow predictor + masking. No quantitative collapse diagnostics in paper or code.

`[V]` Ablations: Table 6 multi-block 54.2 vs random 17.6 / single block 20.2 / raster quadrants 15.5 · Table 7 latent target 66.9 vs pixel 40.7 · Table 10 1/2/3/4 target blocks → 9.0/22.0/48.5/54.2 · narrower predictor width 384 beats 1024 on 1%-fine-tune (70.7 vs 68.4).

- `[V]` **Paper-vs-code discrepancy:** paper §3 Eq. 1 averages over M blocks the summed squared-L2 over patches within each block; released `src/train.py` uses `F.layer_norm` over feature dim + `F.smooth_l1_loss` (beta=1, mean reduction) on the stop-grad target branch before the EMA update.

## V-JEPA (Bardes et al., TMLR 2024)

- `[V]` L1 loss interpreted as conditional median (tolerates multimodal futures).
- `[V]` 3D tubelets 2×16×16; 3D multi-block masks ~90% masked: 8 short-range spatial blocks scale 0.15 + 2 long-range blocks scale 0.70, full temporal coverage.
- `[V]` EMA 0.998 → 1.0; batch size 3072; LR 2e-4 → 6.25e-4; weight decay 0.04 → 0.4; `clip_grad=10`; bf16; 12-block / 384-d predictor.
- `[V]` Multi-block beats random tube masking 72.9/67.4/72.8 vs 51.5/46.4/55.6 on K400/SSv2/IN1K (Table 4).

## V-JEPA 2 and 2.1

- `[V]` V-JEPA 2: ViT-g ~1B; 3D-RoPE replaces sin-cos; fixed EMA 0.99925 cooldown; loss-bound guard skips steps above trailing mean + k·std (repo `vjepa2`). V-JEPA 2-AC: action-conditioned latent dynamics + CEM planning.
- `[V]` V-JEPA 2.1 weighted dense/context loss (Table 1 +Context Loss; Table 2 λ=0.5 weighted) raises ADE20K 33.8 vs 22.2 but lowers IN1K 72.6 vs 82.2 and SSv2 62.5 vs 72.8; naive constant-λ context copying is the failure mode (§2.3.1/Table 2).

## Sources

- Foundations: [LeCun 2022 v0.9.2](https://openreview.net/forum?id=BZ5a1r-kVsf) · [Van Assel et al. 2505.12477](https://arxiv.org/abs/2505.12477).
- Core JEPA: [I-JEPA](https://arxiv.org/abs/2301.08243) / [code](https://github.com/facebookresearch/ijepa) · [V-JEPA](https://arxiv.org/abs/2404.08471) / [code](https://github.com/facebookresearch/jepa) · [V-JEPA 2](https://arxiv.org/abs/2506.09985) / [code](https://github.com/facebookresearch/vjepa2) · [V-JEPA 2.1](https://arxiv.org/abs/2603.14482).
