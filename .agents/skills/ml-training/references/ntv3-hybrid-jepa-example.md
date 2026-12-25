# NTv3-8M Hybrid MLM + Latent-JEPA Example

Sources read: 2026-12-26.

**WORKED EXAMPLE / PROPOSAL:** This is an architecture illustration, not a verified implementation. It does **not** claim biological improvement.

**Role boundary:** The canonical contract, objective-selection table, collapse/stop conditions, 1-bp recipe, and label-free validation live in [latent-predictive-training.md](latent-predictive-training.md). Source lineage, hyperparameters, discrepancies, and URLs live in [jepa-sources-and-recipes.md](jepa-sources-and-recipes.md). This file only illustrates the proposed architecture.

```mermaid
flowchart LR
  LEGEND["[V] verified baseline component or fact<br/>[I] recommended adaptation<br/>Dashed arrows: EMA, optional paths, gradients, or monitoring<br/>Pinned attention_mask behavior: UNVERIFIED; no claim shown"]

  subgraph INPUT["Input and Masking"]
    SEQ["[V] Same sequence: unpadded ACGT, 1 bp = 1 token<br/>L in 1024, 2048, 4096, 8192; vocab 11"]
    X["[I] Context view x<br/>1-5 nt local masks plus contiguous 10-30% to 30-50% base spans<br/>strip context-target overlap; retain about 15% MLM-compatible base mask"]
    Y["[I] Target view y<br/>clean or differently masked"]
    SEQ --> X
    SEQ --> Y
  end

  subgraph ONLINE["Shared Online Encoder"]
    STEM["[V] 1D conv stem, k15"]
    DOWN["[V] 7 conv downsamples; divide sequence length by 128"]
    TRANS["[V] 2-layer Transformer at H128<br/>256-d, FFN 1024, 8 heads, RoPE and SwiGLU"]
    BOT["[V] H128 bottleneck = 8 / 16 / 32 / 64 latent tokens<br/>for L = 1024 / 2048 / 4096 / 8192<br/>One latent represents 128 sequence bases"]
    SX["s_x"]
    X --> STEM
    STEM --> DOWN
    DOWN --> TRANS
    TRANS --> BOT
    BOT --> SX
  end

  subgraph TEACHER["EMA Teacher"]
    EMA["[I] Teacher Encoder E-bar<br/>same stem + 7 downsamples + H128 Transformer<br/>stop-grad; EMA update 0.996 to 1.0"]
    SY["s_y at selected positions or sequence representative"]
    Y --> EMA
    EMA --> SY
  end

  TRANS -.->|EMA parameter update; no target loss gradient| EMA

  subgraph PREDICT["Predictor and Latent JEPA"]
    POS["[I] positional and z-mask information"]
    PRED["[I] Narrow Predictor P<br/>separate LR group; predictor-only warmup<br/>1000 steps at 1e-5"]
    SHAT["predicted s_y"]
    JEPA["[I] Latent JEPA loss D<br/>cosine plus variance and covariance hinge regularization<br/>lambda_JEPA about 0.45-1.0"]
    SX --> PRED
    POS --> PRED
    PRED --> SHAT
    SHAT --> JEPA
    SY -->|stop-grad target| JEPA
  end

  JEPA -.->|backprop to predictor| PRED
  JEPA -.->|online encoder gradient through P| SX

  subgraph DECODER["U-Net Decoder and Per-base MLM"]
    DECONV["[V] 7 deconv upsampling blocks with U-Net skips"]
    BASEF["[V] Decoder-side per-base features<br/>resolution restored to sequence length L"]
    HEAD["[V] Per-base MLM CE head<br/>output tensor [B,L,11]"]
    MLM["[V/I] Per-base masked-base CE<br/>native 15% Bernoulli and row promotion<br/>80% MASK, 10% random ACGT, 10% unchanged<br/>hybrid lambda_MLM about 0.1-1.0"]
    ALIGN["[I recommended] Optional decoder-side base-feature latent alignment<br/>at verified selected-base indices"]
    RESOLVE["1-bp preservation path<br/>per-base MLM CE plus optional base-feature alignment<br/>bottleneck JEPA alone supervises 128-bp bins, not single bases"]
    BOT --> DECONV
    DOWN -->|U-Net skip pyramid| DECONV
    DECONV --> BASEF
    BASEF --> HEAD
    HEAD --> MLM
    X -->|masked-base targets| MLM
    BASEF -.-> ALIGN
    BASEF --> RESOLVE
  end

  TOTAL["Combined hybrid objective<br/>lambda_JEPA x JEPA + lambda_MLM x MLM"]
  JEPA --> TOTAL
  MLM --> TOTAL
  ALIGN -.->|optional auxiliary base-resolution loss| TOTAL

  subgraph GATES["Collapse Monitors and Control Gates"]
    MON["[I] Collapse and stability monitors<br/>normalized feature std versus 1/sqrt(d)<br/>off-diagonal covariance and correlation<br/>predictor-target cosine and gradient norms<br/>EMA drift with 3x local-min rollback<br/>loss outlier guard"]
    PROBE["[I] Frozen linear and kNN probes<br/>per-base and pooled features"]
    CONTROL["[V/I] Matched-token-budget forward-only MLM control<br/>about 1% forward-NLL non-regression<br/>GPN-style per-base REF/ALT log-odds<br/>ATG and GT-AG motifs; saturation mutagenesis"]
    GATE["Gate: collapse, drift, outlier, NLL, and utility checks<br/>stop or preserve artifacts on failure<br/>no biological-improvement claims"]
    SHAT --> MON
    SY --> MON
    TOTAL --> MON
    BASEF --> PROBE
    MON --> GATE
    PROBE --> GATE
    CONTROL --> GATE
  end
```

## Text alternative

| Stage | Representation | Resolution / role |
|---|---|---|
| Context input | Masked NTv3 1-bp tokens | 1–5 nt local masks, base spans, retained MLM targets |
| Online encoder | `s_x` at H128 | 8/16/32/64 tokens: 128-bp bins |
| EMA teacher | Stop-grad `s_y` | Same architecture; selected latent target positions |
| Predictor | `ŝ_y` | Cosine + variance/covariance latent objective |
| U-Net decoder | Per-base features | Restores sequence length through seven deconvolutions/skips |
| MLM head | `[B,L,11]` | One prediction per base; primary 1-bp path |
| Gates | Monitors + controls | Collapse, NLL, probes, variants/motifs; no biological claims |

## Clarifications

- The EMA update arrow from the Transformer is shorthand for **all encoder parameters**: the stem, seven downsamples, and Transformer.
- The retained ~15% corruption is MLM-compatible base corruption. The JEPA branch uses 1–5 nt local masks plus 10–30%→30–50% contiguous base spans with context–target overlap stripped.

The bottleneck latent-JEPA path alone supervises 128-bp bins and does not claim 1-bp preservation; that path is the per-base MLM CE plus optional verified base-feature alignment.

## Verification status

Mermaid syntax was manually reviewed only (bundled parser dependencies unavailable locally, and no installation was authorized). Target rendering is **unverified in chat**; check rendering in a Mermaid-capable Markdown host.

## NTv3-8M project-owned gate

For the NTv3-8M single-cell project only, not as universal skill rules: use human-owned `BRD.md`/`SRS.md`, gated terms/credentials, a matched-token-budget forward-only MLM control plus ~1% forward-NLL non-regression, and a reserved test set. Do not make biological-function claims without controls and experiments.
