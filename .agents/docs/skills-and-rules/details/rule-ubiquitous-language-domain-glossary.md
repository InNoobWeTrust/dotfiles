# Ubiquitous language and project context

The current [code-quality rule](../../../rules/code-quality.md) covers domain vocabulary. The [project context workflow](../../../skills/project-foundation/references/domain-ontology.md#project-context-on-every-request) explains how an agent maintains and checks the four layers.

Every project or subproject keeps a human-readable taxonomy/glossary and a formal ontology under its own `docs/`. At intake, the agent uses the relevant terms and relations, checks what the evidence actually establishes, and identifies applicable constraints. In a lightweight study, definitions can be provisional and measurements can still be missing.

Use the glossary to distinguish true aliases from different concepts. For example, determine whether “supplier” and “vendor” identify the same role before using them interchangeably. Give a settled concept one identifier and record its synonyms. Surface conflicting meanings for the domain owner to audit. Ordinary variable and helper names need entries only when they carry shared domain meaning.
