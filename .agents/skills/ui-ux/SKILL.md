---
name: ui-ux
description: "Design, implement, or polish UIs, copy, and consequence previews. Covers UX-SPEC.md, DESIGN.md, Carbon, Rune, and generative UI."
---

# UI-UX Design Skill

For standalone copy or critique, use [Consequence previews and staged learning](references/state-matrix.md#consequence-previews-and-staged-learning). For a confirmation flow, give the preview before commitment and the actual result after. For UI implementation, record design decisions in `UX-SPEC.md` before writing code.

| When | Load |
|---|---|
| Phases 1–7 step-by-step, gates, deliverables, anti-patterns | [design-phases.md](references/design-phases.md) |
| Track criteria or skill composition | [scaling-and-composition.md](references/scaling-and-composition.md) |
| Phase 1 (Discovery interview) | [discovery-questions.md](references/discovery-questions.md) |
| Creating `UX-SPEC.md` | [ux-spec-template.md](references/ux-spec-template.md) |
| Phase 4 (10-State Matrix & consequence previews) | [state-matrix.md](references/state-matrix.md) |
| Phase 5 (`DESIGN.md` work) | [design-md-spec.md](references/design-md-spec.md) |
| Phase 5, no existing design system | [carbon.md](references/carbon.md) |
| Model output becomes live UI at runtime | [generative-ui.md](references/generative-ui.md) |
| Using OpenUI Lang or `@openuidev/*` | [openui.md](references/openui.md) |
| Native Rust GUI app (desktop/mobile/web canvas) | [rune.md](references/rune.md) |
| Non-Rust GUI needing headless render/tree/input verification | [headless-gui-loops.md](references/headless-gui-loops.md) |

## Phase 0 — Route & Scale

Select three independent axes:

1. **Track** (default **Standard**; Quick only if ALL Quick criteria hold in [scaling-and-composition.md](references/scaling-and-composition.md)):
   - **Quick:** single component, existing design system, unambiguous spec → Phases 5 → 6 → 7.
   - **Standard:** new feature, multi-screen, ambiguous requirements → Phases 1–7.
   - **Deep:** product redesign, design system creation, multi-persona → Phases 1–7 + extra gates.
2. **Rendering branch:** **traditional UI** (developer-authored) vs. **generative UI** (model composes registered components at runtime — load [generative-ui.md](references/generative-ui.md); for OpenUI also load [openui.md](references/openui.md)). Augments Phases 1–7; never bypasses written-design gates.
3. **Platform/stack branch:**
   - **Native Rust GUI** (desktop/mobile/web canvas): read [rune.md](references/rune.md) before picking widgets or design systems (`rune-kit`/themes replace Carbon; headless `--snap`/`--tree`/`--script` replaces browser QA).
   - **Non-Rust native GUI** needing agent-verifiable output: read [headless-gui-loops.md](references/headless-gui-loops.md) (keep an existing stack; read only for its headless loop).
   - **Terminal UI / web DOM:** keep TUI or web stack (not Rune).

**Early test-flight overlay:** Standard/Deep work may inspect one primary flow before full production readiness once the human-approved stack/layout receipt covers the bounded scratch implementation. Inventory all known screens, label the selected slice vs. deferred screens, and complete Phases 1–5 (states, responsive, a11y, tokens) for that slice. Disposable only — cannot be published or used to claim deferred screens done.

**Design system default:** With no established design system or committed `DESIGN.md` tokens, default to **IBM Carbon (White theme, `@carbon/react`)** — no comparison tournament unless dedicated brand/platform/style constraints exist. Load [carbon.md](references/carbon.md) at Phase 5 and verify React/peer-dep compatibility first.

For redesigns/polish, run a brief visual audit during Phase 3 (generic colors, spacing, token violations, a11y failures).

## Stop conditions

- Fundamental Discovery ambiguity → STOP and clarify.
- Missing `UX-SPEC.md` (or unpopulated sections for production scope / selected test-flight slice) → NO UI code.
- WCAG AA violation (4.5:1 text, 3:1 non-text) → halt and fix.
- Conflicting CSS methodology → STOP and ask.
- Scope creep beyond original request → confirm first.
- Incomplete State Matrix for a component → fill before coding.
