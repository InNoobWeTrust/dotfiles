# Model Families and Modality Contracts

Sources read: 2026-10-15.

Choose this branch before neural-specific checks. Model family, modality, adaptation method, and backend are separate decisions.

| Task/data | Credible candidates | Critical contract |
|---|---|---|
| Tabular cls/reg | scikit-learn linear/forest/GBDT, XGBoost | Fold-local transforms, categorical/missing handling, group/time splits |
| Clustering/dim-red | scikit-learn / domain estimators | Stability/reconstruction/domain eval; no invented labels or gradients |
| Images | torchvision, timm/HF, Keras | Pretrained transform, channels/res, joint box/mask alignment |
| Audio | Domain stack / HF model+processor | Sample rate, channels, padding/masks, transcript alignment, speaker/session splits |
| Time series | Naive/seasonal + statistical/domain; justified neural | Rolling-origin splits, horizon, available future covariates |
| Multimodal / scientific | Unimodal baselines, late fusion, paired encoders | Pair/group ID, objective, missingness, per-modality contribution |
| Language / token seq | Transformers or domain arch | Vocab/feature semantics, masking (TRL only for matching LM post-training); latent-predictive/JEPA → [latent-predictive-training.md](latent-predictive-training.md) |

## Classical / tabular path

1. **Fit/convergence units:** Record solver iterations/tree rounds and warnings (no invented epochs/gradients/backprop).
2. **Fold-local transforms:** Put imputation, scaling, PCA, feature selection, resampling, and encodings inside each training fold's `Pipeline`—never fit on all rows before CV.
3. **Claim-matched folds:** Stratified (independent), group-aware (subjects/sites), time-aware (chronology); audit actual fold overlap.
4. **Selection vs. assessment:** Untouched final test or nested CV (never report winning inner score as unbiased final score). Tune thresholds/calibration on val/train folds only.
5. **Baselines & metrics:** Compare simple linear + tree candidates on identical folds/transforms/budgets; check imbalance, calibration, error scale.
6. **Fit/score/export proof:** Save fitted estimator **+ all fitted preprocessing**, column/category schema, split IDs, seeds, hyperparams, versions; reload via real scoring path and compare within tolerance. (Untrusted pickle/joblib/cloudpickle = code exec; scikit-learn cross-version load is unsupported.)
7. **Continuation:** Fitted pipeline enables scoring, not necessarily incremental fit (`warm_start`/`partial_fit` must be verified; otherwise resume = N/A).

**Boosting & early stopping:** Use rounds/trees and boosting's own APIs. XGBoost sklearn interface needs explicit `eval_set` (tutorial `X_test` is a tuning holdout, not protected test). Record monitored dataset/metric, direction, patience, `best_iteration`; verify external `eval_set` got the exact *training-fitted* transforms and check saved/reloaded `best_iteration` behavior.

## Vision, audio & temporal checks

- **Images:** Channels, color/range, resize/crop, pretrained norm; joint box/mask transforms; group related crops/frames/patients together.
- **Audio:** Sample rate/resampling, channels, padding/masks, transcript/event timestamps; split overlapping clips by speaker/recording/session.
- **Time series:** Only info available at forecast origin; audit overlapping windows, lags, imputation, future covariates; rolling-origin splits with gap policy; evaluate multi-step horizon vs. naive/seasonal baselines.

## Multimodal contract

1. **Audit paired identity** after filtering/shuffling/batching; preserve donor/subject/site/time groups across modalities; handle duplicate/related contrastive negatives.
2. **Process each modality** with pinned processor/backbone versions, norm, res/rate, geometry/timestamps, padding/truncation; preserve correspondence under joint augmentation.
3. **Define missingness** explicitly (zeros ≠ missing); test promised missing/noisy-modality behavior.
4. **Verify objective contributions** (per-modality losses, valid counts, weights, grads); watch for modality dominance.
5. **Compare simple alternatives** (unimodal + simple-fusion baselines, modality ablations on identical cohort/budget).
6. **Persist complete pipeline** (all encoders, fusion/head/adapters, processors, feature order, missingness policy, resume state); reload with valid + missing-modality inputs.

## Sources
[scikit-learn pitfalls](https://scikit-learn.org/stable/common_pitfalls.html), [CV](https://scikit-learn.org/stable/modules/cross_validation.html), [persistence](https://scikit-learn.org/stable/model_persistence.html) · [XGBoost sklearn](https://xgboost.readthedocs.io/en/latest/python/sklearn_estimator.html), [API](https://xgboost.readthedocs.io/en/stable/python/python_api.html) · [Grinsztajn et al. 2022](https://arxiv.org/abs/2207.08815) · [FPP3 tscv](https://otexts.com/fpp3/tscv.html) · [timm](https://huggingface.co/docs/timm/en/quickstart) · [Javaloy et al. 2022](https://proceedings.mlr.press/v162/javaloy22a.html).
