# Progressive Disclosure — Meta Pattern

Three layers loaded on demand; stop as soon as the current layer answers the question:

```
INDEX (always loaded, small) → ENTRY (loaded on topic trigger) → LEAF (loaded only when entry defers)
```

| Layer | Example |
|---|---|
| **Index** | Skill `INDEX`, `long-term/INDEX.md`, `docs/README.md`, `plans/<feature>/plan.md` |
| **Entry** | `SKILL.md`, `long-term/topics/<topic>.md`, doc section, exported symbol |
| **Leaf** | `references/*.md`, `short-term/*.md`, `plans/<feature>/phases/*.md`, helper module |

## Audience split: Docs vs. Memory

- **Human docs (`docs/`, `<module>/README.md`):** concise, high-level architecture, mental models, invariants. Never atomic agent plans or consensus boards.
- **Agent memory (`MEMORY_DIR`):** atomic plans (`plans/`), phase specs (`phases/`), consensus boards (`consensus/`). Plain Markdown + YAML frontmatter (file-based, auditable).

## Properties & invariants

- **Index (4):** *Small* (bounded size) · *Complete* (lists every entry) · *Actionable* (tells reader *when* to descend) · *Regenerable* (built from entries, never source of truth).
- **Leaf (4):** *Focused* (one concern) · *Referenced* (no orphans) · *Self-contained enough* · *Loadable in isolation* (no sibling deps).
- **Depth:** prefer 3 layers (add a 4th only if a leaf becomes an index itself).
- **Loading ownership:** load triggers live in the referrer/index row, **never** inside the leaf; detail lives in the leaf, **never** in the index. Pointer text must state what content/decision is covered (e.g., *"API versioning constraints: `topics/api.md`"*).
- **Root-first long-term recall:** `long-term/INDEX.md` → matching row → follow `Bucket` pointer. Short-term recall queries `short-term/` directly by branch/topic slug.

## Anti-patterns

- Copying leaf detail into the index · Loading all leaves at startup · Dead index rows · Cross-referencing leaves directly · Deep 5+ layer hierarchies · Putting load triggers inside leaves · Dumping atomic plans/consensus into `docs/` · Opaque/binary memory stores.

Code application: [pattern-code.md](pattern-code.md). Canonical layout: [hierarchy-and-storage.md](hierarchy-and-storage.md).
