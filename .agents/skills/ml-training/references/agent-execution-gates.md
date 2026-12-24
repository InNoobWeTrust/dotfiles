# Agent Execution Gates

Applies to new, changed, resumed, diagnostic, analysis-only, and recovery ML work. Scale gates to the claim, recording any reduction and why remaining evidence suffices (never reduce to avoid a failure).

## Experiment contract ledger

One block per independently evaluated run/unit (`R-001`, ...). Status: `user-decided` | `derived` | `open` (an `open` semantic row blocks implementation until owner decides). Cite requirement IDs in code, tests, and receipts; preserve prior values in the audit trail on change.

```text
Run/unit: <portable identity>
R-___ | field: <field> | value: <decision or derivation> | status: <status>
```

Required rows: scientific claim, prediction unit, exact train/val/test IDs; seed roles (prep/train/eval/masking + exact config names—never conflate); eval population (full vs. named subset + why); metric direction/denominator/masking/weighting/aggregation; padding/truncation/packing/window/mask policy; resource policy with approved source per limit; reproducibility boundary; acceptance threshold, named baseline, stop rule, failure outcome.

## Gate sequence

| Gate | Pass artifact | Veto |
|---|---|---|
| **G0 Contract** | Approved ledger, named baseline, acceptance & stop rules, zero `open` rows | Ambiguity in claim, split, population, metric, representation, resources, or acceptance |
| **G1 Data/repr** | Prepared-data profile, tokenizer alphabet coverage, zero-`<unk>` test, dup hashes, grouping, overlap, lengths, balance, label quality | Unaccounted symbols, unknowns, or ambiguous representation |
| **G2 Split/leak** | Actual-loader trace, overlap proof, independence unit, train-only preprocessing | Filename assumptions, shared-unit leakage, preprocessing contamination, protected-pop overlap |
| **G3 Objective/update** | Hand-checkable loss/denominator/weights/labels/masks, expected scale, finite grads for trainable params, frozen params unchanged | Objective/metric mismatch, inactive terms, invalid denom, missing updates, unintended frozen edits |
| **G4 Smoke** | Real-data receipt crossing held-out eval/log/save, production reload, promised resume/retention | Mocked core path, console-only proof, missing boundary, failed reload, unsupported restore |
| **G5 Pilot vs baseline** | Candidate + immutable baseline under identical pop/metric/direction/aggregation; candidate improves; baseline survives | Changed protocol, post hoc metric/direction, subset drift, lost baseline |
| **G6 Production/report** | Full receipt, frozen selection before test, report, artifact index, rendered & inspected, portable paths | Partial-as-full, test-driven selection, mislabeled series, unrendered report, local-only ID/path |

## Receipt schema

```text
claim: <supported claim>
evidence kind: measured | projected   # projected must state basis/assumptions/arithmetic
command/entry point: <exact invocation>
run identity: <portable ID, config hash, source rev>
data/split identity: <fingerprints + exact population>
seed roles: <prep/train/eval/masking + config names>
units: <updates, samples, tokens, etc.>
artifact paths: <portable path + purpose>
metric: <definition, direction, denominator, masking, weighting>
recomputation: <how a verifier recomputes it>
environment: <framework/backend/version/hardware/resources>
verifier: <independent identity>
verdict: PASS | VETO
```

## Independent verifier, necessity & traceability

- **Verifier pass:** Separate read-only context; receives contract + artifacts (not author narrative). Checks claim↔receipt, objective↔metric↔population, splits, restarts/resumes, baseline/selection, portability. Max 3 bounded corrections with log; semantic changes return to G0.
- **Necessity receipt (per added check):** `check`, `failure prevented`, `likelihood + evidence`, `cost`, `if removed`, `verdict (keep|simplify|remove)`. No speculative layers; keep operational caps in config defaults, not source constants.
- **Resource provenance:** Every byte/thread/batch/GPU/rank/device cap cites approved config/default + authority. Compare requested vs. realized ranks/threads/devices at startup; mismatch vetoes dependent claims.
- **Test traceability:** Map `R-___ -> test/check -> receipt/artifact`; no unapproved mocking of owned core paths; visually inspect rendered reports.
- **Artifact-context gate:** Relative portable paths only (no host paths or local-only run IDs); copied bundle must stay self-contained.
- **Done vs. blocked:** *Done* = contract met + receipts + independent `PASS`. *Blocked* = unresolved owner decision or missing authority/access/capability.
