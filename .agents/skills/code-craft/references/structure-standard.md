# Code Structure Standard

Shared contract for implementers, assessors, and reviewers on **new and existing** projects. Encode rules as gates wherever tooling exists ([structure-gates.csv](../assets/structure-gates.csv)).

**Precedence:** Root engineering docs (`AGENTS.md` structure contract or equivalent) and checked-in linter config override these defaults. Raising a limit requires a recorded reason; single exceptions use native suppression comments with a reason and appear in handoff.

## 1. Organization defaults

1. **Source placement:** Stack-approved project/framework layout governs within task scope. Where open, group top-level source by feature/capability (`features/<name>/`, Go `internal/<name>/`, Python package, Rust module). Shared code lives in a capability home (`shared/money`, `platform/http`), never a bucket.
2. **Forward-only layers:** `types/domain` → `config` → `ports/repo` → `service` → `adapters/runtime/handlers` → `ui/entry`. Each layer imports only earlier layers. Wire cross-cutting concerns (auth, telemetry, connectors) at one **composition root**.
3. **Functional core, imperative shell:** Plain functions for decisions/transformations; I/O, time, randomness, and frameworks at edges.
4. **Explicit public surface:** Use feature entry points only (Go `internal/`, Rust `pub(crate)`, Python `_private`/`__all__`, TS `exports`). No cross-feature internal imports.
5. **Deep modules:** Hide real behavior behind a small interface. No pass-through `*Manager`/`*Helper` shells (active supervisors managing failure domains/cancellation/restarts are valid shell components).
6. **One owner per rule:** Keep code feature-local until a second real consumer appears; then move to its capability home.
7. **Names:** Name after owned concept. Banned new names: `utils`, `helpers`, `common`, `misc`, `stuff`, `lib2`, `*_new`, `*V2`, `*_old`, `temp*`. One primary concept per file.
8. **Reading order:** Purpose header → public entry points → helpers in call order. One consistent test convention (colocated or mirrored).
9. **Replacement removes old path:** No dead code, unused exports, orphaned files, or parallel old/new paths (compat only if root docs opt in).

Follow project exemplar modules (1–3) matching the approved convention; otherwise the first accepted passing feature becomes one.

### Directory depth means vertical abstraction

Represent abstraction hierarchy in **nested directories** (root = L1; repo prefixes like `src/` and filenames don't count; siblings measure breadth, not depth):
**L1 subsystem → L2 layer/stage → L3 bounded domain/responsibility → L4 component/mechanism.**

```text
ntv3_pretraining/                 # L1: subsystem
├── stage1_data_cache/            # L2: stage
│   ├── ingestion/                # L3: responsibility
│   │   ├── engine/               # L4: mechanism
│   │   └── transforms/           # L4: mechanism
│   └── persistence/
├── stage2_training_campaign/
├── stage3_reporting_analysis/
├── foundation/                   # shallower shared capability ok
└── cli.py
```

Each parent-to-child step narrows responsibility. Four levels illustrate decomposition, not a uniform quota. Do not add empty directories, forwarding wrappers, or artificial levels. Deep module interface (§1.5) ≠ filesystem depth.

## 2. Default limits

Hand-written source only (generated, vendored, lockfiles, fixtures, snapshots exempt in marked paths).

| Measure | Default | Typical gate |
|---|---|---|
| Complexity/function (select **one**, not cumulative) | **Cognitive ≤ 15** (preferred) or **Cyclomatic ≤ 10**; report gap if neither supported | Sonar/Biome, `gocognit`, clippy; Ruff `C901`, ESLint `complexity` |
| Function body | ≤ 50 lines | ESLint `max-lines-per-function`, Ruff `PLR0915`, `funlen` |
| Nesting depth | ≤ 4 | ESLint `max-depth`, `nestif` |
| Parameters | ≤ 5 (typed options object beyond) | Ruff `PLR0913`, ESLint `max-params` |
| Source file | ≤ 400 code lines (tests ≤ 800) | ESLint `max-lines`, custom check |
| New duplication | no new clone ≥ 50 tokens / 5 lines | jscpd |
| Dead code | none introduced | knip, vulture, `deadcode`, `cargo-machete` |
| Boundaries | zero §1.2/§1.4 violations | dependency-cruiser, eslint-plugin-boundaries, import-linter, depguard, ArchUnit |
| Reviewable step | ≤ 400 changed hand-written non-test lines, one concern | diff stat |

Do not add a linter solely for the unselected complexity metric. Existing recorded gates stay in force. A directory with > ~20 source files or mixed features is a review signal, not an automatic gate.

## 3. Structure plan before code

Before the first write adding a capability, file group, public surface, or dependency edge:

```text
STRUCTURE PLAN
Files: <path> — <responsibility, layer>          (create / modify / delete)
Directory hierarchy: <subsystem → layer/stage → responsibility → mechanism>
Depth evidence: <root-to-leaf chain, root = L1; explain shallower branches>
Public surface: <entry symbols other code may use>
New edges: <A → B> (allowed by layer order? yes/no)
Approved layout: <convention>   Exemplar: <path>   Limits/overrides: <default | project rule>
```

Eligible direction route or user authors/approves the plan; execution-only routes materialize it and stop on conflict. Cohesive edits inside one existing owner need only a one-line owner rationale.

## 4. Reviewable change shape

- **One concern per step:** Separate structural tidying from behavior changes. Pure moves stay pure moves.
- **Step budget:** ≤ 400 non-test changed lines; split larger work into stacked passing steps.
- **No drive-by edits:** No unrelated reformatting, renames, or opportunistic fixes.
- **Change map in handoff:** Files in reading order with reasons, added/removed edges, gate commands + actual output, suppressions.

## 5. Enforcement independent of the model

- **Gates, not promises:** Run gates after edits and before handoff; paste output. Claimed pass without output = `UNVERIFIED`.
- **Agent-readable failures:** Custom lint messages state the allowed fix.
- **Bounded dispatch:** Execution workers get exact paths + step budget; writing outside plan, adding top-level dirs/shared modules/unplanned deps = stop-and-return.
- **Separate structural review:** Non-author checks placement, boundaries, duplication, limits, and actual root-to-leaf directory chains. Violations are `FAIL` and block acceptance.
- **Ratchet:** Violation counts only decrease.

## 6. Manual check when no tool is configured

Report "gates not configured" as a foundation gap, then inspect manually: plan compliance, imports vs. layer order/public surfaces, largest/most complex functions vs. §2, near-duplicates, banned names, replaced-code leftovers, and root-to-leaf directory chains. Label results **manual**, never gate passes.
