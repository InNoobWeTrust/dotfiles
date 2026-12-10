# Scoped graph retrieval and validation

RM-02 revision 1 records the approved move of the read-only graph operations to remote-memory. The receiving agent uses its [glossary](../../GLOSSARY.md), [ontology](../../ontology.ttl), [asserted knowledge base](../../facts.ttl) and [guardrails](../../guardrails.shapes.ttl). [LSP-02](../../../../lsp/docs/product/changes/rdf-checks.md) covers single-file syntax diagnostics.

| Public operation | Accepted behavior |
| --- | --- |
| `sparql_query` | Run a local read-only query from `file` over the union named in `dataFiles`. Return an ASK boolean, typed SELECT bindings or CONSTRUCT/DESCRIBE triples. |
| `shacl_validate` | Use the SHACL Core shapes from `file` against the named data. Return conformance and located constraint witnesses. Nonconformance is a completed check. |

Each operation takes `target` (an identified memory scope or an explicit project directory), `file`, nonempty `dataFiles`, and `inference` (`none`, `rdfs`, `owlrl`, or `both`). Every operand belongs to the same target and any explicit file selection. Project facts can stay in the project's own `docs/`. Direct note edits belong to the caller. Text search continues to use its existing corpus.

A source is a target-relative native filename (`.ttl`, including `.shapes.ttl`, or `.rq`/`.sparql` for queries), or a Markdown path with a selected block such as `requirements.md#refund-limit`. Use a `turtle` fence for data or shapes and `sparql` for a query. Its first content line is a native comment such as `# id: refund-limit`. A missing, ambiguous or wrong-language selection is an error. Prose and unselected examples stay outside the graph. Relative IRIs resolve against the containing document. Record the file revision, block ID, inference and owner-review status with a decision that relies on the result.

The shared RDF runtime and Bun's native Markdown parser implement this contract. Source reads respect remote-memory's scope, symlink and size boundaries. The existing graph behavior includes local-only execution, explicit failure for a missing processor or timeout and a 100-result return limit.

## Approved runtime in revision 2

LSP and remote-memory use the installed `uv run` command for the shared RDF helper. The shared runner owns the pinned dependencies and selects Python 3.15 outside the project environment. Provision the cache separately from an MCP request. Evaluation uses the cached environment offline and accepts only the selected inputs. The trusted runtime can import installed packages from its own library directories. Remove the RDF dependencies and exposed commands from Pixi's LSP environment once the new runtime passes both public MCP checks.

For this revision, verify Turtle and SPARQL syntax diagnostics, asserted and inferred queries, valid and invalid SHACL inputs, native and Markdown sources, and a clear error when the runtime is unavailable. Check the packaged six-server SHACL suite and the Delegate catalog's explicit `delegate_models` entry.

## Acceptance

Use a fresh MCP client to verify that LSP exposes syntax diagnostics and remote-memory exposes both graph tools. Run the same rule against equivalent standalone and embedded sources in a project and an identified memory scope. With inference fixed, the results must agree. For an inclusive refund limit of 1,000, a value of 1,000 conforms and 1,001 produces a maximum-inclusive violation. A fresh agent must be able to find the proposed rule, source, revision and replay instructions without the author's conversation. The owner's review determines whether the interpretation is accepted.

Run `bun run test` from each package. The [remote-memory graph suite](../../../tests/graphs.ts) and its [source selection cases](../../../tests/graph-sources.ts) check graph behavior over stdio. The [LSP syntax suite](../../../../lsp/tests/rdf.ts) checks editor diagnostics and tool ownership.

## Verification

Revision 2 passed fresh installed LSP and remote-memory connections after the RDF
packages were removed from Pixi's LSP environment. Managed Python 3.15.2 loaded the
pinned libraries from the uv cache offline. Both package test suites passed. The
LSP regression also exercises an empty uv cache and reports the native setup error.
The Delegate scope detects removal of `delegate_models` on its own.

### Revision 1 replay

A fresh connection recovered the proposed refund rule from the identified task scope. The standalone Turtle file and the named Markdown block both conformed at 1,000. At 1,001, the shape returned a violation on `urn:shop:amount` with `sh:MaxInclusiveConstraintComponent`, and the query returned 1,001 as an integer. All six package graphs conformed to their local SHACL shapes. Each shape also reported the removed capability when the shared scope test removed the asserted tool declarations. Owner review is pending.
