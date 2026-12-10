# Decisions glossary

Within this server, terms use the prefix `dec:` for `urn:dotfiles:decisions:`. The [parent glossary](../../../docs/GLOSSARY.md) defines the four context layers.

| Identifier | Meaning |
| --- | --- |
| `dec:Discovery` | An operation that checks whether an advisory provider route is usable. |
| `dec:Evaluation` | An advisory answer for the supplied state and questions. |
| `dec:ProviderRoute` | An upstream model route available to the decision server. |
| `dec:uses` | The provider route whose availability the operation checks or consumes. |
| `dec:fallbackHttpStatus` | An upstream response status that permits trying the next provider. |

The catalog declares `evaluate` conditionally. Discovery must verify a usable provider route before a caller can use it.

Follow the [ontology](ontology.ttl), [knowledge base of asserted facts](facts.ttl) and [executable guardrails](guardrails.shapes.ttl). Use the [shared RDF commands](../../README.md#rdf-runtime) to check these files.
