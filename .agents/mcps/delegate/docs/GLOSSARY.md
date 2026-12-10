# Delegate glossary

Within this server, terms use the prefix `delg:` for `urn:dotfiles:delegate:`. The [parent glossary](../../../docs/GLOSSARY.md) defines the four context layers.

| Identifier | Meaning |
| --- | --- |
| `delg:ReadinessCheck` | Discovery of configured CLI workers. |
| `delg:DelegatedRun` | One bounded, non-interactive worker turn. |
| `delg:ModelDiscovery` | Explicit inspection of available model selectors without running a model. |
| `delg:WorkerHarness` | A locally configured CLI selected by a caller. |
| `delg:concerns` | The worker configuration that a tool discovers or invokes. |
| `delg:maximumDepth` | The depth at which another delegation is refused. |

The tool ownership graph and shape cover all three stable operations, including explicit model discovery. A configured harness can be selected. Readiness alone does not establish access to a specific model.

Follow the [ontology](ontology.ttl), [knowledge base of asserted facts](facts.ttl) and [executable guardrails](guardrails.shapes.ttl). Use the [shared RDF commands](../../README.md#rdf-runtime) to check these files.
