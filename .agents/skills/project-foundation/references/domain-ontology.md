# Formal domain ontologies

## Project context on every request

Start at the active project or subproject’s own `docs/`, including for a scientific pilot. The agent maintains both the human-readable taxonomy (`GLOSSARY.md`) and the formal ontology (`ontology.ttl` by default). Link them from the scope’s README or agent entry. The glossary can act as the map to all four layers. A project with established filenames under its docs can use those names. If a project-owned glossary or ontology lives elsewhere, use its current revision during intake and record the layout gap. When relocation is authorized, move the maintained definitions into the scoped docs and update their readers. External vocabularies and datasets can stay at their authoritative sources.

| Read in this order | What the agent needs for this request |
|---|---|
| 1. Taxonomy and glossary | Find the term, definition, synonyms, broader concepts and stable IDs. A SKOS broader concept organizes terms. Use an explicit subclass axiom when a type inference is intended. |
| 2. Ontology | Read the relevant classes, properties and relationships in the formal model. Align glossary entries to their identifiers. Distinguish accepted definitions from proposed interpretations. |
| 3. Knowledge graph | Locate actual assertions about specific entities, with their evidence and revision. Use the project’s asserted Turtle graph (e.g. `facts.ttl`) or its documented mapping to an authoritative dataset or store. Keep observations, inferences, hypotheses and synthetic fixtures distinguishable. |
| 4. Guardrails | Locate the constraints and questions that apply to the intended claim or action. Record what they target, the graph and inference setting, and the result or missing proof. Use SHACL Core shapes (`.shapes.ttl`) or SPARQL queries (`.rq`) as appropriate. Check inputs before effects and returned facts before relying on them. |

Load or query the relevant slice at each layer. Reuse a still-current reading on follow-up and pass the scope, source revisions, applicable facts, checks and gaps on handoff. If there are no observations yet or no applicable rule is known, say which and why in the glossary or linked study/change note. An absent observation leaves a claim open. An inaccessible rule source or an unexecuted required check leaves the dependent conclusion `UNVERIFIED`. Treat a zero-target validation run as unverified for the intended records.

A subproject has its own two docs even when it shares all definitions. Cite the parent model and glossary, reuse their IDs and record local meanings or additions in the child. Read the relevant parent definitions and child additions together. When querying across files, load each required graph explicitly. A link in Markdown or Turtle does not load a graph. Surface conflicting definitions before relying on them.

For a maintained MCP, keep the local glossary, ontology, asserted knowledge base and guardrails in dedicated files under its own `docs/`, for example `GLOSSARY.md`, `ontology.ttl`, `facts.ttl` and `guardrails.shapes.ttl`. Link them from the package README. When tool ownership or a contract changes, update the terms and source-backed facts in the affected servers and validate each graph with its shapes. A negative control should reveal a missing capability or an incorrect value.

On authorized project work, the agent drafts missing documents from the conversation and sources, marks unsettled meanings, and brings material changes to the owner for audit. For read-only work, report the missing layer and its effect or return a draft inline. Without an identifiable project scope, use the supplied context and say which project evidence is unavailable if it matters. Continue independent work within the request.

For lightweight research, the two docs and a short study note can cover the four layers. A hypothesis gets a proposed meaning and a distinguishing observation. For production-bound work, link the same sources and checks to requirements, acceptance scenarios and the release decision. Recheck the evidence on promotion and keep the owner’s decision tied to the reviewed revision.

Frank Coyle describes the four levels around 15:07–16:07. He introduces guardrails as a next step after facts. Checking all four on each project request is the workflow here. [Original talk and transcript](https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents)

## Before coding or handoff

The receiving agent writes each new requirement or correction once in its owning scope. Use the existing change proposal, accepted spec section or study note as the entry for the unit. Link it from the scope’s usual README, board or study index if it is not already discoverable. Keep the requirement ID, revision, decision status and acceptance case with that entry. Keep each modeled definition, assertion or constraint in its owning formal source. The FRD, SRS, capability spec or study note cites its identifier, reviewed revision and check. Record intent, exceptions awaiting formalization and owner decisions where people review them.

In that entry, link the applicable project and subproject instructions (such as `AGENTS.md`) for the next agent to read first. Point to the current glossary terms, model, facts and guardrail at their reviewed revisions by relative path, section or IRI. Give the exact replay command, working directory, environment that supplies its tools, and any missing proof. Reuse existing links. Label background sources with the circumstance that calls for them. For a study replay, an earlier rehearsal may help explain conflicting results, and a production spec becomes relevant if the request changes production behavior.

Before the first dependent code edit or implementation handoff, author the missing or changed material in the authorized draft, including the formal delta and its distinguishing check when a domain rule changes. Open the linked files to check their contents. A pending interpretation belongs in the proposed change. Preserve the accepted model until the owner authorizes promotion. If the files already cover the request, leave them in place. A read-only agent reports any missing entry to the authorized writer before dependent coding starts. Show the owner a compact set of file links, what changed or was reused, and any decision needed. Proceed under the authority already recorded.

A worker takes the unit, shared entry and revision, permitted effects and expected check. It opens the named sources itself. A project-relative path and section are usually enough within one checkout. Across worktrees, identify the exact version, including a content fingerprint or authorized snapshot for unpublished files that could differ. If an old handoff paraphrases the rule differently, follow the file at the authorized revision. Capture a new owner correction in the shared record before dependent work resumes. When a required file is inaccessible, conflicting or superseded, report the specific locator and pause only the work that depends on it. On resume, check the current decision and reopen affected sources. Use original wording at intake, to resolve a discrepancy, or for an authorized independent audit.

## Choose the artifact by the question

| Question | Source to maintain | Worked file |
| --- | --- | --- |
| Which labels identify the same concept? Which concept is broader? | SKOS preferred labels, aliases and broader concepts in Turtle | [Shop vocabulary and schema](../assets/domain-ontology/ontology.ttl) |
| What follows from someone placing an order? | RDF Schema domain, range and subclass axioms in Turtle | [Shop vocabulary and schema](../assets/domain-ontology/ontology.ttl) |
| What did the source record? | Asserted RDF facts with stable entity and predicate identifiers | [Example shop records](../assets/domain-ontology/facts.ttl) |
| Does a submitted refund have the required evidence? | SHACL Core shapes specifying targets, paths and constraints | [Refund shape](../assets/domain-ontology/refund.shapes.ttl) |
| Is Anna known to be a person in this graph? | A SPARQL ASK query and its declared inference setting | [Person query](../assets/domain-ontology/anna-is-person.rq) |

Reuse the project's authoritative schema and identifiers. Keep the formal documents under the owning scope’s `docs/` and link the relevant facts, shapes and queries from its glossary. Record the source of each policy. If an existing system owns the facts, identify the mapping and snapshot that supplied the graph. The shop files are synthetic teaching data.

To reproduce an answer, record the model and dataset revisions, query or shape, inference profile and processor version. Use the query result or the structured SHACL report for comparison. For individual Turtle and SPARQL files the LSP MCP offers `diagnostics`. The remote-memory MCP offers `sparql_query` for retrieval and `shacl_validate` for validation. Supply the project directory or identified memory scope as `target`, a query or shapes `file`, explicit `dataFiles`, and `inference`. These can be native files or a locator such as `requirements.md#refund-limit` selecting a `turtle` or `sparql` fence whose first content line is `# id: refund-limit`. The receiving agent records its proposed interpretation and owner-review state with the entry. Preserve the containing document as the base for relative IRIs. Use an authorized Python environment for graph scripts. With uv available, use `uv run` with the reviewed requirements for RDFLib and OWL-RL, and `uvx` for the pySHACL CLI. Replay a check tied to a project environment in that environment.

## Prepare a rule for the owner’s audit

The agent authors the candidate from the conversation and supplies the files for the owner to inspect or run. For example, the owner first says “Refunds can be up to 1000,” then corrects it to “I meant below 1000.” Keep the same requirement ID, `RF-1`. The draft change records the original `shop:RefundShape` and the proposed edit on `shop:amount` from `sh:maxInclusive 1000` to `sh:maxExclusive 1000`. The accepted shape stays at its reviewed revision while the change is pending.

For this teaching example the agent can prepare both inputs in a disposable copy of the [fixture directory](../assets/domain-ontology/). In a project, use its actual candidate revision and include ready-to-run files with the change.

```sh
sed 's/shop:amount 50/shop:amount 1000/' facts.ttl > at-limit.ttl
sed 's/sh:maxInclusive 1000/sh:maxExclusive 1000/' refund.shapes.ttl > refund-r2.shapes.ttl
```

Give the owner these replay commands from that directory. Both validate the same asserted refund.

```sh
uvx pyshacl -s refund.shapes.ttl -i none -f human at-limit.ttl
uvx pyshacl -s refund-r2.shapes.ttl -i none -f human at-limit.ttl
```

The first should conform (exit 0). The second should report one violation (exit 1) for `shop:refund42`, path `shop:amount`, component `sh:MaxExclusiveConstraintComponent`. An amount of 999 should pass both, and 1001 should fail both. Record actual outcomes beside the expectation. The audit question is “Should exactly 1000 be refused?” Record the owner’s answer against the candidate revision. Until then the proposal can show a verified boundary case and a pending owner decision.

## Check an inference

Run both examples from the skill's [fixture directory](../assets/domain-ontology/). This Python example uses RDFLib and `owlrl` to query the asserted graph and a separate graph with RDFS inference.

```python
from pathlib import Path

from owlrl import DeductiveClosure, RDFS_Semantics
from rdflib import Graph

facts = Graph().parse("facts.ttl", format="turtle")
query = Path("anna-is-person.rq").read_text(encoding="utf-8")
print("Asserted:", facts.query(query).askAnswer)

inferred = facts + Graph().parse("ontology.ttl", format="turtle")
DeductiveClosure(RDFS_Semantics).expand(inferred)
print("With RDFS:", inferred.query(query).askAnswer)
```

Expect `Asserted: False` and `With RDFS: True`. The source says Anna placed an order. The domain of `shop:placed` makes her a `shop:Customer`, and the subclass axiom entails `shop:Person`. A false ASK means the specified graph has no matching solution. Claim a real-world negative only with explicit negative evidence or a source known to be complete for that question. Use OWL 2 RL when the domain requires an additional axiom such as an inverse property, and record that profile with the result.

## Validate a submitted record

Run pySHACL on the asserted facts with inference disabled. The shape targets refunds and requires at least one value for `shop:forOrder`. Checking that the value identifies an existing order requires a separate constraint or lookup. When checking a proposed action, verify that the intended record is among the shape's targets. A report can conform when zero records were targeted.

```sh
uvx pyshacl -s refund.shapes.ttl -i none -f turtle facts.ttl
uvx pyshacl -s refund.shapes.ttl -i none -f turtle invalid-refunds.ttl
```

The first command should exit 0 and report `sh:conforms true` for the refund of 50. The second should exit 1 with two violations on `shop:amount`. In the [invalid records](../assets/domain-ontology/invalid-refunds.ttl), `shop:overLimit` exceeds 1000 (`sh:MaxInclusiveConstraintComponent`) and `shop:missingAmount` omits the amount (`sh:MinCountConstraintComponent`). Match each result by `sh:focusNode`, `sh:resultPath` and `sh:sourceConstraintComponent`. A missing amount fails the submission requirement while the actual amount remains unknown.

For a proposed tool action, check the input format and applicable domain constraints before execution. Check the caller's authority separately and validate any relevant returned facts before accepting them as evidence. If a required reasoner or validator is unavailable, identify the unexecuted check and mark its result unverified.

## Beyond graph checks

SHACL and SPARQL validate modeled facts and constraints; they are rung 1 of verification and cannot establish program or protocol behavior. When the required property concerns behavior across executions, escalate through the installed `formal-verification` method.

The example adapts Frank Coyle's [ontology workshop](https://github.com/frankc/compass_ai/blob/fc3cc4eabcfd576188fd148dc06251296486b98a/guardrails_SOLUTION.ipynb). Formal semantics and tool options are defined in [RDF Schema](https://www.w3.org/TR/rdf-schema/), [SHACL Core](https://www.w3.org/TR/shacl/), [SPARQL ASK](https://www.w3.org/TR/sparql11-query/#ask) and the [pySHACL CLI reference](https://github.com/RDFLib/pySHACL#command-line-use).
