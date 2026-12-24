# Document Routing and Audience Classification

Boundary between **Human-Facing Documentation** (`docs/`, `<module>/README.md`) and **Agent-Facing Coordination Memory** (authorized, explicitly scoped coordination-memory capability). Destination and format are separate: per [Document format selection](document-formats.md), repo entries stay Markdown; comprehensive human-facing detail becomes an assembled Typst/PDF book ([Typst workflow](typst-workflow.md)).

## 1. Document Classification Matrix

| Dimension | Human-Facing Documentation | Agent Coordination & Execution Memory |
|---|---|---|
| **Audience** | Engineers, maintainers, users, leadership | Autonomous agents, workers, harnesses |
| **Destination** | `docs/`, `<module>/README.md`, root `README.md` | Resolved scope from authorized coordination-memory capability (never infer a private root) |
| **Purpose** | Shared mental models; purpose, usage, architecture | Track execution, atomic plans, consensus |
| **Content** | Architecture, how-to guides, module READMEs, API overviews | `plan.md`, vertical slice phases, consensus boards |
| **Abstraction** | **High / Feature-Level**: concepts, tradeoffs, usage, pseudocode | **Low / Task-Level**: file deltas, RED/GREEN steps, logs |
| **Style** | Plain language, jargon-free, concise, scannable | Dense invariants, exact paths, machine-verifiable gates |
| **Format** | Markdown entry; substantial detail in `.typ` → one PDF; native consumer takes precedence | Markdown + YAML (never PDF-only) |

## 2. Routing Decision Tree

```text
Atomic task execution, phase breakdown, or inter-agent coordination?
├── YES → STOP human-doc authoring; use authorized scoped coordination memory
│         ├── Feature plan ───────────► <resolved-scope>/plans/<feature>/plan.md
│         ├── Vertical slice phase ───► <resolved-scope>/plans/<feature>/phases/<##>-<slice>.md
│         └── Consensus board ────────► <resolved-scope>/consensus/<topic>.md
└── NO (Human-Facing)
    ├── Package/module purpose & usage? ──► <module>/README.md
    └── Architecture, guide, feature doc? ► docs/ (Markdown entry; Typst/PDF for depth)
```

## 3. Human-Facing Guidelines

### Abstraction Discipline
- **What & Why first**: State the problem solved before how it works.
- **Pseudocode over dumps**: Minimal illustrative snippets, never 200-line production dumps.
- **Feature-level in `docs/`**: Atomic phase tasks ("Create column X") belong in memory.
- **No orchestration jargon**: Replace "tracer bullet", "RED/GREEN pass", "harness prompt" with standard terms ("integration test", "data model", "event flow").

### Code Module `README.md` Standards (< 60s comprehension)
1. **Purpose**: 1–2 sentences on what it encapsulates and why it stands alone.
2. **Mental Model & Flow**: Diagram or table of inputs → outputs.
3. **Usage Example**: Concise snippet showing primary public entry point.
4. **Public Interface**: Exported types/services (no private helpers).
5. **Invariants & Guardrails**: Non-negotiable consumer rules (thread safety, tx boundaries).

## 4. Agent-Facing Memory Invariants

Supply record type and privacy scope; require resolved destination, Markdown/YAML output, and write access (if missing, stop and report—never guess a path or write to `docs/`):
1. **File-Based**: Plain `.md` with structured YAML frontmatter.
2. **Human-Traceable**: Clear headings, tables, unambiguous paths.
3. **Git-Committable**: Clean, deterministic text suitable for diffs when tracked.
