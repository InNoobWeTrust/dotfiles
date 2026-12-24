# Navigation Strategies

Match strategy to report via [report selector](code-exploration.md#report-templates-pick-one). See [code exploration](code-exploration.md) for stop conditions and coverage rules.

Use available LSP symbols/definitions/references first for entry points, glue code and lifecycle symbols; the `rg`/`fd` commands below are literal/path-search examples or LSP fallbacks.

## Strategy 1: Logic Bubble Isolation
**Use when:** Targeted bug fix or feature change without needing the whole system.
1. **Entry point:** Route handler, CLI parser, event/message handler (`rg "function handleLogin" --max-count=1 --with-filename`).
2. **Exit point:** Return value, API response, disk/network write, UI render.
3. **Draw the bubble:** Prefer LSP symbols/definitions/references for semantic tracing, AST matching for structural patterns, scoped text search for literals. Read only files inside entry↔exit; resist exploring beyond.
4. **Report change boundary:** Entry/exit points where an implementer verifies the change.

## Strategy 2: Boundary & Registration Tracing
**Use when:** Mapping high-level architecture, extension points, and wiring.
1. **Find glue code:** `Register`, `Factory`, `Provider`, `Manager`, `Plugin`, `Module`, `Handler`, `Middleware` (`rg "class \w*Registry|function register\w*" --max-count=5`).
2. **Identify contract:** Interface/abstract class accepted by registration (inspect via LSP go-to-definition / AST).
3. **Map lifecycle:** Search `init`, `setup`, `bootstrap`, `configure` (`rg "\.init\(|\.setup\(|\.bootstrap\(" --max-count=10`). Verify edges in source—load order alone ≠ dependency.
4. **Document** using the Architecture Discovery Report template.

## Strategy 3: Clone & Mutate
**Use when:** Adding something similar to an existing endpoint, command, or module.
1. **Find closest example** (`fd "user.*controller" --type=f`).
2. **Analyze registration:** Files touched, config entries, implemented interfaces.
3. **Record structure:** Each file and its responsibility.
4. **Identify variations:** Feature-specific logic vs. shared conventions.
5. **Verify registration:** Trace module to registration and consumers.

## Strategy 4: Metadata & Module Auditing
**Use when:** Planning a migration, mapping full dependency graph, or finding safe-to-change modules.
1. **Start with build config:** `package.json`, `Cargo.toml`, `build.gradle`, `CMakeLists.txt` (`fd "package.json|Cargo.toml|build.gradle" --max-depth=2`).
2. **Classify modules:**
   - **Leaf modules:** No internal dependents (verify aliases, dynamic registration, and external consumers before ordering migration!).
   - **Core modules:** Heavily depended on (`rg "from.*core/auth" --count-matches`) — change last.
3. **Trace impact from leaves:** Confirm consumer/dependency order before recommending migration sequence.
4. **Map side effects:** DB, API, filesystem, external service calls (`rg "fetch\(|axios\.|db\.|fs\." --files-with-matches | head -10`).
