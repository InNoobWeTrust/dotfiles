# Remote memory glossary

Within this server, terms use the prefix `mem:` for `urn:dotfiles:remote-memory:`. The [parent glossary](../../../docs/GLOSSARY.md) defines the four context layers.

| Identifier | Meaning |
| --- | --- |
| `mem:GraphQuery` | A read-only SPARQL question over explicitly selected facts. |
| `mem:ShapeCheck` | A SHACL Core conformance check on explicitly selected facts. |
| `mem:TextSearch` | A lexical search in a selected scope or directory. |
| `mem:SelectedSources` | Sources in one identity-bound memory scope or project directory. A named Markdown block is one source. |
| `mem:reads` | The explicit selection a retrieval or verification operation reads. |
| `mem:inferenceMode` | An offered inference profile for this explicit graph selection. |
| `mem:FormalSource` | A named native document or a selected Markdown block. |
| `mem:DataGraph` | The union of the explicitly selected Turtle data sources. |
| `mem:ShapesGraph` | The selected Turtle source that defines the SHACL Core constraints. |
| `mem:Query` | A selected SPARQL document or block. Its `mem:queries` relationship identifies the data graph. |
| `mem:validates` | Relates a shapes graph to the data graph it checks. |

A text hit identifies where to read. A query answers against the selected graph and inference mode. A SHACL report checks the named shapes. Owner review determines the status of the interpretation.

Follow the [ontology](ontology.ttl), [knowledge base of asserted facts](facts.ttl) and [executable guardrails](guardrails.shapes.ttl). The [governing change](product/changes/context-graphs.md) defines the approved behavior. Use the [shared RDF commands](../../README.md#rdf-runtime) to check these files.

## Query the knowledge base

Select `GLOSSARY.md#graph-tools` and `facts.ttl` with inference `none` in this directory to retrieve the graph operations by their modeled types.

```sparql
# id: graph-tools
PREFIX mem: <urn:dotfiles:remote-memory:>
PREFIX schema: <https://schema.org/>
SELECT ?name WHERE {
  mem:Server schema:potentialAction ?tool .
  ?tool a ?kind ; schema:name ?name .
  VALUES ?kind { mem:GraphQuery mem:ShapeCheck }
}
ORDER BY ?name
```
