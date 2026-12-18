---
name: ui-ux
description: "Design, implement or polish user interfaces. Draft or critique interface copy, consequence previews and first-use cues. Covers journeys, states, UX-SPEC.md, DESIGN.md and generative UI such as OpenUI."
---

# UI-UX Design Skill

For standalone copy or critique, use [Consequence previews and staged learning](references/state-matrix.md#consequence-previews-and-staged-learning) when someone needs to predict an action or learn it for the first time. For a whole confirmation flow, give the preview before commitment and the result message after the action. Finish with the requested wording or feedback.

For UI implementation, record design decisions in `UX-SPEC.md` before writing code.

Progressive disclosure — load refs only when the phase needs them:

| When | Load |
|---|---|
| Phase 1 (Discovery interview) | `references/discovery-questions.md` |
| Phase 4 (State Matrix) | `references/state-matrix.md` |
| Creating UX-SPEC.md | `references/ux-spec-template.md` |
| Choosing track or composing skills | `references/scaling-and-composition.md` |
| Phase 5 (DESIGN.md work) | `references/design-md-spec.md` |
| Phase 5, no existing design system | `references/carbon.md` |
| Model output becomes live UI at runtime | `references/generative-ui.md` |
| Using OpenUI Lang or `@openuidev/*` | `references/openui.md` |
| Building a native Rust GUI app (desktop, mobile, web canvas) or choosing a Rust GUI stack | `references/rune.md` |
| Choosing a non-Rust GUI stack that must render, inspect and drive headlessly | `references/headless-gui-loops.md` |

---

## Phase 0 — Route & Scale

For a UI specification or build, choose the track that fits the requested deliverable. Load `references/scaling-and-composition.md` if unsure.

Also select the rendering branch: **traditional UI** (developer-authored screens)
or **generative UI** (a model composes registered components at runtime). Code
generation during development alone is not generative UI. For the latter, load
`references/generative-ui.md`; for OpenUI also load `references/openui.md`.
The branch augments Phases 1–7 and their written-design gates; it does not bypass them.

Also select the platform/stack branch: for a native Rust GUI app (desktop, mobile or web canvas),
read [`references/rune.md`](references/rune.md) before choosing widgets or a design system. It
records where Rune fits (including its headless render/tree/script verification loop) and where it
does not, such as terminal UIs and web DOM products. Terminal UIs are not Rune apps and keep the
TUI stack. If the project is not Rust but needs a native GUI with agent-verifiable output, use
[`references/headless-gui-loops.md`](references/headless-gui-loops.md); if it already has a GUI
stack, keep that stack and read the reference only for its headless-testing loop. Web DOM work
stays on the web stack.

| Track | When | Phases |
|---|---|---|
| **Quick** | Single component, existing design system, unambiguous spec | 5 → 6 → 7 |
| **Standard** (default) | New feature, multi-screen, ambiguous requirements | All 1–7 |
| **Deep** | Product redesign, design system creation, multi-persona | All 1–7 + extra gates |

**Default to Standard.** Scale down to Quick only when ALL Quick criteria are met (see reference).

**Early test-flight overlay:** Standard/Deep work may inspect one primary flow before the full feature is production-ready after the normal human-approved stack/layout receipt covers the bounded scratch implementation (or that receipt already includes it). Record the known screen inventory and label the selected slice versus deferred screens; complete the relevant Phases 1–5 for that slice, including applicable states, responsive behavior, accessibility, and visual tokens. This authorizes only the bounded, disposable test flight. It cannot be published, treated as a production baseline, or used to claim completion of deferred screens. Promotion requires the normal full-inventory/full-state production gates.

**Design system default**: For projects without an established design system or committed DESIGN.md tokens, IBM Carbon (White theme, `@carbon/react`) is the ready-made starting default — no framework/library comparison tournament unless dedicated brand, platform, or styling requirements exist. Load `references/carbon.md` at Phase 5 to apply. Carbon is React-primary; verify framework and peer-dependency compatibility before adopting.

For redesigns or polish of existing UI, perform a brief visual audit as part of Phase 3 context gathering — check for generic colors, poor spacing, token violations, and a11y failures.

---

## Phase 1 — Discovery

**Purpose**: Understand what we're building, for whom, under what constraints.

1. Load `references/discovery-questions.md`; use available product intent and behavior criteria, and distinguish observed evidence from assumptions. Record unresolved questions and consumer boundaries. Do not require a PRD; preserve owner decisions and stop on unresolved consequential choices rather than inferring permission.
2. Explain observed UI context, decision-relevant terminology, and why pending choices matter before asking
3. Select at most 3–5 highest-impact questions from the bank; ask only unresolved decisions. When the user is unavailable, research existing evidence and mark reversible in-scope assumptions `⚠️ Assumed:` for review; missing consequential owner decisions still stop the affected work, not become inferred permission
4. Create `UX-SPEC.md` from `references/ux-spec-template.md`
5. Write findings to `UX-SPEC.md` § Discovery

**GATE**: UX-SPEC.md § Discovery must be written to file before proceeding.

---

## Phase 2 — User Journey & Flow

**Purpose**: Map user paths through the feature before designing screens.

1. Identify user personas and entry points from Discovery
2. Map the primary journey: phases → actions → goals → emotions → pain points → opportunities
3. Create user flow with decision branches (Mermaid `flowchart TD`)
4. Build screen inventory — every view/screen the feature needs
5. Write to `UX-SPEC.md` § User Journey, § User Flow, § Screen Inventory

**GATE**: Journey map + flow diagram + screen inventory must be written before proceeding. Under the early test-flight overlay, the inventory names every currently known screen, selects the test-flow slice, and labels every other screen deferred rather than claiming it is designed.

---

## Phase 3 — Layout & Wireframe

**Purpose**: Define information architecture and spatial organization per screen.

For each screen in the inventory:
1. Define content hierarchy (primary → secondary → tertiary)
2. Describe layout structure and grid
3. Create an **SVG wireframe** for every non-trivial screen (more than two regions) — save it inline in `UX-SPEC.md` § Layout in an `xml` fenced block. Use ASCII art only for trivial one- or two-region splits where SVG adds no clarity.
4. Specify responsive behavior at mobile / tablet / desktop breakpoints in prose alongside the SVG
5. Note navigation and wayfinding elements
6. Write all content to `UX-SPEC.md` § Layout

For redesigns: audit existing UI here — identify token violations, spacing issues, a11y failures.

**GATE**: Layout descriptions, written responsive behavior at desktop/tablet/mobile breakpoints, and SVG wireframes for all non-trivial screens must be written to `UX-SPEC.md` § Layout before production implementation. The early test-flight overlay permits only its selected slice to be complete at this stage; deferred screens stay visibly labelled and cannot be promoted from the partial spec.

---

## Phase 4 — State Matrix

**Purpose**: Exhaustively enumerate component states to prevent happy-path-only UI.

1. Load `references/state-matrix.md` for the 10-State UI Matrix and applicability guide
2. For each interactive component identified in layout, fill applicable states
3. Document loading strategy (skeleton vs. spinner vs. progressive)
4. Document error recovery UX and empty state content
5. Write to `UX-SPEC.md` § State Matrix

**GATE**: State matrix for all interactive components must be written before production implementation. For an early test flight, complete every state applicable to components in the selected slice and label the remaining components deferred; do not report the full inventory as designed.

---

## Phase 5 — Visual Design

**Purpose**: Define the visual identity — colors, typography, spacing, motion.

Before mapping tokens, capture supplied visual references as **positive** attributes to preserve, **negative** examples or treatments to avoid, palette/proportion/motion-pacing cues, and source/rights bounds. Distinguish the editable source from the rendered appearance; do not infer visual fidelity from source code alone.

### 5a. DESIGN.md Check

| Situation | Action |
|---|---|
| `DESIGN.md` exists and passes lint | Extract tokens; use as source of truth |
| `DESIGN.md` exists but incomplete | If the linter is already available or its package resolution is authorized, lint `DESIGN.md` and fix findings; otherwise review against `references/design-md-spec.md` and mark automated lint unverified. Do not install it to continue |
| No `DESIGN.md` and project has UI | Offer to scaffold per `references/design-md-spec.md` |
| No `DESIGN.md`, no existing design system, compatible framework | Default to Carbon White (load `references/carbon.md`); verify framework/peer compatibility first; offer DESIGN.md scaffold on top |

For Rune apps, load `references/rune.md` before choosing a design system: `rune-kit` and Rune
themes replace Carbon's React components, and the reference adapts the Phase 6
token/accessibility and Phase 7 rendered-inspection gates to Rune's headless tooling. For other
native GUI stacks, apply the Phase 5–7 adaptations in
[`references/headless-gui-loops.md`](references/headless-gui-loops.md); Carbon's React components
do not apply to them either.

### 5b. Taste Sliders (1–10)

For a stock design system (including Carbon White), record the selected preset and retain its typography, colors, density and motion defaults. Do not run a bespoke taste/palette exercise unless dedicated requirements call for customization. The sliders below apply to that custom-design branch, not as overrides to the stock preset.

Calibrate creative direction when needed. Explain what each slider controls and its consequences before asking, or infer from Discovery context:

- **DESIGN_VARIANCE** — 1–3: standard layouts, system fonts. 4–7: curated pairings, considered asymmetry. 8–10: experimental, boutique.
- **MOTION_INTENSITY** — 1–3: subtle 200ms transitions. 4–7: entrance animations, scroll-reveal. 8–10: parallax, 3D transforms.
- **VISUAL_DENSITY** — 1–3: generous whitespace. 4–7: balanced. 8–10: compact data grids.

Defaults when unspecified: DESIGN_VARIANCE=5, MOTION_INTENSITY=4, VISUAL_DENSITY=5.

### 5c. Token Mapping

Map design tokens to layout decisions from Phase 3. Define motion tokens if MOTION_INTENSITY > 3.

Write to `UX-SPEC.md` § Visual Design.

**GATE**: Visual design decisions documented before proceeding to code.

---

## Phase 6 — Implement

**Purpose**: Write code that faithfully implements the written specs.

**PREREQUISITE (production)**: `UX-SPEC.md` must exist with Phases 1–5 populated for the full authorized inventory. **PREREQUISITE (early test flight)**: the selected slice's Phases 1–5 must be populated, the known inventory must identify deferred screens, and the work must be labelled scratch/disposable rather than production-ready.

1. **Read UX-SPEC.md** as the source of truth — the complete production scope or the explicitly selected test-flight slice
2. **Check existing components** — search the project component tree before writing new markup or elements
3. **Use an authorized implementation capability** with the project source, approved `UX-SPEC.md`, acceptance criteria, writable scope, and test/evidence requirements as inputs. For a test flight, bind the handoff to the selected slice, disposable destination and promotion gate; do not describe it as production-ready. If no authorized implementation owner or required source access is available, stop before code; do not bypass the written-design gate.
4. **Token compliance** — zero hardcoded hex colors or arbitrary px values; all styling references DESIGN.md tokens or CSS variables (Rune apps: `Kit`/theme tokens instead of CSS variables)
5. **State exhaustion** — implement all states in the approved State Matrix for the current production scope or test-flight slice
6. **Accessibility by default**:
   - Semantic HTML (`<button>`, `<nav>`, `<main>`, `<article>`)
   - ARIA labels and roles where semantic HTML is insufficient
   - Keyboard navigation and visible focus states
   - WCAG AA minimum (4.5:1 text, 3:1 non-text contrast)
   - `prefers-reduced-motion` respected
   - Touch targets ≥ 44×44px
7. **Responsive implementation** — test at breakpoints specified in Layout section
8. **Output policy** — production deliveries contain full files and no placeholders for the approved inventory; an early test flight contains an explicitly disposable inspectable artifact plus the KEEP / ADJUST (one bounded delta) / DISCARD result and is never presented as a production deliverable

For Rune apps, apply the Phase 6 adaptations in `references/rune.md`: `Kit`/theme tokens, Rune roles, labels and focus semantics in place of semantic HTML, and the same WCAG contrast and target-size checks.

---

## Phase 7 — Verify

**Purpose**: Verify implementation matches written design specs.

1. **Spec cross-reference** — walk UX-SPEC.md § Verification Checklist, checking each item
2. **Token compliance** — grep for hardcoded hex colors (`#[0-9a-fA-F]{3,8}`) and arbitrary px values in component files
3. **State audit** — verify each state from the State Matrix is implemented
4. **DESIGN.md lint** (if applicable): use `npx @google/design.md lint DESIGN.md` only when the package is already available or package resolution is authorized; otherwise review the tokens/references manually against `references/design-md-spec.md` and report automated lint as unverified. Do not install dependencies without authorization.
5. **Accessibility check** — contrast ratios, keyboard nav, ARIA attributes, focus management (Rune apps: roles, labels and the accessibility tree)
6. **Responsive check** — verify layout at specified breakpoints
7. **Rendered inspection** — inspect actual screenshots or frames at the agreed viewports when an authorized viewer/browser capability exists; source/spec checks alone cannot clear visual appearance. Otherwise report visual inspection `UNVERIFIED` and preserve the missing check. For Rune apps, use the headless `--snap`/`--tree`/`--script` loop from `references/rune.md`.
8. **Produce verification report** — pass/fail/unverified per checklist item; separate technical/spec compliance, craft/taste judgment and any human/audience evidence

For Deep track: use a capable browser-QA executor for the agreed journeys, browsers, viewports, states, and artifacts; provide the completed `UX-SPEC.md` and acceptance criteria as inputs and require observed results with screenshots/traces as applicable. Preserve requested browser evidence. If no authorized executor or required browser capability exists, mark live verification blocked/unverified rather than claiming a pass or downgrading the coverage. For Rune apps, the headless Rune runner replaces the browser executor; reserve a real window for GPU-only effects.

---

## Stop Conditions

- **Ambiguous requirements**: If Discovery interview reveals fundamental ambiguity, STOP and clarify with user before proceeding
- **No design spec for the attempted scope**: Do NOT write UI code if UX-SPEC.md does not exist or the production scope (or explicitly selected test-flight slice) lacks the relevant populated sections
- **Accessibility violation**: Do not ship UI that fails WCAG AA — halt and fix
- **Tech stack conflict**: If changes would introduce a conflicting CSS methodology, STOP and ask
- **Scope creep**: If a request implies redesign beyond original scope, confirm with user
- **Missing states**: If State Matrix is incomplete for a component, fill it before coding

## Deliverables

- [ ] Track selected (Quick / Standard / Deep) with justification
- [ ] Discovery completed — UX-SPEC.md § Discovery written (Standard/Deep)
- [ ] User journey + flow mapped — UX-SPEC.md § Journey + Flow written (Standard/Deep)
- [ ] Layout defined — `UX-SPEC.md` § Layout written with SVG wireframes for all non-trivial screens at desktop, tablet, and mobile breakpoints (Standard/Deep)
- [ ] State matrix filled — UX-SPEC.md § State Matrix written (Standard/Deep)
- [ ] Visual design established — DESIGN.md check + taste sliders + tokens mapped
- [ ] Implementation: full production-ready code, all states and all breakpoints for production; or one labelled disposable test-flight slice with its bounded promotion decision
- [ ] All colors/spacing/typography trace to tokens — zero hardcoded values
- [ ] WCAG AA contrast verified, keyboard nav works, ARIA complete
- [ ] Verification checklist completed — pass/fail per item

## Anti-Patterns

| Temptation | Why Wrong | Correct Path |
|---|---|---|
| Jump to code after reading requirements | Produces UI that drifts from intent — no written spec to anchor against | Complete Phases 1–5 for the production scope, or all required design gates for one explicitly disposable test-flight slice, then code within that bound |
| Skip Discovery ("requirements are clear") | Every ambiguity becomes an ad-hoc decision conflicting with user intent | Explain observed context, terms, and consequences first, then ask only unresolved questions (at most 3–5 from the bank); write findings to file |
| Design only the happy path | Users spend 80% of time in edge states (loading, error, empty) | Fill 10-State Matrix before coding |
| Pick colors/fonts before understanding user journey | Visual decisions without UX context produce pretty but unusable UI | Journey → Layout → States → THEN Visual |
| Keep designs in context window only | Context eviction = design amnesia mid-implementation | Write every decision to UX-SPEC.md |
| Hardcode hex colors and px values | Unmaintainable styling that drifts from design system | Reference DESIGN.md tokens via CSS variables |
| Write new components without checking existing ones | Fragments the design system, duplicates effort | Search project component tree first |
| Skip responsive planning | Desktop-only UI that breaks on mobile | Specify breakpoint behavior in Layout |
| Treat accessibility as post-hoc | Retrofitting ARIA and contrast is 5× harder than building in | Semantic HTML + WCAG AA from Phase 6 start |
| Default to Quick track to save time | Skips journey/states, produces shallow UI | Standard is default; Quick requires ALL criteria met |
| Run a design-system comparison tournament for a project with no dedicated requirements | Wastes time without adding value when no brand/platform/style constraint exists | Carbon White is the ready-made default; tournament only when actual dedicated requirements apply |
| Handcraft Carbon-look widgets or recolor incompatible catalog entries | Defeats the token system, creates drift and extra maintenance | Use official Carbon components and tokens from the catalog only |
| Use `@carbon/react` in a non-React project | Package mismatch, wrong peer deps, broken imports | Verify an actual compatible binding and its support tier, or choose a project-compatible alternative |
| Use ASCII art for complex multi-region layouts | Ambiguous spatial relationships, no breakpoint semantics, hard to review | Create an SVG wireframe per `references/ux-spec-template.md` § Layout covering desktop, tablet, and mobile breakpoints; save in `UX-SPEC.md` § Layout |

---

## Optional handoffs

An implementation capability receives the approved `UX-SPEC.md`, project scope, acceptance criteria and write limits; an independent design evaluator receives the original intent, specification and changed artifact and returns evidence-linked findings; a browser-QA executor receives the sanctioned target, journeys, browser/viewports and required evidence. A visual-asset capability may receive an approved empty-state storyboard, destination, formats and accessibility needs. A design-system bootstrap capability may supply existing `DESIGN.md` tokens or a requested initial token set. These are optional when the current agent can perform the work within authority; if a required owner, source, permission or evidence capability is absent, stop or mark only the affected output blocked/unverified. No handoff changes the written-design gates or approval authority.
