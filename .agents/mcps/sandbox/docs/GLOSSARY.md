# Sandbox glossary

Within this server, terms use the prefix `sb:` for `urn:dotfiles:sandbox:`. The [parent glossary](../../../docs/GLOSSARY.md) defines the four context layers.

| Identifier | Meaning |
| --- | --- |
| `sb:HostCommand` | A bounded process invocation on the host. |
| `sb:ContainerCommand` | A bounded command in an acquired container. |
| `sb:ExecutionContext` | A host sandbox or an acquired Linux container. |
| `sb:runsIn` | The execution context used by the command. |
| `sb:networkAllowed` | Whether the host mode permits network access. |

Container tools are available when startup detects a usable container engine. The declarations also describe host-only installations.

Follow the [ontology](ontology.ttl), [knowledge base of asserted facts](facts.ttl) and [executable guardrails](guardrails.shapes.ttl). Use the [shared RDF commands](../../README.md#rdf-runtime) to check these files.
