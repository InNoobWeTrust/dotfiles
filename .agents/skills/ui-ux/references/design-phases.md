# UI-UX Design Phases (1–7)

Step-by-step workflow for [ui-ux/SKILL.md](../SKILL.md). Apply the selected track, rendering branch, and platform adaptations from Phase 0.

## Phase 1 — Discovery

1. Load [discovery-questions.md](discovery-questions.md); separate observed evidence from assumptions; record unresolved questions & consumer boundaries (no PRD required; never infer owner permission).
2. Explain observed UI context, key terms, and why pending choices matter before asking.
3. Ask at most 3–5 highest-impact unresolved questions (when user is unavailable, mark reversible in-scope assumptions `⚠️ Assumed:`; stop on missing consequential owner decisions).
4. Create `UX-SPEC.md` from [ux-spec-template.md](ux-spec-template.md) and populate § Discovery.
- **GATE:** `UX-SPEC.md` § Discovery written to file.

## Phase 2 — User Journey & Flow

1. Personas & entry points → primary journey table (phases → actions → goals → emotions → pain points → opportunities).
2. Mermaid `flowchart TD` user flow with decision branches.
3. Screen inventory covering every view (under early test-flight overlay, label selected slice vs. deferred screens).
- **GATE:** Journey + flow + screen inventory written to `UX-SPEC.md`.

## Phase 3 — Layout & Wireframe

For each screen: content hierarchy (1→2→3), layout structure/grid, **inline SVG wireframe** (`xml` fenced block) for every non-trivial screen (>2 regions; ASCII only for trivial 1–2 region splits), responsive prose for mobile/tablet/desktop breakpoints, and navigation/wayfinding. For redesigns, run the existing UI audit here (token violations, spacing, a11y).
- **GATE:** Layout, breakpoint prose, and SVG wireframes written to `UX-SPEC.md` § Layout.

## Phase 4 — State Matrix

Load [state-matrix.md](state-matrix.md) (10-State Matrix). Populate applicable states per interactive component, loading strategy (skeleton/spinner/progressive), error recovery UX, and empty state content. Under early test flight, complete the selected slice and label remaining components deferred.
- **GATE:** State Matrix written to `UX-SPEC.md` § State Matrix.

## Phase 5 — Visual Design

Capture supplied visual references (positive attributes, negative examples to avoid, palette/proportion/motion cues, source/rights bounds; source code ≠ rendered appearance).

- **5a `DESIGN.md` check:**
  - Exists & passes lint → extract tokens as source of truth.
  - Exists but incomplete → lint with `npx @google/design.md lint DESIGN.md` only if already available/authorized; else review against [design-md-spec.md](design-md-spec.md) and mark automated lint `UNVERIFIED` (never install to continue).
  - None + UI project → offer scaffold per `design-md-spec.md`.
  - None + no design system + compatible framework → default to Carbon White ([carbon.md](carbon.md)); verify framework/peer compat first.
  - Rune apps → [rune.md](rune.md) (`rune-kit`/themes replace Carbon). Other native GUIs → [headless-gui-loops.md](headless-gui-loops.md).
- **5b Taste sliders (1–10):** For stock presets (incl. Carbon White), retain preset defaults—skip bespoke palette exercise unless customization is required. Custom branch defaults: `DESIGN_VARIANCE=5`, `MOTION_INTENSITY=4`, `VISUAL_DENSITY=5`.
- **5c Token mapping:** Map tokens to Phase 3 layout; add motion tokens if `MOTION_INTENSITY > 3`.
- **GATE:** `UX-SPEC.md` § Visual Design written before code.

## Phase 6 — Implement

**Prerequisite:** `UX-SPEC.md` Phases 1–5 populated for the full production scope (or the labelled disposable test-flight slice).
1. Read `UX-SPEC.md` as source of truth; search existing component tree before writing new markup.
2. Use an authorized implementation capability with approved spec, acceptance criteria, writable scope, and test requirements (stop if missing; never bypass written-design gates).
3. **Token compliance:** zero hardcoded hex colors or arbitrary px values (Rune: `Kit`/theme tokens instead of CSS variables).
4. **State exhaustion:** implement all states in the approved State Matrix for the current scope/slice.
5. **Accessibility by default:** semantic HTML (`<button>`, `<nav>`, `<main>`, `<article>`), ARIA where needed, keyboard nav & visible focus, WCAG AA (4.5:1 text, 3:1 non-text), `prefers-reduced-motion`, touch targets ≥ 44×44px (Rune: roles, labels, focus semantics).
6. **Responsive:** match specified breakpoints.
7. **Output policy:** production = full files, no placeholders; early test flight = labelled disposable artifact + `KEEP / ADJUST (1 bounded delta) / DISCARD`.

## Phase 7 — Verify

1. Walk `UX-SPEC.md` § Verification Checklist.
2. Grep for hardcoded hex (`#[0-9a-fA-F]{3,8}`) and arbitrary px values.
3. Audit every State Matrix entry.
4. Run `npx @google/design.md lint DESIGN.md` only if already available/authorized; else manual check + mark automated lint `UNVERIFIED`.
5. Check accessibility (contrast, keyboard, ARIA, focus; Rune: accessibility tree).
6. Verify responsive breakpoints.
7. **Rendered inspection:** inspect actual screenshots/frames when authorized viewer/browser exists; source/spec checks alone cannot clear visuals (else mark `UNVERIFIED`). Rune: `--snap`/`--tree`/`--script`.
8. Emit report (`PASS`/`FAIL`/`UNVERIFIED` per item), separating spec compliance, craft/taste, and human/audience evidence. Deep track uses a browser-QA executor (Rune: headless Rune runner; real window for GPU-only effects).

## Deliverables & anti-patterns

- **Deliverables:** Track w/ rationale · Discovery · Journey/Flow/Inventory · Layout w/ SVG wireframes & breakpoints · State Matrix · Visual Design & tokens · Production code (or labelled disposable test-flight slice) · Zero hardcoded values · WCAG AA + keyboard + ARIA · Verification checklist.
- **Anti-patterns:** Coding before `UX-SPEC.md` · Skipping Discovery · Happy-path-only UI · Picking colors before journeys · Keeping design only in context · Hardcoded hex/px · Duplicating existing components · Desktop-only layouts · Post-hoc a11y · Defaulting to Quick · Unnecessary design-system tournaments · Handcrafting Carbon-look widgets · `@carbon/react` in non-React apps · ASCII art for complex multi-region layouts.
- **Optional handoffs:** implementation, independent design evaluator, browser-QA executor, visual-asset, or design-system bootstrap capabilities—none alter written-design gates or approval authority.
