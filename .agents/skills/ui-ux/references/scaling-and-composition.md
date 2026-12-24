# Scaling Tracks & Skill Composition

## Tracks (rendering branch is independent)

Traditional vs. generative UI ([generative-ui.md](generative-ui.md), [openui.md](openui.md)) is chosen separately; new generative surfaces normally need **Standard**.

- **Quick** (Phases 5 → 6 → 7): single component / isolated visual bug. **ALL criteria required:** existing design system/`DESIGN.md`, no new screens/nav, exact unambiguous spec, single component.
- **Standard** (default, Phases 1–7): new feature, multi-screen, ambiguous requirements, redesign. Supports the **optional early test-flight overlay** (complete Phases 1–5 for one named slice with full screen inventory & deferred labels; scratch-only, non-shippable).
- **Deep** (Phases 1–7 + extra gates): product redesign, design system from scratch, multi-persona. Extra gates: full stakeholder interview (6 categories), multi-persona journeys, SVG wireframes for every non-trivial screen at all breakpoints, formal `DESIGN.md`, and Phase 7 browser-QA executor (else mark live verification blocked/`UNVERIFIED`).

## Skill composition (optional capabilities)

| Capability | Input | Output | If absent |
|---|---|---|---|
| Product-intent owner | Goals, users, scope, sources | Settled intent / open decisions | Ask or mark reversible assumptions; stop on consequential gaps |
| Behavior/acceptance owner | Outcomes, examples, failures | Acceptance criteria | Never invent behavior; request contract |
| Technical-constraint owner | Stack, APIs, perf, privacy, compat | Source-backed constraints | Preserve stack; stop when required constraints unverified |
| Implementation capability | Approved `UX-SPEC.md` Phases 1–5, scope | Code + check results | No code before written design or authority |
| Independent design evaluator | Intent, `UX-SPEC.md`, changed artifact | Evidence-linked findings | Never simulate independence; mark pending |
| Browser-QA executor | Target, journeys, viewport matrix | Results + screenshots/traces | Mark live checks blocked/`UNVERIFIED` |
| Visual-asset / DS bootstrap | Storyboard / brand constraints | Assets / `DESIGN.md` tokens | Simpler permitted treatment or Carbon default |

**Patterns:** Full product (`intent → ui-ux → implement`) · Feature addition (`Standard → implement`) · DS bootstrap (`tokens → Deep → implement`) · Quick polish (`Quick → implement`) · Design review (`Phases 1–5 → evaluator → revise → implement`).

## AFK mode & existing UI audit

- **AFK:** research sources first (no new authority), infer from PRD/code, label assumptions `⚠️ Assumed:`, proceed only on reversible assumptions within authorized scope, stop on unresolved consequential decisions, flag `UX-SPEC.md` for human review.
- **Existing UI audit (Phase 3 context gathering for redesigns):** list visual issues (colors, spacing, type, a11y), prioritize impact/effort, check token compliance, feed into Phases 3 & 5.
