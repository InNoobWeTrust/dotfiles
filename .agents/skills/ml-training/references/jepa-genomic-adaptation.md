# JEPA Genomic Preprints and 1-bp Adaptation

Sources read: 2026-12-26.

Cold reference for genomic JEPA variants, preprints, and the NTv3-8M adaptation. Core and vision JEPA lineage: [jepa-sources-and-recipes.md](jepa-sources-and-recipes.md). **All genomic JEPA citations are preprints**; no peer-reviewed genomic JEPA verified.

## Variant lineage

| Variant | Delta / recipe | Evidence / note |
|---|---|---|
| [MC-JEPA](https://arxiv.org/abs/2307.12698) | motion optical flow + VICReg content; no EMA target | removing VarCov degrades VOC 67.1 → 47.3 (Table 11) |
| [LeJEPA](https://arxiv.org/abs/2511.08544) | SIGReg isotropic Gaussian regularization, `lambda=0.05`; no stop-grad/EMA | ViT-H/14 79% IN1K linear |
| [LLM-JEPA](https://arxiv.org/abs/2509.14252) | paired views, cosine loss, block-causal predictor | — |
| [VL-JEPA](https://arxiv.org/abs/2512.10942) | continuous target-text embeddings + InfoNCE | — |
| [Discrete-JEPA](https://arxiv.org/abs/2506.14373) | VQ semantic targets | — |
| [TS-JEPA](https://arxiv.org/abs/2509.25449) | 1D-CNN tokenizer, EMA masked targets, L1 loss | FordA 91.5 vs MAE 85.1 (Table 1) |
| [BYOL](https://arxiv.org/abs/2006.07733) | App. I λ=1 → 5.5% vs λ=10 → 66.6% | predictor LR relative to encoder matters |
| [SimSiam](https://arxiv.org/abs/2011.10566) | Fig. 2 monitors feature std of L2-normalized `z` | — |
| [VICReg](https://arxiv.org/abs/2105.04906) | Eq. 9; `lambda=mu=25`, `nu=1`, `gamma=1`, `eps=1e-4` | — |
| [Barlow Twins](https://arxiv.org/abs/2103.03230) | redundancy-reduction reference | — |

## Genomic and 1-bp JEPA preprints

**Preprints only** (all three below): no peer-reviewed genomic JEPA and no verified JEPA supervising a separate latent for every held-out nucleotide.

- `[V]` **JEPA-DNA** (Larey et al. 2026, [code](https://github.com/NVIDIA-Digital-Bio/JEPA-DNA)): continual training on DNABERT-2 (117M MLM/BPE), NTv3 (100M single-nt MLM), HyenaDNA (NTP); context encoder + EMA target (0.996→1.0) + lightweight predictor (4-layer half-width Transformer for CLS/last-token; 3-layer MLP for mean-pooled NTv3); SEQUENCE-LEVEL global embedding cosine loss; span masking 10–30%→30–50% over sequence bases (not H=128 latent tokens; 1–5 nt masks are bases too); VICReg variance `gamma=1` weight 25, covariance 0.5; total λ=(0.1 MLM, 1.0 JEPA, 25.0 var, 0.5 cov); SGDM momentum 0.9, wd 0.01, bs 32×4=128; 1,000-step predictor-only warmup LR 1e-5 then 3e-6→5e-6→1e-6 cosine (Phase-2 LR 3e-6→5e-6→1e-6 applies to DNABERT-2/HyenaDNA; NTv3 uses 1e-6→1e-8); `d_ema` guard rolls back when current `d_ema` ≥3× prior local minimum (App. A.3); splice-site AUROC 0.705 vs DNASimCLR 0.600 (Table 14); causal eQTL 0.6669→0.7237 (Table 15); 3.7× slower degradation at 32,768 bp (Table 16).
- `[V]` **JEPA-DNA ablation**: Table 11 mean relative AUROC gain across GUE Promoter, GUE Splice Site, and BEND Expression Effect: token-level latent prediction with NO MLM +3.86%, vs token-level MLM + sequence-level JEPA +6.22%; authors conclude classifying masked tokens is a stronger local signal than reconstructing their representations in latent space.
- `[V]` **ProteinJEPA** (Ofer/Shahaf/Linial 2026): adds masked-position cosine loss against half-depth EMA teacher to ESM-2 MLM; 78/76 wins of 114 tasks vs compute/step-matched MLM-only; median +0.0106 on structure/homology; cosine > MSE; JEPA-only collapses downstream performance.
- `[V]` **GenoJEPA** (Wang et al. 2026): continuous nucleotide patching + ModernBERT + LeJEPA/SIGReg multi-view alignment (no stop-grad/EMA/asymmetric predictor); 6M/52M params; random mutation augmentation hurts motif integrity; RC augmentation helps strand-symmetric tasks but impairs promoter/splice recognition; large patch sizes obscure mutation sites (Tables S10–S12).

## 1-bp / high-resolution grounding references

- `[V]` **GPN** (Benegas/Batra/Song, PNAS): zero-shot variant-effect score = per-base log-odds `log[P(ALT|context)/P(REF|context)]` from masking the single variant position; recovers ATG, GT/AG, TFBS motifs.
- `[V]` **Nucleotide Transformer**: Multispecies 2.5B unsupervised token predictions recover splice/polyA; correlate with saturation mutagenesis PCC 0.44.
- `[V]` **DNABERT-2**: documents k-mer boundary fragility.

## Target application: the NTv3-8M single-cell project

Worked architecture diagram and NTv3-8M hybrid adaptation example: [ntv3-hybrid-jepa-example.md](ntv3-hybrid-jepa-example.md).

- `[V]` Architecture: `InstaDeepAI/NTv3_8M_pre` (7,692,475 params); char-level 1 bp = 1 token; vocab 11 (ACGTN + 6 special); unpadded ACGT windows 1,024/2,048/4,096/8,192 bp; 1D conv stem k15 → 7 downsampling conv blocks (/128) → 2-layer Transformer, `embed_dim` 256, FFN 1024, 8 heads, RoPE + SwiGLU at H128 (8/16/32/64 latent tokens/bin) → 7 deconv upsampling blocks with U-Net skips → per-base MLM head `[B,L,11]`; no causal decoder. Pinned remote code ignores `attention_mask` (`UNVERIFIED` against gated code).
- `[V]` Objective: single native MLM CE; 15% Bernoulli per-base target selection with row-promotion invariant (every row ≥1 target); corruption 80% [MASK] / 10% random ACGT / 10% unchanged; no JEPA, EMA, VICReg, contrastive, or auxiliary loss anywhere in repo; no linear-probe evaluator.
- `[I]` Any JEPA path is an objective change under human change control, not a config switch; the project's authority-boundary gates live in [latent-predictive-training.md](latent-predictive-training.md).

## Sources

- Variants: [MC-JEPA](https://arxiv.org/abs/2307.12698) · [LeJEPA](https://arxiv.org/abs/2511.08544) · [LLM-JEPA](https://arxiv.org/abs/2509.14252) · [VL-JEPA](https://arxiv.org/abs/2512.10942) · [Discrete-JEPA](https://arxiv.org/abs/2506.14373) · [TS-JEPA](https://arxiv.org/abs/2509.25449) · [BYOL](https://arxiv.org/abs/2006.07733) · [SimSiam](https://arxiv.org/abs/2011.10566) · [VICReg](https://arxiv.org/abs/2105.04906) · [Barlow Twins](https://arxiv.org/abs/2103.03230).
- Genomic preprints: [JEPA-DNA](https://arxiv.org/abs/2602.17162) / [code](https://github.com/NVIDIA-Digital-Bio/JEPA-DNA) · [ProteinJEPA](https://arxiv.org/abs/2605.07554) · [GenoJEPA](https://doi.org/10.64898/2026.04.02.716255).
- 1-bp grounding: [GPN](https://doi.org/10.1073/pnas.2311219120) · [Nucleotide Transformer](https://www.nature.com/articles/s41592-024-02523-z) · [DNABERT-2](https://arxiv.org/abs/2306.15006).
