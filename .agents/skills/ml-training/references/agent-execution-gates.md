# Agent Execution Gates

## 1. Purpose and scope

Apply to new, changed, resumed, diagnostic, analysis-only, and recovery work for
any ML run. Scale evidence to the claim: a smaller diagnostic may reduce a gate,
but record the reduction and why remaining evidence is sufficient. Never reduce
a gate merely to avoid a failure.

## 2. Experiment contract ledger

Create one short ledger block per independently evaluated run/unit in the existing
record. Assign stable IDs such as `R-001`. Every row has one status:
`user-decided` for an owner choice, `derived` for an approved source/config, or
`open` for unresolved meaning.

```text
Run/unit: <portable identity>
R-___ | field: <field> | value: <decision or derivation> | status: <status>
```

Required rows:

- Scientific claim, prediction unit, and exact train/validation/test identities.
- Preparation, training, evaluation, and masking seed roles, with exact config
  names. Do not invent a deterministic evaluation seed or conflate seed roles.
- Evaluation population: full held-out split or named diagnostic subset, and why.
- Metric direction, denominator, masking, weighting, and aggregation.
- Padding, truncation, packing, bin/window, and mask policy.
- Resource policy with the approved source of every limit; reproducibility boundary
  for source, config, data, environment, hardware, and stochastic behavior.
- Acceptance threshold, named baseline, direction, stop rule, and failure outcome.

An `open` semantic row blocks implementation and requires asking the owner.
Implementation, tests, and receipts cite requirement IDs. A changed row updates
the contract and affected docs before work continues; preserve the prior value in
the existing audit trail instead of silently replacing it.

## 3. Gate sequence

For each gate, the required artifact must satisfy its pass condition. A smaller
claim may reduce a gate only when the ledger names the reduction and reason.

### G0 — Contract approved

- **Artifact | Pass:** approved ledger, named baseline, acceptance rule, and stop
  rule; no `open` semantic rows; implementation/tests cite requirement IDs.
- **Veto:** ambiguity in claim, split, population, metric, representation, resources,
  or acceptance.
### G1 — Data and representation profile
- **Artifact | Pass:** prepared-data profile; covered tokenizer alphabet, explicit
  ambiguity/unknown behavior, zero-`<unk>` property test; duplicate hashes,
  source grouping, overlap, lengths, truncation/packing, padding/masks, balance,
  and label quality.
- **Veto:** unaccounted symbols, unknowns, or ambiguous representation.
### G2 — Split and leakage proof
- **Artifact | Pass:** actual-loader trace and overlap proof; correct independence
  unit, train-only preprocessing fit, and no train/validation/test overlap.
- **Veto:** filename assumptions, shared-unit leakage, preprocessing contamination,
  or protected-population overlap.
### G3 — Objective and update proof
- **Artifact | Pass:** hand-checkable objective receipt; explicit/contributing loss,
  denominator, weights, labels, and masks; expected scale; finite gradients for
  intended trainable parameters; frozen parameters unchanged.
- **Veto:** objective/metric mismatch, inactive terms, invalid denominator, missing
  updates, or unintended frozen-parameter changes.

### G4 — Smoke receipt

- **Artifact | Pass:** real-data receipt crossing held-out eval/log/save; production
  reload; promised resume/retention verified.
- **Veto:** mocked core path, console-only proof, missing boundary, failed reload,
  or unsupported restore/retention claim.

### G5 — Pilot versus frozen baseline

- **Artifact | Pass:** candidate receipt and immutable baseline under the same
  population, metric, direction, and aggregation; candidate improves; baseline survives.
- **Veto:** changed protocol, post hoc metric/direction, subset drift, or lost baseline.

### G6 — Production evidence and report gate

- **Artifact | Pass:** full-run receipt, frozen selection, report, artifact index;
  full contracted evaluation, selection before test, stated purposes, inspected
  render, and portable paths.
- **Veto:** partial-as-full evidence, test-driven selection, mislabelled series,
  unrendered report, local-only ID, or unusable path.

## 4. Receipt schema

Every material claim needs a receipt. Prose may interpret one but is not evidence.

```text
claim: <supported claim>
evidence kind: measured | projected
command/entry point: <exact invocation or callable>
run identity: <portable ID, config hash, source revision>
data/split identity: <fingerprints and exact population>
seed roles: <preparation/training/evaluation/masking and exact config names>
units: <updates, samples, tokens, and other relevant units>
artifact paths: <portable path and purpose for each artifact>
metric: <definition, direction, denominator, masking, weighting>
recomputation: <how a verifier recomputes it>
environment: <framework/backend/version/hardware/resources>
verifier: <independent identity>
verdict: PASS | VETO
```

A projected value must state its measurement basis, assumptions, and arithmetic.
Never label or format it as measured. Timings, throughput, counts, and sizes without
a receipt cannot support completion claims.

## 5. Independent verifier pass

Use a separate read-only context from the author. Give the verifier the contract
and artifacts, not the author's narrative. Verify claim-versus-receipt,
objective-versus-metric-versus-population, split contamination, unaccounted
restarts/resumes, baseline/selection discipline, and report portability.

Return `PASS` only when the contract is satisfied; otherwise return `VETO` with a
specific defect and affected requirement IDs. Permit at most three bounded
corrections and maintain a correction log. Never silently change the objective,
data, evaluation population, metric, or contract; a semantic change returns to G0.

## 6. Necessity receipt for every added check

```text
check: <specific check>
failure prevented: <observed failure class>
likelihood: <low | medium | high, with evidence>
cost: <runtime / complexity / false alarms>
if removed: <claim or boundary that breaks>
verdict: keep | simplify | remove
```

Do not add a check for an imagined failure without this receipt. Prefer one strong
check over layered redundant checks; remove duplicate hashing or re-verification.
Operational policy limits belong in config defaults, not source constants.

## 7. Resource provenance

Every byte, thread, batch, GPU, rank, or device limit cites the approved
config/default that set it and its approving authority. Never invent a cap. At
startup, compare requested versus realized ranks, threads, and devices, report
mismatch, and veto dependent claims until the approved config or owner resolves it.

## 8. Test traceability

Map `R-___ -> test/check -> receipt/artifact`; every test needs a requirement and
untraceable tests do not establish completion. Do not mock owned core paths unless
the owner approves the exact boundary and limitation. Manually inspect and sign
off visual/document artifacts; proxy assertions cannot prove rendered correctness.

## 9. Done versus blocked

- **Done:** contract satisfied, required receipts present, independent verdict `PASS`.
- **Blocked:** genuine owner decision unresolved, or authority/access/capability
  is missing.

Do not stop halfway for implementation choices the agent may make. Do not decide
semantic choices. Keep ordinary implementation decisions separate from claim,
split, data, metric, and policy changes.

## 10. Artifact-context gate

Identify the reader, action, and portable inputs before authoring. Put generated
artifacts in an artifact directory with purpose-bearing names. Use paths relative
to a stated experiment/artifact root; no absolute host paths or local-only run IDs.
Render and visually inspect reports, verify series against receipts, sign off, and
ensure the copied bundle remains understandable outside the authoring checkout.
