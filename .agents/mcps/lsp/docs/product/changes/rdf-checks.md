# RDF diagnostics and graph checks

## Approved ownership in revision 2

The owner assigns single-file syntax diagnostics to LSP and assigns read-only SHACL validation and SPARQL retrieval to remote-memory. The graph operations will use explicitly selected context sources in a project directory or an identity-bound memory scope. The owner approved this boundary and the use of native files or named Markdown blocks. [Current graph contract](../../../../remote-memory/docs/product/changes/context-graphs.md)

The agent records its interpretation of a requirement in the owning scope, using a standalone formal source or an explicitly selected formal block in Markdown. It identifies the source, revision and owner-review state. A second agent must be able to retrieve the same interpretation and replay its check from those sources.

The approved runtime in revision 3 is the shared uv environment. The syntax provider keeps its file extensions and its unavailable-runtime diagnostic. [Shared runtime and replay](../../../../remote-memory/docs/product/changes/context-graphs.md#approved-runtime-in-revision-2)

## Verified revision 1

LSP-02 revision 1 records the owner's request for extension-based syntax diagnostics and read-only SHACL and SPARQL checks on explicit project graphs. The implementation and evidence below describe that revision. The [shared instructions](../../../../../AGENTS.md), [scope glossary](../../GLOSSARY.md) and [model](../../ontology.ttl) govern the change.

| Operation | Inputs and observable result |
| --- | --- |
| `diagnostics` | A Turtle file (`.ttl`, including `.shapes.ttl`) or a SPARQL query (`.rq` or `.sparql`) selects the native `rdflib` provider. Valid text has zero findings. Invalid syntax has a diagnostic with a file location. A missing runtime is reported separately. |
| `shacl_validate` | Supply `file` (Turtle SHACL Core shapes), nonempty `dataFiles` (Turtle facts and any schema to include), and `inference`. Report conformance and structured violations from pySHACL. Nonconformance is a completed validation. |
| `sparql_query` | Supply `file` (SPARQL query), the same explicit `dataFiles` and `inference`. Evaluate the query over their union. Preserve RDF terms in bindings, return ASK booleans and cap returned rows or triples. |

Both graph operations take an explicit inference mode of `none`, `rdfs`, `owlrl`, or `both`. Every input resolves inside the workspace. Files retain their own base IRIs. Evaluation is local and read-only. A query that requests another dataset or service, unsupported executable shape features, and failed or timed-out processing must produce a visible error. Syntax diagnostics parse a single file without executing a query or deciding graph conformance.

Revision 1 used the installed Pixi `lsp-python` with RDFLib, pySHACL and OWL-RL behind the existing MCP and native process runner. The [provider registry](../../../src/quality/registry.ts) owns file associations. Revision 1 exposed graph operations through the LSP tool registry.

## Acceptance

The original stdio suite exercised valid and malformed syntax, SHACL failure and success, explicit graph and inference selection, and local-only execution. The maintained [LSP diagnostics tests](../../../tests/rdf.ts) and [remote-memory graph tests](../../../../remote-memory/tests/graphs.ts) follow the current ownership. The [shared fixtures](../../../../../skills/project-foundation/assets/domain-ontology/) also distinguish an asserted ASK from the answer after RDFS and identify two different refund violations. Check target coverage separately when conformance supports a project decision.

The stdio replay returned false for the asserted shop query and true after adding the ontology and enabling RDFS. SHACL identified `shop:missingAmount` under `sh:MinCountConstraintComponent` and `shop:overLimit` under `sh:MaxInclusiveConstraintComponent`. A larger fixture returned 100 of 105 violations and preserved the total. The regression also checks missing tools, rejected external inputs and input file integrity.
