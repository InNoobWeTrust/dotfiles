# 10-State UI Matrix

Load during Phase 4. Use the applicability guide below—not every component needs all 10 states.

## The 10 States

| # | State | Visual & Behavior | A11y |
|---|---|---|---|
| 1 | Default | Baseline tokens; responds to input | Semantic HTML, roles |
| 2 | Hover | 1-step brightness shift, `cursor: pointer`; optional tooltip (500ms) | Not sole interaction (touch) |
| 3 | Active | `scale(0.98)`, shadow compresses | Visually distinct |
| 4 | Focus Visible | 2px ring (`--color-focus-ring`), 2px offset; logical tab order | WCAG 2.4.7 |
| 5 | Disabled | `opacity: 0.5`, `not-allowed`, `pointer-events: none` | `aria-disabled="true"` + why |
| 6 | Loading | Skeleton (known dims) / spinner (unknown); inputs disabled | `aria-busy="true"`, `aria-live="polite"` |
| 7 | Empty | Illustration + text + CTA (distinguish first-use vs. filter-zero vs. cleared) | Alt text |
| 8 | Error | Red border + icon + inline recovery near field (not just toast) | `aria-invalid`, `aria-describedby` |
| 9 | Success | Confirmation banner/toast (4s auto-dismiss or persistent) | `aria-live="polite"` / `role="alert"` |
| 10 | Permission/Locked | Blur or lock badge + upgrade/login CTA (don't silently hide) | Explain required access |

## Consequence previews and staged learning

When a choice changes access, ownership, cost, or a batch of items, make the effect predictable **before commitment**: what changes, for whom, what is skipped, and what is reversible. Name items or show a representative item + exact count + way to inspect exceptions; pair words/shapes with color; let users adjust while previewing. Afterward, show actual results, partial failures, and real recovery actions.

For unfamiliar tasks, give a small representative first action with visible result and easy undo; introduce the next rule when it affects a decision. Simple familiar actions can execute directly; complex/irreversible actions may need a demo or read-only preview first ([Andersen et al. CHI 2012](https://grail.cs.washington.edu/projects/game-abtesting/chi2012/)).

*Example:* calendar edit preview shows one meeting vs. series, first affected date, and individually rescheduled exceptions; after saving, lists changed meetings.

## Applicability guide

- **Button/CTA:** Default, Hover, Active, Focus, Disabled (*should:* Loading)
- **Form Input:** Default, Focus, Disabled, Error (*should:* Hover, Success)
- **Data Table:** Default, Loading, Empty, Error (*should:* Hover, Focus; *opt:* Permission)
- **Card/Tile:** Default, Hover (*should:* Loading, Empty; *opt:* Active, Permission)
- **Modal/Dialog:** Default, Loading (*should:* Error, Success)
- **Nav Item:** Default, Hover, Active, Focus (*should:* Disabled; *opt:* Permission)
- **Toggle/Switch:** Default, Hover, Active, Focus, Disabled
- **Toast/Banner:** Success, Error · **Page/View:** Default, Loading, Empty, Error (*opt:* Permission)

## Loading, motion & error recovery

- **Loading:** known dims → skeleton · unknown → spinner · partial data → streaming · >3s → progress %/steps · background → non-blocking toast.
- **Motion tokens:** `--motion-duration-{fast:150ms, base:250ms, slow:400ms}`, ease `{out: cubic-bezier(0,0,.2,1), in: (.4,0,1,1), in-out: (.4,0,.2,1)}`. **Mandatory:** `@media (prefers-reduced-motion: reduce)` collapses animation/transition duration to `0.01ms`.
- **Errors:** Validation (inline + fix) · Network (banner + retry, 5s auto-retry if idempotent) · Permission (explain + request link) · 500 (retry + fallback/support) · Timeout (last-known-good + retry/load more).
