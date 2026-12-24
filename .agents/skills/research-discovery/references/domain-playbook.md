# Domain Curation

Turn sources and practitioner experience into actionable working knowledge for a learner (not a claim of expertise or automatic new skill).

## Contract

Inputs: domain, concrete task, learner baseline, time/resource limits, stakes, accessible material. Infer harmless defaults explicitly; ask only for material/safety gaps. No chosen domain/task → clarify before researching.

Use supplied sources first; discover native retrieval/authorized integrations only when needed (no required provider, MCP, interview access, or install). Without usable sources, return a scoped acquisition plan, not factual guidance. Reading never authorizes outreach, recording, publication, purchases, installs, risky practice, or private access. Respect consent, licensing, confidentiality, and anonymize anecdotes. High-stakes guidance stays educational until qualified review and authority exist.

## 1 — Frame the learning job (mandatory)

Define one observable task and success/failure criteria **before** gathering advice. State learner baseline, costly mistakes, scope, evidence needs, and budget proportional to stakes. Separate prerequisites from situational judgment; pick one representative case and one boundary/counterexample.

## 2 — Map and ground sources (mandatory)

Load [source-evidence.md](source-evidence.md). Map prerequisites, decisions, terms, and failure modes—not an exhaustive syllabus. Prefer primary/authoritative sources and practitioner cases; preserve locators and origin chains. Multiple retellings of one origin = one evidence line; keep single-source/unsupported claims provisional. Stop at agreed scope or budget and report gaps.

For relationship-dependent decisions, check the project's formal model (source facts + term IDs). When authoring is in scope, encode accepted relations as RDFS in Turtle, requirements as SHACL Core shapes, and repeatable queries as SPARQL; test an ordinary case and a missing-fact case. Keep disputed rules provisional.

## 3 — Extract practitioner judgment (mandatory when available)

Load [practitioner-elicitation.md](practitioner-elicitation.md). Use authorized conversations or supplied/public incident accounts. Capture cues, decisions, alternatives, trade-offs, failures, exceptions, and context; separate quoted/paraphrased experience from inference. Without practitioner evidence, mark unavailable and propose targeted questions—never invent interviews. Reconcile differing advice by conditions.

## 4 — Challenge and try (mandatory)

Load [validation-and-handoff.md](validation-and-handoff.md). Test against predeclared criteria using the representative and boundary cases within authority/resources. Label evidence type accurately (executed task vs. expert feedback vs. desk analysis vs. synthetic walkthrough—a walkthrough cannot prove competence). Without safe execution, give provisional guidance + next discriminating check.

## 5 — Deliver, then decide on packaging (mandatory)

Deliver the smallest useful brief/checklist (persistence requires authorized scope):
- [ ] Task, audience/baseline, constraints, success criteria
- [ ] Scoped taxonomy/glossary + formal ontology in project/subproject `docs/` (links or gaps)
- [ ] Source-linked conditional judgment cards and costly mistakes
- [ ] Disagreements, origin dependencies, unknowns, advice limits
- [ ] Check receipt (planned vs. performed, outcomes, unresolved risks)
- [ ] Next practice action + packaging decision via [packaging decision](validation-and-handoff.md#packaging-decision)

## Just-in-time composition

- Failure diagnosis → root-cause investigation (or 5 Whys/Fishbone inline)
- Scientific hypotheses → scientific research (keep separate from curation)
- Uncertain choice → decision-support (advisory only)
- Challenge evidence → independent review (or adversarial self-challenge)
- Reader-ready doc → document formatting (or plain Markdown)
- Retention/recall → memory management (no auto-profiling)
- Repeatable skill → skill authoring (separate authorization)

## Stops

- Missing concrete task → clarify first.
- Critical advice untraceable/conflicting beyond safe resolution → stop that recommendation, show gaps, continue safe work.
- Missing access/consent, danger, or resource limit → stop affected action; offer lower-risk check.
- Budget exhausted → deliver partial evidence with limits; never call coverage complete.
- Packaging criteria unmet → keep brief/checklist; no forced skill.

## Anti-patterns

| Temptation | Instead |
|---|---|
| Collect everything | Curate to the concrete task |
| Seniority = proof | Capture incident + limits |
| Citation count = consensus | Trace origin independence |
| Flatten to rules | Write conditional cards |
| Hide disagreements | Preserve competing conditions |
| Simulation = validation | Label evidence type |
| Every brief → skill | Apply packaging gate |
