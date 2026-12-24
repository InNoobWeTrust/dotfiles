# Mode B — Audit/Evolve & Mode C — Materialize Core Pack

## Mode B — Audit/Evolve

Use when the foundation already exists. **Do not re-bootstrap from scratch.**

- **Module/package/sub-project scope:** inherit repo rules/commands, keep the subproject glossary and formal ontology in its own `docs/` (linking inherited definitions), scope other artifacts to its manifest, report repo-level gaps separately, and never rewrite repo `.agents/FOUNDATION.md` for module-local work.
- **Ontology-only request:** run [domain-ontology.md](domain-ontology.md), check source pointer + affected examples, and report results.
- **Full audit steps:**
  1. Read `.agents/FOUNDATION.md` (missing → identity gap). Source packs use `mode: source` with actual source/revision/checked scope—never invent install dates or bootstrap app files.
  2. Run [drift-checks.md](drift-checks.md) sections A–E.
  3. Emit the gap report format from `drift-checks.md`.
  4. Apply fixes in priority order: (1) critical routing breaks (missing core skills/rules, dangling `INDEX`), (2) reality drift (`AGENTS.md` verify commands, glossary, architecture, `DESIGN.md`), (3) freshness sync from global (copy mode only; preserve overlays), (4) `INDEX` slim-down.
  5. Update `FOUNDATION.md` date/revision after changes.
  6. Stop after the report if user only asked for an audit.

Run [context-integrity.md](context-integrity.md) when evolving guidance (link reachability ≠ input integrity).

**Proactive trigger:** if an indexed skill is missing, use Mode B to report the broken path; when authorized, restore from the approved source (ask if unavailable).

**Deliverable:** Gap report · Critical gaps fixed (or deferred with owner) · `FOUNDATION.md` updated.

## Mode C — Materialize core pack

Standalone fix for "bootstrap left stubs / missing companion skills":
1. Resolve global source ([core-pack.md](core-pack.md)).
2. Choose `symlink` vs `copy` (ask if shared-repo impact is unclear).
3. Materialize every **required** rule and full skill tree.
4. Rewrite `INDEX` so every row resolves on disk.
5. Write/update `FOUNDATION.md`.
6. Run [drift-checks.md](drift-checks.md) sections A–B only.

**Deliverable:** Core pack on disk + `INDEX`-consistent + `FOUNDATION.md` written.

## Anti-patterns

- `INDEX` + `WIRING` only without project-resolvable paths · Copying mega-skills (e.g., video assets) into core pack · Rewriting all rules by hand each bootstrap · Overwriting project-specific skills during sync · Loading `project-foundation` for a one-line rule typo.
