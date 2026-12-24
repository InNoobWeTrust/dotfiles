# Research Ideation

Literature-grounded scientific discovery, hypothesis generation, and falsifiable proposals. All `references/` paths resolve from this skill's directory. Load tournament, anti-sycophancy, and proposal references when reaching those phases.

**Inputs:** research question, sources, observed entities/data, constraints, baselines. **Output:** competing source-grounded hypotheses and a discriminating experiment with uncertainties and negative controls (in the domain's actual units; biological assays are examples). Missing sources/capabilities limit claims—never invent evidence or install tools.

> **Mindset:** Explore boldly and challenge assumptions; do not let software bureaucracy (TDD, slicing, premature glossary freezing) paralyze ideation. Anchor ideas in mechanistic reality.

### Study domain record

Read the study/subproject's `docs/GLOSSARY.md` and `docs/ontology.ttl` (or equivalents), plus relevant knowledge-graph facts/guardrails. Draft missing local docs within write scope, reusing parent term IDs; keep definitions/synonyms/units in the glossary, classes/measurement relations as SKOS/RDFS in Turtle, and provisional meanings visible. Before writing analysis code, share the study note's path/revision linked to terms, data, and checks. Validate shapes (e.g., SHACL unit checks) on synthetic cases while marking empirical checks pending until real data exists.

## 4-Phase Pipeline

`1. Modality & Physical Entity Mapping` → `2. Divergent Hypothesis Generation (Idea Tournament)` → `3. Adversarial Falsification & Literature Grounding` → `4. Falsifiable Proposal & Experiment Blueprint`

### Phase 1: Modality & Physical Entity Mapping

State the outcome to improve and failure that matters. Extract source-backed causal principles (what must hold, why, under which assumptions); label cross-domain transfers as hypotheses, not source requirements. Inventory measured entities before proposing any model:
1. **Physical entity & assay coordinates:** what is measured (e.g., 1D DNA sequence, RNA transcript, chromatin fragments, single-cell counts, CyTOF intensities). **Never conflate modalities.**
2. **Data lineage & resolution:** continuous tracks (BigWig), intervals (BED), sparse cell-by-gene counts, or tabular features.
3. **Baseline assets:** lab repos, published datasets, public GEO/bioRxiv/PubMed baselines.

### Phase 2: Divergent Hypothesis Generation (Idea Tournament)

Produce **≥3 competing hypothesis angles** (different mechanisms, not minor tweaks):
- **Angle A (Conservative / Foundational):** direct extension of verified published methods.
- **Angle B (Cross-Disciplinary / Analogical Leap):** mechanism transferred from an adjacent domain.
- **Angle C (High-Risk / High-Reward / Status-Quo Breaking):** first-principles “what-if” challenging dogma, with explicit kill criteria.

For each angle, state: **source principle → intervention → mechanism → user-relevant outcome → refuting observation**. *See [hypothesis-tournament.md](hypothesis-tournament.md).*

### Phase 3: Adversarial Falsification & Literature Grounding

Critique all 3 hypotheses on the **4 Scientific Rigor Axes**:
1. **Modality integrity:** math/architecture matches input (e.g., MLM needs sequence, not just gene counts).
2. **Mechanistic plausibility:** biophysical/causal pathway supported by inspected literature.
3. **Falsifiability & negative controls:** exact disconfirming test; state what each control can/cannot prove (a recovery spike does not prove absence of target contamination—specify blanks/negative comparisons matched to the assay).
4. **Feasibility & compute:** executable on available hardware within budget.

**Drift check:** confirm the experiment still tests the original outcome and causal principle (not a leaf detail or unvalidated proxy). After null results, revisit the hypothesis rather than escalating infrastructure/prompts. Preserve negative results. *See [scientific-anti-sycophancy.md](scientific-anti-sycophancy.md).*

### Phase 4: Falsifiable Proposal & Experiment Blueprint

Deliver: (1) executive research brief & literature gap, (2) causal hypothesis separating source facts, transfer assumptions, and untested predictions, (3) notebook-ready in silico/in vitro protocol (data prep, model, loss), (4) statistical confidence & interpretability (saliency, in-silico mutagenesis, perturbation, p/FDR bounds), (5) negative controls & kill criteria. *See [proposal-template.md](proposal-template.md).*

## Stops & completion

- **Unsupported core:** no inspected source or entity conflict → report gap/conjecture, not grounded claim.
- **Lost relevance:** experiment only moves a proxy/leaf detail with no causal link to outcome → reframe.
- **Evidence/authority:** missing data/capability/authority blocks the experiment, not ideation; never guarantee improvement.
- **Deliverable:** 3 angles, causal links, 4-axis critique, negative controls, feasibility, kill criteria (no new tracking artifact required).

## Anti-patterns

| Anti-pattern | Fix |
|---|---|
| Bureaucracy trap | Start with entities, hypotheses, and experimental value |
| Leaf-detail drift | Tie details to the causal principle and outcome |
| First-principles dogma | Keep stories falsifiable; preserve contrary data |
| Buzzword mashup | Demand step-by-step physical/causal data flow |
| Modality blindness | State tensor shape, unit, and coordinates in Phase 1 |
| Unfalsifiable claims | Define positive signals and negative control baselines |
| Sycophantic validation | Zero-fawn gating + disconfirming tests ([scientific-anti-sycophancy.md](scientific-anti-sycophancy.md)) |
