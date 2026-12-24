# Review Delegation Scenarios

Worked examples for when to delegate vs review directly, with prompt and synthesis patterns. Select an exposed model route by current capability/access evidence; working-principle hints are optional.

## Scenario 1: Audit Review (MUST Delegate)

**Request:** "Audit this authentication system before production (PII + payment data)."
**Decision:** Audit + high stakes + confirmation bias risk → MUST delegate to strongest independent reviewer with no-write limits.

**Prompt skeleton:**
- Role: independent security auditor; verify production readiness, identify exploitable weaknesses, challenge assumptions without defending them.
- Checklist (`references/sub-reviewers/security.md`): secrets/data exposure, authn/authz, input validation/injection, crypto/keys, SSRF/CSRF, trust boundaries.
- Artifacts: `auth.service.ts`, `auth.middleware.ts`, `user.model.ts`, `payment.controller.ts`.
- Return: severity (`CRITICAL|HIGH|MEDIUM|LOW|INFO`), attack vectors with `file:line`, exploitability (`TRIVIAL|MODERATE|DIFFICULT`), blast radius, concrete mitigations, verdict (`APPROVED FOR PRODUCTION | NEEDS WORK | DO NOT SHIP`).

**Synthesis example:**
- **CRITICAL**: Hardcoded JWT secret (`auth.service.ts:15`, TRIVIAL) → move to env var, rotate.
- **CRITICAL**: SQL injection (`payment.controller.ts:67`, MODERATE) → parameterized queries/ORM.
- **HIGH**: No rate limiting on `/login` (TRIVIAL) → 5 req/15m per IP.
- **HIGH**: Sessions never expire (MODERATE) → 1h access, 7d refresh.
- **Verdict**: `DO NOT SHIP`; re-audit after fixes.

## Scenario 2: Multi-Stakeholder Panel (Delegate Separately)

**Request:** "Review this new checkout flow before merging to main."
**Decision:** Multiple perspectives (PO, SRE, Security) require isolated contexts → delegate 3 parallel reviewers.

- **PO**: Evaluate user story/acceptance criteria (guest checkout, autofill, PayPal/card/Apple Pay, tracking, saved methods), usability, gaps, scope creep. Output: `ACCEPT|CONDITIONAL|REJECT`, gaps, UX notes.
- **SRE**: Evaluate observability (logs/metrics/traces), failure modes (load, gateway timeout, DB failure), blast radius, deploy/rollback burden, alerts. Output: risks by severity, observability gaps, mitigations.
- **Security**: Evaluate payment data handling (PCI DSS), order authz, server-side price/quantity validation, CSRF, XSS. Output: severity, attack vectors (`file:line`), exploitability, mitigations.

**Synthesis example:**
- **CRITICAL (Security)**: Client-side-only price validation (`payment-service.ts:45`) → validate cart total server-side.
- **HIGH (SRE)**: No gateway timeout (`payment-service.ts:78`) → 10s timeout + retry.
- **HIGH (Security)**: Full card number in confirmation email (`order-confirmation.ts:34`) → last 4 digits only.
- **HIGH (Security)**: Missing CSRF token (`CheckoutFlow.tsx:12`) → add CSRF protection.
- **MEDIUM**: Checkout completion alert (SRE), friendlier error copy (PO), Apple Pay follow-up PR (PO).
- **Verdict**: `DO NOT MERGE` until Critical + High resolved (~2h).

## Scenario 3: Specialized Domain Review (Performance + Accessibility)

**Request:** "Review this real-time dashboard (1,000+ rows, 5s refresh) before shipping."
**Decision:** Delegate two independent reviews when complementary questions justify coordination cost.

- **Performance Engineer**: Rendering complexity, data fetching/caching, memory growth, scale limits (100 → 1,000 → 10,000 rows). Findings: CRITICAL no virtualization (`Dashboard.tsx:45`, breaks >2,000 rows → `react-window`); HIGH unmemoized transform (`Dashboard.tsx:67` → `useMemo`); MEDIUM full refetch every 5s (`useDataFetch.ts:23` → incremental/WebSocket).
- **Accessibility Specialist**: WCAG 2.1 AA—ARIA/screen readers, keyboard nav, contrast (4.5:1), focus indicators, text alternatives. Findings: HIGH missing table ARIA (`DataTable.tsx:12`, WCAG 1.3.1/4.1.2); HIGH chart lacks text alt (`ChartWidget.tsx:34`, WCAG 1.1.1); MEDIUM invisible dark-theme focus ring (`Dashboard.tsx:78`, WCAG 2.4.7).
- **Trade-off**: Virtual scrolling needs careful ARIA management (`react-window` announcements).
- **Verdict**: Not production-ready (~4–5h to ship).

## Scenario 4: Pure Technical Review (Direct — Non-Author Only)

**Request:** "Quick code review before committing this refactor (`UserService.ts`, 150 lines)."
**Decision:** Internal CRUD refactor, no stakeholder lenses needed → handle directly with sub-reviewer refs.
- `code-quality.md`: Good repo extraction and SRP; smell: `updateUser(id, name, email, role)` → parameter object `UserUpdateDTO`.
- `design-rigor.md`: Missing integration test for new repository layer.
- `edge-case-hunter.md`: `getUserById` misses `deletedAt` soft-delete check; `updateUser` skips server-side email validation.
- **Verdict**: Conditional approval after 2 edge cases + integration test.

## Scenario 5: Mixed Approach (Technical Direct + Stakeholder Delegated)

**Request:** "Review this OpenAPI spec before publishing to external partners."
**Decision:** Direct technical review (`code-quality.md`, `adversarial.md`, `editorial.md`) + delegated PM and Integration Partner personas.
- **Direct findings**: Inconsistent error shape (`{error}` vs `{message}`), inconsistent versioning (`/v1/orders` vs `/products`), undocumented rate limits.
- **Delegated PM**: Missing webhook delivery status endpoint, missing onboarding checklist.
- **Delegated Partner**: Missing auth token refresh flow, no pagination examples, no sandbox URL/creds.
- **Verdict**: `NEEDS REVISION` (6 blocking/high items, ~1–2 days; pilot with 1–2 partners before GA).

## Scenario 6: Fallback (No Independent Reviewers Available)

**Request:** "Multi-perspective review (technical + PO + SRE) in a minimal environment with no delegation."
**Decision:** Non-author only. Warn user that independent reviewers are unavailable and simulated stakeholder perspectives carry confirmation bias. Run direct technical review (`code-quality.md`, `security.md`, `edge-case-hunter.md`), label simulated PO/SRE sections with explicit bias warnings, and recommend human PO/SRE sign-off (plus external security audit for sensitive data) before production.

## Summary Decision Table

| Scenario | Approach | Rationale |
|---|---|---|
| Audit | MUST delegate (strongest independent) | Unbiased judgment required |
| Multi-stakeholder | MUST delegate (isolated personas) | Avoid bias contamination |
| Specialized domain | Prefer delegate (when available) | Focus + domain depth |
| Pure technical (non-author) | Direct with sub-reviewer refs | Single technical perspective |
| Mixed | Hybrid (direct + delegate) | Separate technical from stakeholder |
| No independent reviewers | Fallback with warnings (non-author only) | Disclose confirmation-bias risk |

Use `references/delegation/framework.md` to classify your scenario.
