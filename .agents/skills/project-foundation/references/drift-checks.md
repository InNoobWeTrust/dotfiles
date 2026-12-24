# Foundation Drift Checks (Audit / Evolve)

Run without rewriting healthy files. Emit a **gap report**, then apply only approved fixes. For `mode: source` packs, apply routing/bundle/content checks to the declared source scope (do not generate app files or claim whole-pack coverage).

## A. Presence
- [ ] `AGENTS.md` has mandatory sections (requirements/check links, tooling, agent ops, **Structure Contract** w/ layer order, 1–3 exemplars, golden principles, verify commands, security)
- [ ] Each scope has taxonomy/glossary + formal ontology in its own `docs/` (linked from entry point, incl. parent sources)
- [ ] `.agents/FOUNDATION.md` exists (source, mode, revision, date)
- [ ] Required rules & full skill trees from `core-pack.md` present (with `SKILL.md`, not stubs)
- [ ] Selected review/planning/domain guidance materialized with declared resources
- [ ] `skills/INDEX` (Use When / Do Not Use When) + `skills/WIRING` exist
- [ ] `Makefile` (help/fix/lint/quality/test/dev/build or equivalents), `docs/architecture.md`, `docs/engineering/quality-gates.md` (mechanical gates, hooks, legacy ratchet), `DESIGN.md` (if UI)

## B. Wiring integrity
- [ ] `INDEX` routes only to existing disk paths (no stubs); symlinks resolve; project-specific skills labeled

## C. Content drift vs. reality
- [ ] `AGENTS.md` verify commands & stack match real repo; exemplar modules exist & pass structure gates
- [ ] Glossary IDs resolve in ontology; trace a current request across all 4 layers (rerun affected inference/SHACL examples on changed definitions; flag zero-target or unrun checks)
- [ ] Quality-gates thresholds match linter/CI/Makefile (baselines ratchet downward only)
- [ ] Architecture non-goals hold; `DESIGN.md` passes lint and matches UI tokens

## D. Freshness (copy mode) & E. Attention health
- [ ] Copy mode: compare `FOUNDATION.md` revision/date vs. global (>1 minor ahead → propose sync, preserve overlays); symlink mode: check link targets only
- [ ] No unused mega-skills in default `INDEX`; no duplicate global `docs/`; no bloated rule forks
- [ ] `AGENTS.md` <= ~150 lines / 8 KB (else refactor into refs/rules)
- [ ] Entry maps lead to active governing sources (run [context-integrity.md](context-integrity.md))

## Gap report format & auto-triggers

```markdown
## Foundation audit — <project> — <date>
Mode: symlink | copy | mixed | source | Source: <path>
### Critical gaps | ### Stale vs reality | ### Optional upgrades | ### Recommended actions
```

**Auto-triggers:** explicit audit request · dangling `INDEX` path · new subproject missing domain docs or stale after accepted change · module gaining its own manifest/lint/test config · `FOUNDATION.md` >90 days old (copy mode) · first session with `AGENTS.md` but no `FOUNDATION.md` · `AGENTS.md` >150 lines / 8 KB.
