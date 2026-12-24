# Mode A — Bootstrap

Run phases A1–A8 in order. Adapt to what exists; never overwrite substantive local content without asking.

## A1 — Discover context

Read README, manifests (`package.json` / `pyproject.toml` / `go.mod`), `docs/`, and primary source trees.

**Conditional `rapid-demo` profile:** select only when the user explicitly states hackathon, prototype, rapid-demo, or funding-demo intent (synthetic data suffices, fixed window, confirm sharing/hosting needs) → load [rapid-demo-profile.md](rapid-demo-profile.md). Real customer/production data or non-deferrable security/compliance/recovery/compat needs are ineligible (stay standard).

Emit `PROJECT CONTEXT`: Language/stack · Database · External services · Build system · Domain concepts · Existing foundation files · Materialization preference (`symlink | copy | ask`; default **copy** for shared repos, **symlink** fine for solo + global pack).

## A2 — AGENTS.md

Create/update project `AGENTS.md` with: product one-liner, link to scoped requirements + approved checks, project rules, tooling, agent operating rules (default implementation skill, full-skill commitment), **Structure Contract** ([structure-contract-template.md](structure-contract-template.md): feature-first layout, forward-only layer order, 1–3 exemplar modules, checkable golden principles, limit overrides, structure-gate command), verify commands, and security (no secrets; secret scan expectation). Stop if comprehensive; patch incomplete sections only.

## A3 — Domain terminology and ontology

Every project & subproject maintains a taxonomy/glossary and formal ontology under its own `docs/`, linked from the scoped entry point. For maintained MCPs, link each server's glossary, ontology, KB, and guardrails. Follow [four-layer context workflow](domain-ontology.md#project-context-on-every-request). Draft formal deltas from conversation when requirements define/change relationships, eligibility, or constraints; link from the owning requirement for owner audit.

## A4 — Rules

If governance installation is in scope, materialize the authorized source pack's selected artifact tree per [core-pack.md](core-pack.md). Preserve existing project instructions; never invent missing policy bodies.

## A5 — Skills core pack (critical)

Materialize **required full skill directories** per [core-pack.md](core-pack.md) (no `INDEX`-only stubs). Write:
- `skills/INDEX` — core rows + project-specific skills only
- `skills/WIRING` — symlink to global or minimal local composition
- `.agents/FOUNDATION.md` — from [FOUNDATION.template.md](FOUNDATION.template.md) (source, mode, revision, date)

**A5.1 Optional `setup` skill overlay:** if onboarding has >3 steps, multiple runtimes, or env detection, consider a project-local `setup` skill ([setup-skills.md](setup-skills.md)).

## A6 — Makefile

Thin targets: `help`, `fix`, `lint`, `quality`, `test`, `dev`, `dev-up`, `build`. Adapt to stack; honor approved removal of obsolete targets and update in-scope callers/docs.

## A7 — Architecture, quality gates & `DESIGN.md`

- `docs/architecture.md` — responsibility split, data ownership/flow, API contracts, integration modes, non-goals
- `docs/engineering/quality-gates.md` — mechanical gate matrix ([structure-contract-template.md](structure-contract-template.md)): boundary linter, complexity/size caps, duplication, dead code, ≤400-LOC step budget, hooks, and legacy baseline/ratchet
- `DESIGN.md` — for UI/frontend projects, initialize at repo root via UI/UX capability (YAML frontmatter tokens + prose sections) and add `npx @google/design.md lint DESIGN.md` to visual checks
- If `rapid-demo` is active, complete the Demo Receipt + production checkpoint in [rapid-demo-profile.md](rapid-demo-profile.md).

## A8 — Verify

Run [drift-checks.md](drift-checks.md) section A. All critical items must pass.

## Deliverable checklist

Context summary · Scoped entry links glossary + ontology (all 4 layers accounted for) · Required rules & full skill trees materialized · (optional) `setup` skill · `INDEX` + `WIRING` + `FOUNDATION.md` · `Makefile` + `architecture.md` + `quality-gates.md` + `DESIGN.md` (if UI) · Drift-checks A passed.
