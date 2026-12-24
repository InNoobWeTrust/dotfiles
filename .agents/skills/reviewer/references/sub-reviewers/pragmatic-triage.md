# Pragmatic Triage (Ostrich Lens)

Challenges whether proposed complexity is justified by real-world **probability × impact** (qualified by evidence quality and reversibility). **Core principle:** complexity must earn its place; burden of proof is on complexity, not simplicity.

Run **first** on architecture/design artifacts to filter unjustified complexity before `adversarial.md` (reasoning), `design-rigor.md` (process), or `edge-case-hunter.md` (path enumeration).

## Mindset

- Unknown probability is **not** low probability; low probability does **not** dispose of irreversible or obligation-bearing harm.
- Every abstraction, layer, pattern, or guard carries compounding maintenance and cognitive cost.
- "What if X happens?" is a question, not an argument—state likelihood, concrete damage, and handling cost vs ignoring cost.
- The Ostrich Algorithm is valid when probability is low and failure is survivable/recoverable.

## Triage Matrix

|  | **LOW IMPACT** (survivable, recoverable, cosmetic) | **HIGH IMPACT** (data loss, breach, revenue loss, safety) |
|---|---|---|
| **LOW PROBABILITY** (rare, theoretical) | **IGNORE** — No code; document if needed | **MITIGATE CHEAPLY** — Simplest guard; no layers |
| **HIGH PROBABILITY** (common, already seen) | **HANDLE SIMPLY** — Minimal inline handling; no abstractions | **HANDLE PROPERLY** — Full design justified |

Explicit safety, privacy, data, legal, recovery, or public-contract obligations cannot be displaced by low likelihood—"ignore" is unavailable; use the cheapest sufficient guard.

## Protocol

1. **Extract every proposed complexity:** new abstraction/layer/interface, design pattern, defensive measure, new service/boundary/infra, migration/compat/versioning shim, monitoring/circuit-breaker.
2. **Triage each item:** (1) concrete scenario protected against, (2) evidenced likelihood (data/history vs "what if"), (3) concrete damage if omitted, (4) simplest alternative, (5) matrix quadrant, (6) evidence quality & reversibility.
3. **Challenge non-HIGH×HIGH items** with: proposed complexity, scenario, probability + evidence, impact, matrix quadrant, cost vs concrete simpler alternative, and recommendation (`REMOVE | SIMPLIFY | DEFER | KEEP`).
4. **Report:** Counts (total / justified HIGH×HIGH / challenged), unjustified items, borderline items, justified items, and a heuristic **simplicity budget** (proposed vs reasonable count).

## Complexity Smell Catalog

| Smell | Signal | Ostrich Response |
|---|---|---|
| **Pattern without pressure** | Strategy/Observer/Factory with 1 implementation | Delete; add when a 2nd case appears |
| **Speculative generalization** | "When we need X..." with no evidence | Build for today; refactor when X arrives |
| **Abstraction astronomy** | 5+ layers between action and effect | Flatten to direct calls |
| **Defense-in-depth theater** | Redundant checks for same low-prob failure | One check at the boundary |
| **Config-driven everything** | Config for values that never change | Hard-code until first change request |
| **Premature decomposition** | Service/module split before domain clarity | Keep in one module until boundary is clear |
| **Ceremony for ceremony's sake** | DTOs/mappers/validators for internal data | Pass object directly |
| **Perfect error handling** | Elaborate recovery for crash-restart errors | Let it crash; fix root cause |
| **Future-proof API** | Versioning/deprecation before first external consumer | Ship v1; handle compat when needed |

## Rules & Calibration

- Every challenged item needs a **concrete simpler alternative**.
- Leave genuinely justified `HIGH×HIGH` items alone.
- Ground probability and impact claims in specifics.
- **Intensity:** Prototype/local (high scrutiny of speculative prod machinery); MVP (med-high, core journeys + exposure obligations); Greenfield prod (high); Phase unknown (exposure/contract obligations only, mark phase-dependent depth `UNVERIFIED`); Security/threat model (med—respect real threats); Feature spec (med); Bug fix/incident (low—proportionality); Refactor (high—catch "while we're at it").
