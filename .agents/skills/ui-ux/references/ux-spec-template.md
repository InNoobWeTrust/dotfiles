# UX-SPEC.md Template

Name the file exactly `UX-SPEC.md` (no suffixes/aliases). Place at **project root** (app-wide), **`docs/ux/<feature>/UX-SPEC.md`** (multi-feature), or **alongside feature code** (single feature).

````markdown
---
metadata:
  status: "Draft | In Review | Approved | Implemented"
  created: "[date]"
  last-updated: "[date]"
---

# UX Specification: [Feature Name]

## 1. Discovery (Phase 1)
- **Target User:** Persona · Context of use · Mental model
- **Goals & Success:** Primary goal · Metric · Definition of done
- **Constraints:** Technical · Business · Design system
- **Scope:** In scope · Out of scope
- **Open Questions:** - [ ] ...

## 2. User Journey (Phase 2)
| Phase | Action | Goal | Emotion | Pain Point | Opportunity |
|---|---|---|---|---|---|
| Discover / Engage / Execute / Complete / Return | ... | ... | ... | ... | ... |

```mermaid
flowchart TD
    A[Entry] --> B{Decision?}
    B -->|Yes| C[Screen A]
    B -->|No| D[Screen B]
```

| # | Screen | Purpose | Key Components | Entry Points |
|---|---|---|---|---|
| 1 | [Name] | [Purpose] | [Components] | [Entry] |

## 3. Layout (Phase 3)
Per screen: **Information Hierarchy** (1→2→3) · **Breakpoints** (Desktop ≥1024px, Tablet 768–1023px, Mobile <768px) · **Navigation & Wayfinding** · **Inline SVG wireframe** (required for >2 regions; ASCII only for trivial 1–2 region splits):

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" width="720" height="320" role="img" aria-label="Wireframe: [Screen Name]">
  <title>Wireframe: [Screen Name]</title>
  <style>rect{fill:#f4f4f4;stroke:#aaa;stroke-width:1.5}text{font:12px system-ui,sans-serif;fill:#333}</style>
  <text x="10" y="18">Desktop (≥1024px)</text>
  <rect x="10" y="24" width="460" height="36"/><text x="20" y="47">Header / Nav</text>
  <rect x="10" y="66" width="110" height="210"/><text x="20" y="96">Sidebar</text>
  <rect x="128" y="66" width="342" height="210"/><text x="138" y="96">Main Content</text>
  <rect x="10" y="282" width="460" height="28"/><text x="20" y="301">Footer</text>
  <text x="510" y="18">Tablet (768–1023px)</text>
  <rect x="510" y="24" width="200" height="28"/><text x="520" y="42">Header</text>
  <rect x="510" y="58" width="200" height="140"/><text x="520" y="84">Collapsible Sidebar + Main</text>
  <text x="510" y="220">Mobile (&lt;768px): 1-col stack</text>
</svg>
```

## 4. State Matrix (Phase 4)
Per interactive component: table of `Default | Hover | Focus | Disabled | Loading | Empty | Error | Success` (add `Active` / `Permission` where applicable) with Visual Treatment, Behavior, Content.

## 5. Visual Design (Phase 5)
- **Taste Sliders (1–10):** `DESIGN_VARIANCE` · `MOTION_INTENSITY` · `VISUAL_DENSITY` (omit bespoke overrides for stock Carbon White)
- **Design System:** `DESIGN.md` status + mapped color/typography/spacing/radius tokens
- **Motion:** transitions + tokens if `MOTION_INTENSITY > 3`
- **A11y:** WCAG level, contrast ratios, touch targets (≥44×44px)

## 6. Implementation Notes
- Reuse vs. new components · Technical decisions

## Verification Checklist (Phase 7)
- [ ] All inventory screens, flow, and State Matrix states implemented
- [ ] Zero hardcoded hex/spacing; tokens match `DESIGN.md`
- [ ] Responsive breakpoints verified
- [ ] WCAG AA contrast, keyboard nav, visible focus, `prefers-reduced-motion`
- [ ] Loading skeletons/spinners, error recovery, empty state + CTA
````

**Section gates:** §1 before Phase 2 · §2 before Phase 3 · §3 before Phase 4 · §4 before Phase 5 · §5 before Phase 6 · §6 filled during Phase 6 · §7 checked/justified in Phase 7.
