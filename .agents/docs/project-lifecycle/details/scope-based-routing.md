# Scope-Based Routing

Default for implementation tasks: load `code-craft`. Load it any time
you write or modify code logic.

| Task Type | Load This Skill | Skip When |
|---|---|---|
| Write/refactor code | `code-craft` | Typos, formatting, config changes |
| Diagnose a failure | `investigation` (diagnosis) | The request only asks where behavior lives |
| Define product intent/outcomes | `research-discovery` (ideation) | Intent is already clear and no product document is requested |
| Decide technical constraints/trade-offs | `architecture-design` | No architecture decision or technical specification is needed |
| Specify acceptance behavior (even without implementation) | `code-craft` testing reference | Behavior and evidence are already clear |
| Review code/specs | `reviewer` | User only asked for implementation |
| Navigate unknown code | `investigation` (code exploration) | Relevant files already known |

For consequential unknowns, use `working-principles/references/planning.md`; no fixed PRD/TRD/BDD chain is required. `ui-ux` owns journeys and `technical-communication` (documentation) owns document presentation.

#### Strategy: Embed Composition Pathways into the Instructions File

Use the [skill composition examples](skill-composition-pathways.md) to describe handoffs for complex tasks.
