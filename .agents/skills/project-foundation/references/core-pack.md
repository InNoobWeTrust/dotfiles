# Core Pack — What Every Project Gets

Materialize this pack into `<project>/.agents/` so agents work **even when global `~/.agents` is unavailable** (CI, teammates, fresh machines). Prefer **symlinks to the global source of truth** when the repo is only used on machines that have the global pack; **copy** when the repo must be self-contained (shared team repos).

## Governance installation artifacts

When the requested foundation includes a governance pack, discover its current
manifest/index at the authorized source and copy/link the selected artifact tree.
Do not hardcode a historical filename list or require that pack to execute this
skill. Governance is installation input/output, not a workflow dependency.
Preserve its index and relative layout, validate copied links, and add project
overlays only for real local constraints. Do not synthesize duplicate policy
bodies or overwrite existing project instructions blindly. If a requested source
is missing, report that installation gap; do not invent its policies.

## Skills (core — materialize full trees, not INDEX stubs)

| Skill | Required | Why |
|---|---|---|
| `code-craft` | Yes | Default implementation skill |
| `investigation` | Yes | Trace unfamiliar behavior or diagnose an observed failure |
| `reviewer` (+ full `references/`) | Yes | Artifact review and independent working-code assessment. Structural findings inside the locked footprint require cleanup; optional improvements require approval. |
| `working-principles` (+ `references/` and catalog) | Yes | Lightweight planning, shared understanding and task perspectives |
| `memory-techniques` | Yes | Two-tier memory + dream cycle + progressive-disclosure structuring |
| `subagent-dispatch` | Yes | Safe delegation prompts |
| `project-foundation` | Yes | Re-audit / evolve this pack |
| `skill-author` | Recommended | Governance maintenance |
| `team-operating-model` | Recommended | Real-team delivery, deliberation, persistent coordination, and verified AFK / evaluation loops |
| `architecture-design` | Optional | Deep architecture docs, system design, ADRs |
| `devsecops` | Optional | CI/CD + security scanning |
| `formal-verification` | Optional | Hard-to-enumerate behavior properties with settled intent; escalation ladder, invariant extraction, proof loop and checker gates |

Also materialize:

- Referenced guidance needed by enabled routes: include the full `team-operating-model` tree when consumers need its delivery/slicing methods; those standalone references do not require team activation. For enabled routes, install `research-discovery` for product briefs, `architecture-design` for technical specifications, and `technical-communication` for publication, data narratives or Mermaid. Install each selected family as one complete directory, including its specialist resources. Verify cross-skill targets; do not advertise unavailable owners through INDEX stubs. Optional routes may instead be omitted until their complete guidance is available.

- `skills/INDEX` — project routing table (may slim specialized skills)
- `skills/WIRING` — composition (can symlink to global)

## Skills (do **not** force-copy unless the project uses them)

`database-engineering`, `decision-methods`, `browser-qa`, `ui-ux` (materialize when project contains UI/frontend components or maintains a `DESIGN.md` visual system), `visual-production`, `talent-screening`, `model-benchmarking` — **link or copy only on demand**. Putting them in every repo wastes disk and INDEX attention.

**INDEX slim rule:** project `skills/INDEX` lists core pack + used domain skills only. Unused global rows are noise for attention routing.

## Materialization methods

| Method | When | How |
|---|---|---|
| **Symlink** | Solo / machines with `~/.agents` (or org shared path) | `ln -s <global>/skills/<name> <project>/.agents/skills/<name>` |
| **Copy** | Shared team repo, CI, no global guarantee | `cp -a` full skill trees including `references/` |
| **Git submodule / subtree** | Multi-repo org standard | One shared agents repo |
| **INDEX-only stub** | **Forbidden for core pack** | Causes "skill missing" at runtime |

### Detect global source

Try in order:

1. `$AGENTS_HOME` if set
2. `~/.agents`
3. Path of this skill when loaded from global (`…/skills/project-foundation/../`)

If none found and copy is required, stop and ask where the source pack lives.

## Project overlays (allowed local drift)

- Extra skills under `.agents/skills/<project-specific>/`
- Extra rows in `INDEX` for those skills
- Project-specific operating instructions in `AGENTS.md` and links to the governing product rules. Identify each modeled rule by its formal source and approved revision.
- Optional thin adapters that only point at global skills (keep adapters <30 lines)

## Version / freshness

Use the [foundation stamp template](FOUNDATION.template.md) for `.agents/FOUNDATION.md`. Record the actual source and its short Git revision when available, otherwise a date. During Audit/Evolve, compare the recorded revision with the source to identify stale copies.
