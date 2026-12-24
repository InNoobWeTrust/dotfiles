# Structure, Flow, and Contribution Discoverability

Selection and labeling layer—not a second architecture/tracing method. Separate import, package, external-dep, and runtime-wiring evidence. Placement/dependency changes require the architecture owner to settle responsibilities, edge direction, edge delta, and affected consumers (missing evidence/owner → label partial/`UNVERIFIED`). Source lineage: [sources.md](sources.md).

## Scales

| View | Project internals | Module internals |
|---|---|---|
| Dependencies | Packages/modules/services and direction | Selected module's files/classes/functions and relationships |
| Dataflow/responsibility | Entry/input → responsible blocks → output/effects | Module input → transforms/state/effects → output & failure path |

For tiny programs one view may cover both (state which nodes). Otherwise explain any N/A or deferral.

## Expose existing evidence

1. Reuse an existing graph/navigation tool; inspect traversal scope and omissions (aliases, generated code, plugins, reflection).
2. Filter/group to a focused neighborhood—avoid unreadable whole-repo hairballs.
3. Fallback when generators are absent: focused manual source-backed diagram/list labeled partial.
4. Make refresh discoverable: exact command, scope, source rev, config/filter.

Label every delivered view with: **question & scope**, **evidence type** (static imports vs. source-traced path vs. observed runtime), **edge direction/meaning**, **flow details** (I/O, state/effects, error branch, unknown dynamic boundaries), and **freshness/limits**.

An import graph ≠ execution order, dataflow, or SRP proof; cycles/fan-out are investigation leads, not mandates to split. If Mermaid validation is requested, use an available validator (syntax check ≠ rendering/meaning verification); never install one.

## Predictable next contribution

Link the existing convention owner (language/framework guide, nearest contributor/AGENTS guide, module owner, established pattern)—do not invent a conflicting style guide.

Check a representative task without unsolicited edits:
1. Where do entry point, domain behavior, and external adapter belong?
2. Expected file/symbol names, visibility, and dependency direction?
3. Existing extension point reused, and where its check runs?
4. Discoverable through current commands/docs/source?

Record ambiguities and owners; preserve public names/import paths, generated files, and vocabulary. Verify one real dependency + data path against source/runtime as available.
