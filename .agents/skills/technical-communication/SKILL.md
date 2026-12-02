---
name: technical-communication
description: "Write technical documentation, communicate evidence and metrics, or author and validate Mermaid diagrams."
---

# Technical Communication

Identify who will use the result, what they need to understand or decide, the authoritative source, and the delivery format. Follow the branch for each requested output.

| Request | Workflow | Evidence to return |
|---|---|---|
| Write or restructure a guide, module README, or presentation of an approved specification | [Technical documentation](references/documentation.md) selects the reading path, format and document outline. The domain owner supplies requirements and decisions. | Check commands, links and the reader's path through the delivered artifact. Compile and inspect the final PDF when required. |
| Explain metrics, compare trends or produce a stakeholder report with supporting charts | [Data narrative](references/data-narrative.md) takes the decision, audience, source values and comparator through lens selection, confidence assessment and claim review. | Include the lenses used, their signals and baselines, source checks, caveats and the permitted strength of each claim. |
| Choose, author or debug a Mermaid diagram | [Mermaid diagrams](references/mermaid.md) takes the source relationships, audience and intended Markdown host or export target. | Report syntax parsing of the exact source, target rendering and fidelity to the source facts separately. |

For a guide containing a sequence diagram, use the documentation branch for the guide and the Mermaid branch for the figure. For a report containing metrics, establish the claims in the data branch before adapting their presentation. Use its audience-specific [report outlines](references/lenses-outputs-filemap.md#output-templates) for the evidence and the [documentation outlines](references/templates.md) for technical guides and repository entries.

Use a standard chart when it conveys the finding. If the requested artifact also needs bespoke poster or multi-panel composition, hand off the approved findings, evidence, claim limits, audience and export requirements. Preserve caveats and request editable source, export and alt text. Report any missing authoritative input, parser, renderer or export at the step it affects.

Paths beginning with `assets/`, `references/` or `scripts/` are relative to the directory containing this `SKILL.md`. Markdown links resolve from the file containing them.
