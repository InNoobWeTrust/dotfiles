# Recover Evidence Before Rerunning

Recovery grants no authority to retrain, overwrite, access private storage, upload, or spend compute. Missing access = unknown, not deletion.

## 1. Preserve & inventory

Identify run IDs, executed config/source/env, split manifest, and init. Do not edit original logs, delete checkpoints, run retention cleanup, or load untrusted pickles. Search authorized paths for structured history, trainer state, event files, tracker records, stdout/job logs, final exports, best/latest checkpoints, snapshots, and durable copies. Report searched and inaccessible locations.

## 2. Trace evidence loss

`effective schedule → eval call → callback/event → writer → persisted record → notebook field/filter → chart`

- Metric exists, chart omits it → presentation repair (not retraining).
- Console/tracker only → recording/export gap.
- Call absent/unproven → execution gap.
- Expected periodic event absent, final present → check callbacks, resume offsets, version semantics, rank writes, flushes.

Keep train `loss`, held-out `eval_loss`, full/subset val, and test distinct. Never interpolate missing validation as measured evidence.

## 3. Recoverability matrix

| Available evidence | Action within authority |
|---|---|
| Intermediate held-out metrics | Restore measured points with provenance; no retraining |
| Complete intermediate weights, no metrics | Re-evaluate unchanged val protocol within approved compute |
| Weights-only snapshots | Evaluation only (no resume promise) |
| Full resumable state | Continue in new outputs if authorized (won't recreate deleted history) |
| Final weights/scores only | Assess final model with verified split/protocol (no trajectory/best claim) |
| No usable artifacts | Report scope/unknowns; propose bounded rerun only for claims needing lost evidence |

Retrospective eval is a **recomputed checkpoint score**, not an original in-training observation (record timestamp, update, protocol, RNG differences). Never score every checkpoint on test to pick best—select on validation, freeze for test.

## 4. Claim-limited decision

```text
Observed IDs; searched & inaccessible paths:
Expected vs. found validation events:
Checkpoint updates, completeness & restore evidence:
Evidence-loss layer: plotting | recording | execution | retention | unknown:
Recoverable claims & eval cost / unavailable claims & why:
Decision: repair presentation/export | evaluate checkpoints | final-only scope | propose bounded rerun | blocked:
Authority needed & next safe action:
```
