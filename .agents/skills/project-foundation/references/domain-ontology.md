# Formal domain ontologies

## Project context on every request

Start at the active project or subproject's own `docs/` (incl. scientific pilots). Maintain both the human-readable taxonomy (`GLOSSARY.md`) and formal ontology (`ontology.ttl` by default), linked from the scope's README or agent entry.

| Layer (read in order) | What to load |
|---|---|
| 1. Taxonomy & glossary | Term, definition, synonyms, broader concepts (SKOS), stable IDs. Use explicit subclass axioms for type inference. |
| 2. Ontology | Classes, properties, relationships (`ontology.ttl`). Align glossary IDs; separate accepted vs. proposed definitions. |
| 3. Knowledge graph | Asserted entity facts (`facts.ttl` or documented dataset/store mapping) with evidence & revision. Separate observations, inferences, hypotheses, and fixtures. |
| 4. Guardrails | Constraints/queries (SHACL `.shapes.ttl`, SPARQL `.rq`), targets, graph & inference setting, and result or missing proof. |

Load only the relevant slice per layer; reuse current readings on follow-up and pass scope, revisions, facts, checks, and gaps on handoff. Missing observation → claim stays open; inaccessible rule source or unexecuted required check → `UNVERIFIED`. **Zero-target validation = `UNVERIFIED`.**

- **Subprojects:** own both docs even if reusing parent definitions (cite parent IDs; load each required graph explicitly—a link never loads a graph). Surface conflicts first.
- **Maintained MCPs:** keep `GLOSSARY.md`, `ontology.ttl`, `facts.ttl`, `guardrails.shapes.ttl` under server `docs/`, linked from package README. Validate with a negative control when contracts change.
- **Authorized work vs. read-only:** draft missing docs from conversation/sources (mark unsettled meanings, send material changes to owner). Read-only work reports missing layers or drafts inline.
- **Research vs. production:** lightweight research uses the 2 docs + short study note; production links the same sources/checks to requirements, acceptance scenarios, and release decisions.

Source talk: Frank Coyle, *Ontologies as Guardrails for Agents* ([transcript](https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents)).

## Before coding or handoff

Write each new requirement or correction once in its owning scope (change proposal, accepted spec, or study note), linked from the scope's README/board/index with ID, revision, status, and acceptance case. Keep modeled definitions/assertions/constraints in their owning formal source; specs cite identifier, reviewed revision, and check.

Link `AGENTS.md` (read first), current glossary/model/facts/guardrail (relative path, section, or IRI + revision), exact replay command, cwd, environment, and any missing proof. Before the first dependent code edit or handoff:
- Author missing/changed draft material (incl. formal delta + distinguishing check) and open linked files to verify contents.
- Keep pending interpretations in the proposed change; preserve the accepted model until owner authorizes promotion.
- Show the owner compact file links, what changed/reused, and any decision needed.

Workers open named sources themselves (include content fingerprint/snapshot across worktrees if unpublished). Follow the authorized revision over stale handoff paraphrases; capture new owner corrections before resuming dependent work. Pause only dependent work on inaccessible/conflicting/superseded sources.

## Artifact selection & tooling

| Question | Source | Fixture |
|---|---|---|
| Concept labels / broader terms | SKOS in Turtle | [ontology.ttl](../assets/domain-ontology/ontology.ttl) |
| Type/domain/range entailments | RDFS axioms in Turtle | [ontology.ttl](../assets/domain-ontology/ontology.ttl) |
| Recorded facts | Asserted RDF (`facts.ttl`) | [facts.ttl](../assets/domain-ontology/facts.ttl) |
| Submission evidence/constraints | SHACL Core (`.shapes.ttl`) | [refund.shapes.ttl](../assets/domain-ontology/refund.shapes.ttl) |
| Membership / inference check | SPARQL `ASK` (`.rq`) | [anna-is-person.rq](../assets/domain-ontology/anna-is-person.rq) |

Record model/dataset revisions, query/shape, inference profile, and processor version. Tools: LSP MCP `diagnostics` (Turtle/SPARQL), remote-memory MCP `sparql_query` / `shacl_validate` (supports native files or `file.md#block-id` fences), or `uv run` (RDFLib/OWL-RL) / `uvx pyshacl`.

Worked examples (owner-audit boundary edit, RDFS inference, SHACL validation, and escalation beyond graph checks): [domain-ontology-examples.md](domain-ontology-examples.md).
