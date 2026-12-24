# Code-file Navigation

Compact source-local map of what a file does and where key behavior lives. Navigation only — not an API contract, execution report, module README, or integrity proof.

## When and how much

- **New hand-maintained files:** Add a purpose header; expand to a tiny flow map when multiple responsibilities/boundaries exist.
- **Existing files:** Add/refresh affected entries when adding or moving a responsibility, dependency edge, or consumer flow. Skip unrelated retrofits and untouched files.
- **Scope:** Write with the change, not as a separate phase. Report out-of-scope stale maps instead of sweeping.

## Header contents

Use the file's existing top-level doc slot (no duplicates). State purpose, key entry points grouped by responsibility/flow, and consequential dependencies, consumers, effects, or state ownership. Omit helpers, imports, line numbers, task/session IDs, agent attribution, secrets, and chatter. Keep licenses/copyrights/technical constraints.

```python
"""Accept orders and persist receipts.

Map: submit_order -> validate_order -> commit_receipt.
Boundary: checkout handlers call submit_order; ReceiptStore owns persistence.
"""
```

```ts
/**
 * Load configuration and expose validated settings to the application.
 * Map: loadSettings -> parseSettings -> validateSettings.
 * Edges: loadSettings reads the filesystem; bootstrap consumes the result.
 */
```

## Native placement

| Language | Toolchain-safe form |
|---|---|
| Python | Module docstring after shebang/encoding, before `from __future__` and imports |
| TS/JS | Leading block comment (preserve directives; `@packageDocumentation` only if conventional) |
| Rust | `//!` inner doc before items (preserve inner attributes) |
| Go | File-local comment after `package` (preserve build tags/directives; avoid competing package docs) |
| Shell/other | Native comments preserving shebangs, pragmas, licenses, directives |

Never hand-edit generated, vendored, or minified files. If no native-safe header exists, note it in handoff. Verify first representative insertion with existing formatter/parser/build tooling; never install tooling for this.

## Use, then verify

Check named symbols, imports/wiring, callers, and normal/error paths before relying on a map. Update affected header entries when symbols/responsibilities/dependencies move. Missing legacy headers alone are not defects.
