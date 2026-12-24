# Browser Audit Protocol

Structured browser QA execution producing bounded live evidence, `pass`/`fail`/`unverified` per scenario, reproducible findings, regression candidates, and audience-adapted reports when non-dev stakeholders consume results.

## Required inputs & default surface

Start from the QA-owner-approved audit request, run card, or scenario file (groom missing inputs via [audit-request-grooming.md](audit-request-grooming.md)). Confirm: **target** (sanctioned URL, env, startup), **scope** (scenario IDs/flows, priorities, exclusions), **access** (anonymous vs. seeded auth/fixture), **execution surface** (tool, engine/version, viewports, evidence), and **stop conditions** (max runtime, max failures, no CAPTCHA bypass, stop on missing prerequisites). Never run against production or third-party hosts without explicit auth.

Follow [terminal-browser.md](terminal-browser.md) by default:
- Record tool/version, actual engine, and observed viewport (Chromium pane ≠ Firefox/WebKit/real-device coverage).
- `snapshot -i` aids orientation, not full a11y audits. Traces are opt-in; verify collector and format before promising Chrome Performance or Playwright trace archives.
- Unavailable browsers/viewports/artifacts remain `blocked`/`unverified` (never downgrade scope to pass).

## Audit profiles

- **Critical-path smoke:** Chromium (`terminal-browser`), desktop + 1 mobile viewport, screenshots on pass/fail, 1–3 critical journeys.
- **UX regression:** Chromium, mobile + desktop, happy + negative + recovery paths, screenshots + keyboard notes, opt-in traces.
- **Release audit:** Chromium + Firefox/WebKit when available, mobile + tablet + desktop, top business-critical journeys, screenshots + agreed traces/a11y/perf collectors.

Follow [operational-loop.md](operational-loop.md) for every step.

## Run card & dispatch template

```yaml
run_id: bbqa-checkout-smoke-2026-07-27
mode: browser-audit
app: { name: acme-shop, env: preview, base_url: https://preview.example.com, startup_contract: already-running }
scope: { scenario_ids: [checkout-happy-path, checkout-invalid-card] }
access: { auth_mode: seeded-user, fixture_source: qa-seed-2026-07-27 }
execution:
  browser_tool: terminal-browser
  browsers: [chromium]
  viewports: [desktop-1440, mobile-390]
  collect: { screenshot_on_fail: true, trace_on_fail: false, a11y_snapshot: false }
stop: { max_runtime_min: 20, max_failures: 5 }
```

Dispatch fields: Audience (`eng-only` | `mixed` | `business` | `release-owner`), Base URL/env, Startup/readiness, Scope, Browser tool/engines, Viewports/evidence/collectors, Access/fixtures, Stops. Return output sections followed by `TASK_COMPLETE`.

## Evidence contract

Every finding records: `finding_id`, `scenario_id`, `severity`, `evidence_grade` (`browser-audited` | `heuristic` | `unverified` | `blocked`), browser tool/version + engine + observed viewport, auth/fixture context, failing step, expected vs. observed, artifact refs, and `regression_candidate`.

```yaml
finding_id: bbqa-004
scenario_id: checkout-invalid-card
severity: high
evidence_grade: browser-audited
browser: chromium
viewport: iphone-12
expected: inline validation appears and order is not created
observed: submit spinner hangs; no field error shown
artifacts: { screenshot: checkout-invalid-card-hang.png, trace: checkout-invalid-card-hang.trace.zip }
regression_candidate: true
```

## Output format

**Eng-only (default):** `## Browser Audit Summary` (target, audience, scope, matrix, tool/version/observed viewport, counts, optional verdict), `## Passed Journeys`, `## Findings`, `## Evidence`, `## Regression Candidates`, `## Blockers / Unverified Claims`. Omit `## Stakeholder Pack`.

**Business / release-owner (or requested Excel/PDF/HTML):** Same sections plus `## Stakeholder Pack` (Audience, Excel, PDF, HTML, Projection gates). Derive surfaces from YAML via [stakeholder-report-pack.md](stakeholder-report-pack.md) after projection gates pass.
