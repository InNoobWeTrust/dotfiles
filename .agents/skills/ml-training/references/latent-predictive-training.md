# Latent-Predictive Training

Sources read: 2026-12-26.

**Owner:** contract/objectives, collapse, 1-bp recipe, label-free validation. `[V]` sourced; `[I]` recommendation. Cold lineage/schedules/discrepancies: [jepa-sources-and-recipes.md](jepa-sources-and-recipes.md). Genomic JEPA is preprint-only.

## JEPA contract and anti-collapse

For compatible views/context/target `x,y`, encode `s_x=Enc(x)`, `s_y=Teacher(y)`, predict `Pred(s_x,z)`, minimize `D(s_y,Pred(s_x,z))`.

- [V] LeCun: `E(x,y,z)=D(s_y,Pred(s_x,z))`, minimize `z` (§4.4, Eqs. 10–12). Criteria: informative `s_x/s_y`, predictable `s_y`, minimal information in `z`; §4.6 H-JEPA; §4.7 hierarchical planning (not “HTP”).
- [V] Van Assel et al.: joint embedding has strictly weaker view-alignment than reconstruction when irrelevant features dominate; discard nuisance, not raw signal. Anti-collapse: stop-grad + EMA teacher + narrow predictor + masking. I/V-JEPA need no negatives or variance/covariance term; VICReg/LeJEPA SIGReg are alternatives.
- [I] Predict representation-space structure; do not erase base identity accidentally.

## Objective selection

| Objective | Use / avoid | Grounding and guardrails |
|---|---|---|
| **MLM CE** | Base identity; variants, motifs, splice, start codon; preserves 1 bp | [V] Per-base masking makes nucleotide evidence observable. [I] Keep as control/fallback unless latent supervision proves base resolution. |
| **Hybrid MLM + latent JEPA — DEFAULT for high-resolution genomics** | Keep CE on masked bases; add EMA-teacher latent prediction at selected positions/sequence representative | [I] Start `lambda_MLM≈0.1–1.0`, `lambda_JEPA≈0.45–1.0`; test VICReg/SIGReg regularization. [V] JEPA-DNA Table 11: mean relative AUROC gain across GUE Promoter, GUE Splice Site, and BEND Expression Effect +3.86% for token-level latent prediction with no MLM, +6.22% retaining token-level MLM + sequence-level JEPA; masked-token classification is stronger local signal than latent reconstruction. [V] ProteinJEPA adds masked-position cosine loss vs half-depth EMA teacher to ESM-2 MLM: 78/76 wins of 114 vs compute/step-matched MLM-only, median +0.0106 on structure/homology; cosine > MSE; JEPA-only degrades. |
| **Latent-only JEPA** | Coarse sequence function/long-context robustness only; **not** SNP effect, splice donor/acceptor, start codon, or motif discovery | [V] ProteinJEPA JEPA-only degrades. V-JEPA 2.1 weighted dense/context loss (Table 1 +Context Loss; Table 2 λ=0.5 weighted) raises ADE20K 33.8 vs 22.2 but lowers IN1K 72.6 vs 82.2 and SSv2 62.5 vs 72.8; naive constant-λ context copying is the failure mode in §2.3.1/Table 2. |

## Collapse and stop conditions

| Monitor | Actionable reading |
|---|---|
| Feature spread | Log std of `z/||z||_2` versus `1/sqrt(d)`; near-zero trend signals collapse [V, SimSiam Fig. 2]. |
| Redundancy | Off-diagonal covariance `||C||_F^2` [V, VICReg Eq. 4] and average squared off-diagonal correlation [Eq. 9]. [I] Effective rank `exp(H(lambda/sum lambda))` is a secondary sentinel, not a gate; no paper sets universal covariance-rank/condition-number thresholds. |
| Predictor | Output variance, predicted/target cosine, encoder/predictor/teacher gradient norms. |
| EMA drift | `d_ema=||Enc_clean-EMA_Teacher_clean||_2` on clean validation; JEPA-DNA A.3 rolls back when current `d_ema>=3×` its prior local minimum [V]. |
| Loss outliers | V-JEPA 2 skips steps above trailing mean + `k*std` [V]; [I] validate `k` in smoke runs. |
| Utility | Periodic frozen linear/kNN probe; a flat/falling probe is behavioral collapse even if latent loss improves. |

[V] I-JEPA has no quantitative collapse diagnostics; loss alone proves nothing. Check optimizer groups: BYOL App. I: predictor-LR ratio `lambda=1` → 5.5% vs `lambda=10` → 66.6% under τ=0 (no EMA target); JEPA-DNA uses 1,000-step predictor-only warmup at `1e-5`.

**Stop:** feature std → 0, probe flat/collapsing, or divergence → preserve artifacts, pause safely, block claims. [I] Before rerun, verify LR groups/warmup; don't spend through a known collapse/divergence tripwire.

## 1-bp / high-resolution recipe

1. **Name the loss grid.** For downsample `r`, tokens/sequence `ceil(bp/r)`. At H128, 1,024/2,048/4,096/8,192 bp become 8/16/32/64 latent tokens; bottleneck loss supervises 128-bp bins, not bases.
2. **Prove alignment.** Test target indexing through conv/downsample, deconv/U-Net skips, and mask upsampling; confirm targets map to intended positions. Keep per-base CE head trainable. [I] Supervise decoder-side base features if SNP-scale utility matters.
3. **Mix locality and context.** Use 1–5 nt masks for SNP/motif locality plus contiguous 10–30% → 30–50% spans (both over sequence bases, not H=128 latent tokens); strip context–target overlap; retain ~15% MLM-compatible base mask. Log selected-base/coverage counts.
4. **Retain likelihood evidence.** [V] GPN scores `log[P(ALT|context)/P(REF|context)]` by masking one variant position; recovers ATG, GT/AG, and TFBS motifs. Nucleotide Transformer Multispecies 2.5B unsupervised token predictions recover splice/polyA and correlate with saturation mutagenesis PCC 0.44. DNABERT-2 documents k-mer boundary fragility.

### Worked constraint: the NTv3-8M single-cell project

[V, repo/model-card] `InstaDeepAI/NTv3_8M_pre`: 7,692,475 params; 1 bp/token; vocab 11 (ACGTN + six special); unpadded 1,024/2,048/4,096/8,192-bp ACGT. k15 stem → seven conv downsamples (/128) → two-layer Transformer (256, FFN 1024, 8 heads, RoPE/SwiGLU) at H128 → seven deconv/U-Net skips → `[B,L,11]` per-base head; no causal decoder.

[V] Native loss: 15% Bernoulli targets, every row ≥1; 80% `[MASK]`/10% random ACGT/10% unchanged. No JEPA, EMA, VICReg, contrastive/auxiliary loss, or probe evaluator. Pinned remote code ignoring `attention_mask`: **UNVERIFIED** against gated code. [I] Bottleneck JEPA sees 128-bp latents; preserve 1 bp with decoder features or MLM CE.

**Project-only gates:** human-owned `BRD.md`/`SRS.md`, gated terms/credentials; matched-token-budget forward-only MLM + ~1% forward-NLL non-regression; test reserved; biological claims require computational controls and experiments. Not universal skill rules.

## Label-free / downstream validation

- Freeze before test. [V] I-JEPA App. A.2 linear-evaluates the EMA target encoder. [I] Probe per-base and pooled features with linear/kNN; use attentive/multilayer probes for unnormalized L1 plus low-shot/decoding.
- Compare ref/alt cosine, GPN-style base log-odds, saturation mutagenesis, ATG/GT/AG logos, and CKA vs MLM-only; similarity is not biological validation.
- Match token/step budget, loader, masks, seeds, reporting; use an MLM control; report forward NLL plus per-unit uncertainty. Never claim biological improvement without measured controls.
- [V] No peer-reviewed genomic JEPA exists; none verified supervises one separate latent per held-out base. Test mutation fidelity, strand/task dependence, and patch size as disconfirmers. Variant facts: cold reference.

## Sources

- [LeCun 2022](https://openreview.net/forum?id=BZ5a1r-kVsf) · [Van Assel](https://arxiv.org/abs/2505.12477)
- [I-JEPA](https://arxiv.org/abs/2301.08243) · [V-JEPA 2](https://arxiv.org/abs/2506.09985) · [ProteinJEPA](https://arxiv.org/abs/2605.07554) · [SimSiam](https://arxiv.org/abs/2011.10566) · [VICReg](https://arxiv.org/abs/2105.04906) · [BYOL](https://arxiv.org/abs/2006.07733)
- [GPN](https://doi.org/10.1073/pnas.2311219120) · [Nucleotide Transformer](https://www.nature.com/articles/s41592-024-02523-z) · [DNABERT-2](https://arxiv.org/abs/2306.15006)
- [GenoJEPA preprint](https://doi.org/10.64898/2026.04.02.716255) · [JEPA-DNA preprint](https://arxiv.org/abs/2602.17162) · [code](https://github.com/NVIDIA-Digital-Bio/JEPA-DNA) · [TS-JEPA preprint](https://arxiv.org/abs/2509.25449) · [LeJEPA preprint](https://arxiv.org/abs/2511.08544)
- [NTv3-8M model card](https://huggingface.co/InstaDeepAI/NTv3_8M_pre)
