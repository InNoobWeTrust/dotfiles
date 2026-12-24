# Example Scenarios: Quick Exploration → Decision

Calibrate direct handling vs. delegation after 1–3 quick turns.

Use available LSP symbols/definitions/references first for symbol navigation; `rg`/`fd`/`grep` below are literal/path examples or LSP fallbacks.

## Decision Matrix

| Scenario Type | Complexity Indicators | Decision | Strategy |
|---|---|---|---|
| **Needle in haystack** | Single file/function, clear grep hit | Direct | Quick fix |
| **Simple CRUD pattern** | 3–5 files, clear existing example | Direct | Strategy 3 (Clone) |
| **Small bubble** | 2–4 files, clear entry/exit | Direct | Strategy 1 (Bubble) |
| **Plugin/registry system** | >10 modules, registration patterns | Delegate | Strategy 2 (Architecture) |
| **Wide impact change** | >20 files affected, core module | Delegate | Strategy 4 (Dependency) |
| **Unfamiliar architecture** | No clear pattern after 3 turns | Delegate | Strategy 2 (Architecture) |
| **Novel exploration** | No template fits | Delegate | Custom format |

## Representative Scenarios

### 1. "Where is user login handled?" → Direct (2 turns)
- `rg "POST.*login|/login.*route" --max-count=3 --with-filename` → `src/routes/auth.routes.ts:12`
- Check handler via AST/LSP + `rg "validateCredentials" src/routes/auth.routes.ts --max-count=2`
- Bubble is 2–3 files → read needed implementation directly.

### 2. "How does the plugin system work?" → Delegate (3 turns)
- `rg "PluginRegistry|registerPlugin|PluginManager" --files-with-matches` → 17+ files
- Inspect `IPlugin` contract (`init`, `execute`, `cleanup`, `dependencies?`) via AST/LSP
- Count implementations: `fd "index.ts" src/plugins --type=f | wc -l` → 17
- Delegate with Strategy 2 (`references/navigation-strategies.md`) and `assets/architecture-map-report.md`: registration mechanism, contract, lifecycle, dependencies.

### 3. "Add a new API endpoint for products" → Direct (3 turns)
- `fd "user" --type=f --extension=ts src/controllers | head -3`
- `rg "UserController" src/app.ts --max-count=2 --context=1`
- `fd "user" --type=f --extension=ts | grep -E "(service|test|dto)"` → 4-file pattern (Controller + Service + DTO + Test) → report pattern directly.

### 4. "Migrate from Winston to Pino logger" → Delegate (3 turns)
- `rg "logger\.|from.*winston" --files-with-matches | wc -l` → 142 files
- `rg "from.*logger" --count-matches | sort -t: -k2 -nr | head -5` → core imported 87×
- `rg "from 'winston'|require\('winston'\)" --count-matches | wc -l` → 23 direct imports
- Delegate with Strategy 4 and `assets/dependency-audit-report.md`: classify direct vs. abstracted, leaf vs. core, side effects, phased migration.

### 5. "Fix typo in error message" → Direct (1 turn)
- `rg "Authetication failed" --max-count=1 --with-filename` → single file/line → return location.

### 6. "Understand database schema" → Delegate Custom Format (2 turns)
- `fd "schema|migration" --type=f | head -10` → 18+ migrations; `fd "model" --type=f --extension=ts src/models | wc -l` → 23 ORM models.
- No schema overview in [template selector](code-exploration.md#report-templates-pick-one) → use [custom report format](../assets/custom-report-guide.md#custom-format-template).
- Ask for: current schema, ORM model map, migration state, indexes/constraints, seed data (`file:line`, < 100 lines).

## Anti-Patterns

- **Over-exploring obvious hits:** Found `calculateTax` at `src/utils/tax.ts:15` in Turn 1 → stop; don't read the whole file or map all callers "just in case."
- **Handling complex systems directly:** 42 billing files, 8-state machine, event bus → delegate Strategy 2 instead of reading all 42 files into main context.
- **Delegating trivial lookups:** A single LSP definition/reference or literal `rg` hit locates the main entry point → answer directly.
