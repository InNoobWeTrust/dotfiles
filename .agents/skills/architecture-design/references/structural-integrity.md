# Structural Integrity

Shared method for architecture, implementation, and review when creating or changing maintained capabilities, runtime/trust/public boundaries, dependencies, registration, state ownership, or module locations. For cohesive local edits inside an existing boundary, briefly name the owner and why surfaces are unchanged.

## 1. Map before choosing where to edit

Record source revision/worktree, examined paths, and unknowns. Trace a bounded slice through actual source and consumers: entrypoints → orchestration → capability → effect/result (incl. failure propagation, state reads/writes, lifetime owner). Separate these four graphs (passing one ≠ passing others):

| Graph | Evidence / Question |
|---|---|
| Module/import | Actual imports, re-exports, aliases, generated sources, public types |
| Workspace/package | Manifests, members, features/build targets, internal package edges |
| External dependency | Direct + resolved transitive lockfile paths; new coupling/lifecycle |
| Runtime wiring | Calls, DI, callbacks/plugins, registration, init; where state/effects connect |

Mark unsupported languages, dynamic edges, unavailable resolver data, and unexamined transitive paths explicitly. LSP symbols and passing builds ≠ full graph coverage.

## 2. Decide placement and edge changes

Settle the **source-boundary contract** before the first affected write/generator call: capability → concrete source home(s), consumer-visible surface, allowed dependency direction, state/lifetime owner, forbidden edges. Materialize directly at settled homes (never promise to reorganize later).

- **Split or keep deliberately:** Keep cohesive capability together within governing limits (default ≤ 400 code lines/file, ≤ 50 lines and ≤ 15 cognitive complexity/function). Split when adding unrelated policy/effects, multiple reasons to change, breaching limits, or hiding reusable capability inside a consumer.
- **Forward-only layers:** `types/domain` → `config` → `ports/repo` → `service` → `adapters/runtime` → `ui/entry`. No pass-through wrappers or `*Manager`/`utils` buckets.
- **Pipelines:** Separate **unit transform**, **publication** (commit point), **supervision** (spawn, restart budgets, cancellation, stall/progress), and **reporting** (notifications/telemetry) when failure domains, retry policies, cancellation scopes, or lifecycles diverge. Exchange descriptors, not bulk payloads.
- If placement exceeds writable scope or changes consumer contracts, return evidence + proposed revision to the owner — never stuff code into an allowed file to evade a boundary.

## 3. Check cycles and direction over the affected closure

For every added edge `A → B`, check if `B` can already reach `A` through **unchanged** modules and **combined** worker deltas. Report cycles as concrete edge witnesses (e.g. `A → B → unchanged C → A`). Check forbidden layer direction even when acyclic. Distinguish new defects from unrelated legacy cycles. Missing reachability evidence = `UNVERIFIED` for that scope (never "acyclic"). Do not install analyzers without authority.

## 4. Verify the realized structure

Compare actual homes, exports, manifests, and wiring against the pre-write contract (including untouched consumers and integrated worker deltas). Reviewers independently verify source edges and ownership rather than accepting author maps by assertion.

- Observed placement/edge violations = **FAIL** (blocks structural acceptance even when tests pass).
- Missing required evidence = **UNVERIFIED**.
- Verify physical destinations and removal of old paths after moves.
- Report behavior/build, responsibility/readability, dependency direction/cycles, and graph coverage separately.
