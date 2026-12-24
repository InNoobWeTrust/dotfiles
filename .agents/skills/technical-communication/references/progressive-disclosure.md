# Progressive Disclosure for Documentation

**Index → Entry → Leaf** bounds reader cognitive load and context windows via strict layering. Apply [Document format selection](document-formats.md) before choosing extensions: repository indexes/entries stay Markdown; substantial human-facing detail goes into Typst chapters assembled into one PDF. Establish the [main reading path](reader-path.md) before splitting files.

> [!IMPORTANT]
> These layers govern **human-facing docs** (`docs/`, `<module>/README.md`). Internal agent artifacts (atomic plans, phase files, consensus boards) do **not** belong in `docs/` — route via scoped coordination memory in [`document-routing-and-audience.md`](document-routing-and-audience.md).

## Three-Layer Shape

| Layer | Responsibility | Typical Size | Example |
|---|---|---|---|
| **Index** | Maps domain; routes by intent | < 40 rows | `docs/README.md`, `<section>/INDEX.md` |
| **Entry** | Main points, core flow, caveats, link to PDF | < 8 KB source | `<topic>.md`, `<topic>/README.md`, module `README.md` |
| **Leaf** | Deep dive, edge cases, schema/parameter tables | < 16 KB source | `<topic>/details/<leaf>.typ` included in `<topic>.pdf` |

## Four Invariants of an Index

1. **Small**: < 40 rows per table.
2. **Complete**: Every governed entry listed; no orphan files.
3. **Actionable**: Includes a crisp "When to read / Trigger" column, not bare titles.
4. **Regenerable**: Reconstructible by inspecting entry files.

## Sharding Large Documents (Shard-Doc Recipe)

When document source exceeds **12 KB** or mixes distinct audiences/concerns, extract leaves. For substantial human-facing detail, keep the Markdown entry concise and compose Typst chapters via `<topic>.typ` (never `main.typ`) using `#include "details/leaf.typ"` into one `<topic>.pdf`. Patterns A/B apply only to existing or explicitly required Markdown detail (not a bulk format migration).

### Pattern A: Leaf Extraction (`details/<leaf-name>.md`)
1. Identify candidates: edge cases, failure matrices, large parameter/schema tables, specialized config guides.
2. Extract to `details/<leaf-name>.md` with a backlink to the parent entry; keep each leaf self-contained.
3. Replace extracted prose with a 1–2 sentence summary and router link (e.g., `TCP socket tuning under high load` → `details/socket-tuning.md`).
4. Validate no broken relative paths and parent entry is < 8 KB.

### Pattern B: Sequential Numbered Sharding (`00-preamble.md`, `01-*.md`)
- **Inputs/Destination**: Source (`.md`, `.mdx`, `.txt`). Defaults to **agent artifacts directory** (never write to repo without explicit confirmation).
- **Steps**:
  1. Confirm source exists and contains text.
  2. Detect primary heading level (`##` default, fallback `#`); warn if inconsistent.
  3. Split into `00-preamble.md`, `01-<slug>.md`, `02-<slug>.md` with zero information loss; each stands alone.
  4. Create manifest (`index.md`) listing source path, date, section count, and table (`# | Section | Lines | Description`).
  5. Honor approved keep/archive/delete disposition; for replacement/deletion, verify replacement, update refs, and remove original (no pointer-only stubs). Ask only if unresolved.
  6. Warn and ask before overwriting existing numbered files.

## Directory Indexing (Index-Docs Recipe)

- **Inputs/Destination**: Target directory, depth 1 by default (recursive optional). Defaults to **agent artifacts directory** (write `index.md`/`README.md` to repo only if explicitly requested).
- **Steps**:
  1. List non-hidden files (skip binary, hidden, `node_modules`, `.git`).
  2. Read each file to describe actual purpose (never guess from filename).
  3. Group by type/purpose/subdirectory (avoid single-file groups).
  4. Write 3–10 word purpose descriptions.
  5. Emit Markdown table with relative links only (e.g., `` `filename.md` → `./filename.md` | Purpose ``).
- **Rules**: Exit with "No files to index" if empty. Show diff and prompt before overwriting existing `index.md`. Relative links only.

## Directory Layout Standards

### Human-Facing Repository Documentation (`docs/`)

Follow scope entry links if the project uses other names for glossary/formal model.

```text
docs/
├── README.md                       # GitHub-readable map / reader journeys
├── <section>/
│   ├── INDEX.md                    # Section router
│   ├── <short-topic>.md            # Main points; no book needed
│   └── <comprehensive-topic>/
│       ├── README.md               # Summary, caveats, link to <comprehensive-topic>.pdf
│       ├── <comprehensive-topic>.typ # Layout, outline, includes (not main.typ)
│       ├── <comprehensive-topic>.pdf # Rendered book beside source
│       └── details/
│           ├── foundations.typ
│           └── applications.typ
├── GLOSSARY.md                     # Scoped taxonomy and glossary
└── ontology.ttl                    # Formal model linked from glossary
```

### Human-Facing Code Module Documentation (`<module>/README.md`)
Placed directly in each package/subsystem (e.g., `src/auth/README.md`) to document role, mental model, primary usage, exported surface, and invariants.

### Agent Coordination Memory (Not `docs/`)
Atomic plans, phase files (`phases/01-*.md`), consensus boards, and checkpoints belong in an explicitly resolved scope via an authorized coordination-memory capability (record type + privacy scope, Markdown/YAML destination, write auth). If unavailable, stop and report without writing internal tracking into `docs/`.
