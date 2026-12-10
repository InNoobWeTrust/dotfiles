# Shared agent instructions glossary

This glossary covers the project that publishes the shared skills and rules. Its formal identifiers use the prefix `ctx:` for `urn:dotfiles:agent-context:`. A consuming project maintains its own domain documents.

| Term and identifier | Meaning in this project | Source |
|---|---|---|
| Taxonomy · `ctx:Taxonomy` | The glossary organizes concepts and names their synonyms. All four entries here are kinds of context layer. | [Vocabulary and identifiers](ontology.ttl) |
| Ontology · `ctx:Ontology` | The formal model defines a project scope and the relationship by which it documents a layer. | [RDFS model](ontology.ttl) |
| Knowledge graph · `ctx:KnowledgeGraph` | Asserted facts identify the layers this shared instruction pack documents and point to their actual sources. | [Asserted facts](facts.ttl) |
| Guardrails · `ctx:Guardrails` | A SHACL shape checks that this pack declares each of the four layers. | [Coverage shape](guardrails.shapes.ttl) |

From this directory, run `pyshacl -s guardrails.shapes.ttl -i none facts.ttl`. The expected result is conformance for `ctx:AgentFoundation`. Omitting a layer from that scope’s `ctx:documentsLayer` values should yield a missing-value violation. This check verifies the declaration. Following the source links and inspecting the evidence establishes what each layer contains. [Four-layer workflow](../skills/project-foundation/references/domain-ontology.md#project-context-on-every-request) · [Which files to show before coding](../skills/project-foundation/references/domain-ontology.md#before-coding-or-handoff)
