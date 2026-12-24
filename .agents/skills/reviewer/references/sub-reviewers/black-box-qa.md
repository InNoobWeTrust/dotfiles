# Black-Box QA Reviewer

User-observable review for applications (especially web frontends). **Core law:** judge from the outside in—do not rely on component names, selectors, or hidden state. Orthogonal to `code-quality.md` (structure), `design-rigor.md` (design process), `security.md` (abuse paths), `edge-case-hunter.md` (internal branches), and `editorial.md` (pure copy-editing).

## Scope

- **In:** task completion, forms/validation/recovery, loading/empty/success/error states, nav/URL/back/refresh continuity, responsive/mobile, a11y & keyboard, cross-browser sanity, perceived perf, data presentation integrity, browser-audit reports/E2E specs.
- **Out:** internal architecture, deep security threat modeling, invisible backend bugs, copy-editing without UX context.

## Review Modes

1. **Heuristic review:** PRs, screenshots, acceptance criteria, Storybook, diffs, traces (no runnable app yet). Call out what still needs live browser proof.
2. **Browser audit:** Runnable app + browser automation—execute journeys, capture screenshots/traces, report repro steps.
3. **Test materialization:** Convert stable critical journeys into durable automated tests (E2E, a11y smoke, responsive, visual diffs, perf budgets).

## Attack Vectors

1. **User journey choreography:** obvious happy path, no hidden prerequisites, coherent success/fail/recovery, visible state transitions, survives back/refresh/re-entry.
2. **Forms & input:** clear labels/required fields, specific actionable errors, sensible submit enable/disable, useful input preserved on fail (sensitive cleared), duplicate submit prevented/explained.
3. **State coverage:** loading, empty, success, partial, error; understandable retries; no blank-screen ambiguity; long-running ≠ broken.
4. **Navigation & continuity:** predictable URLs/tabs/modals/drawers/back-forward; survives refresh/deep-link.
5. **Responsive & viewport:** operable on mobile/tablet/desktop; nothing clipped or under sticky overlays; usable tap targets; zoom/mobile keyboard safe.
6. **Accessibility & keyboard:** mouse-free completion; visible/logical focus kept across dialogs/routes; names/errors/status exposed to AT; color not sole signal.
7. **Cross-browser & device:** Chromium/Firefox/WebKit divergence risks (uploads, media, clipboard, layout) on minimum supported matrix.
8. **Perceived performance:** quick orientation, no jank/layout jumps; respects LCP/INP/CLS budgets when evidence exists.
9. **Data presentation integrity:** trustworthy dates/numbers/currency/filters/sort/empty states; truncation doesn't hide meaning; no false freshness/persistence.
10. **Visual/interaction regressions:** overlays/z-index/fixed bars/dropdowns/animations don't block task completion.

## Execution Boundary & Output

If live evidence is required, hand off to the project's executable QA / browser automation workflow rather than turning this lens into a run-book. Only stable, repeatable, high-value assertions graduate to blocking CI tests.

**Report:** Mode, primary journey, coverage, Critical/High findings (`[Severity] [Journey/selector/viewport] — failure, impact, repro`), Passed Checks, Regression Candidates, and Evidence (screenshots, traces, matrix, or `"heuristic only"`).

**Rules:** User-visible first · evidence beats intuition · loading/error/empty are product behavior · mobile and keyboard are normal surface · don't over-automate heuristics · escalate live-proof needs instead of claiming heuristic = final proof.
