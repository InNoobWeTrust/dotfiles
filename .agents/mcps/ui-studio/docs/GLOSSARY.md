# UI Studio glossary

Within this server, terms use the prefix `ui:` for `urn:dotfiles:ui-studio:`. The [parent glossary](../../../docs/GLOSSARY.md) defines the four context layers.

| Identifier | Meaning |
| --- | --- |
| `ui:SessionOperation` | An operation on a disposable draft session. |
| `ui:CatalogLookup` | A read of the renderer catalog for a session. |
| `ui:DraftSession` | The in-memory lifetime of a shared UI draft. |
| `ui:concerns` | The session that owns the board or its renderer catalog. |
| `ui:initialRevision` | The board revision returned when a new session is acquired. |

A session owns its draft and renderer catalog. Catalog availability depends on browser initialization.

Follow the [ontology](ontology.ttl), [knowledge base of asserted facts](facts.ttl) and [executable guardrails](guardrails.shapes.ttl). Use the [shared RDF commands](../../README.md#rdf-runtime) to check these files.
