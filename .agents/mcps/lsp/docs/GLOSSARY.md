# LSP glossary

Within this server, terms use the prefix `lsp:` for `urn:dotfiles:lsp:`. The [parent glossary](../../../docs/GLOSSARY.md) defines the four context layers.

| Identifier | Meaning |
| --- | --- |
| `lsp:SyntaxCheck` | A native check that parses an individual file. |
| `lsp:Navigation` | A lookup against the matching language server. |
| `lsp:SourceFile` | A single workspace file on disk. |
| `lsp:reads` | The input a file-oriented operation reads. |
| `lsp:nativeProvider` | The native parser reported by diagnostics. |
| `lsp:rdfExtension` | A filename extension associated with RDF syntax diagnostics. |

The diagnostics provider parses Turtle and SPARQL files. A shapes file can parse successfully and still reject a data graph.

Follow the [ontology](ontology.ttl), [knowledge base of asserted facts](facts.ttl) and [executable guardrails](guardrails.shapes.ttl). The [governing change](product/changes/rdf-checks.md) defines the approved behavior. Use the [shared RDF commands](../../README.md#rdf-runtime) to check these files.
