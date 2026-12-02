# Browser Audit Protocol

Structured browser QA execution for runnable web applications.

---

## Goal

Given a target app and one or more user journeys, produce:
- bounded live-browser evidence
- pass / fail / unverified per scenario
- reproducible failures with screenshots/traces
- regression candidates worth promoting into durable tests
- audience-adapted report surfaces when non-dev stakeholders must act on the result

---

## Required Inputs

Begin with the QA owner’s approved audit request, run card or scenario file. [Groom missing inputs](audit-request-grooming.md) before browser execution. Confirm the following items.
1. **Target** — sanctioned base URL, environment, startup contract
2. **Scope** — scenario ids or explicit flows, priorities, out-of-scope boundaries
3. **Access** — anonymous vs authenticated flow, fixture/source of auth state
4. **Execution surface** — browser tool, actual engine/version, viewports, evidence expectations
5. **Stop conditions** — max runtime, max failures, no CAPTCHA bypass, stop on missing prerequisites

Do not run against production or third-party hosts without explicit authorization.

## Default Execution Surface

Follow the [browser preflight and controls](terminal-browser.md) for live execution. Before executing, check the agreed evidence against actual capabilities:
- Record the tool/version, actual engine, and observed viewport; a terminal Chromium page cannot prove Firefox/WebKit or real-device coverage.
- Compact interactive snapshots support orientation, not a full accessibility audit. Run the requested accessibility checks separately when required.
- Traces are opt-in for the default CLI run. If requested, establish the collector and artifact format before execution; do not call an arbitrary recording a Chrome Performance trace or Playwright trace archive.
- Preserve approved scope: unavailable browsers, dimensions, or artifacts remain blocked/unverified unless an authorized specialist path satisfies them. Do not disable requested evidence to make a run pass.
- Existing durable cross-browser suites can supply specialist coverage when authorized.

---

## Audit Profiles

### Critical-path smoke
- Chromium via terminal-browser by default
- desktop + one mobile viewport
- screenshots on pass/fail; traces only when requested and supported
- 1–3 critical journeys

### UX regression audit
- Chromium
- mobile + desktop
- happy path + negative path + recovery path
- screenshots and keyboard-path notes; opt-in traces

### Release audit
- Chromium baseline, plus Firefox/WebKit when available
- mobile + tablet + desktop
- only top business-critical journeys
- screenshots, agreed traces/a11y smoke, optional perf evidence; verify each collector before running

---

## Operational Loop

Follow the [shared interaction loop](operational-loop.md) for each approved step. Record the scenario’s observed state and grade it against the expected result.

---

## Run Card

```yaml
run_id: bbqa-checkout-smoke-2026-07-27
mode: browser-audit
app:
  name: acme-shop
  env: preview
  base_url: https://preview.example.com
  startup_contract: already-running
scope:
  scenario_ids:
    - checkout-happy-path
    - checkout-invalid-card
access:
  auth_mode: seeded-user
  fixture_source: qa-seed-2026-07-27
execution:
  browser_tool: terminal-browser
  browsers: [chromium]
  viewports: [desktop-1440, mobile-390]
  collect:
    screenshot_on_fail: true
    trace_on_fail: false
    a11y_snapshot: false
stop:
  max_runtime_min: 20
  max_failures: 5
```

This is a lightweight default example, not permission to relax an approved run card. Use exact viewport dimensions and required device emulation where applicable; record observed values. Enable trace/a11y requirements explicitly when needed and validate their collectors first.

---

## Dispatch Template

Use the approved run card to fill the shared assignment. Include the applicable audience instructions below and the corresponding [output format](#output-format) when handing the work to another operator.

```text
Perform a bounded black-box browser audit.
Audience: [eng-only | mixed | business | release-owner]
Base URL and environment: [sanctioned URL, local / preview / staging]
Startup and readiness: [already running or authorized command, readiness signal]
Scope: [scenario IDs or flows, priorities and exclusions]
Browser tool and engines: [terminal-browser or authorized specialist and reason, engines]
Viewports and evidence: [dimensions, capture requirements, collectors and formats]
Access and fixtures: [anonymous or sanctioned test session, fixture source]
Stops: [runtime, failure limit, missing prerequisites]
```

Supply the [browser execution instructions](terminal-browser.md) or their applicable safeguards with the assignment. Pin the intended tab, verify each expected state, and record the actual engine and dimensions. Stop on CAPTCHA or missing startup, auth or fixtures. Record missing evidence as blocked or unverified. Return the applicable output sections followed by `TASK_COMPLETE`.

### Eng-only dispatch

For engineering readers with no requested stakeholder deliverable, return the engineering summary and machine evidence.

### Business / release-owner dispatch

Specify requested Excel, PDF or HTML surfaces for mixed, business or release-owner readers or an explicit format request. Derive the Stakeholder Pack after recording machine evidence and the engineering summary. Apply the [projection gates](stakeholder-report-pack.md) before delivery and preserve blocked and unverified statuses.

---

## Evidence Contract

Every finding should include:
- scenario id
- browser tool/version + actual engine + observed viewport
- auth/fixture context
- step where failure occurred
- expected vs observed behavior
- severity
- `evidence_grade`: `browser-audited` | `heuristic` | `unverified` | `blocked`
- artifact references
- regression-candidate status

Example:

```yaml
finding_id: bbqa-004
scenario_id: checkout-invalid-card
severity: high
evidence_grade: browser-audited
browser: chromium
viewport: iphone-12
expected: inline validation appears and order is not created
observed: submit spinner hangs; no field error shown
artifacts:
  screenshot: checkout-invalid-card-hang.png
  trace: checkout-invalid-card-hang.trace.zip
regression_candidate: true
```

---

## Output Format

### Eng-only (default)

```markdown
## Browser Audit Summary
- Target: [app/env]
- Audience: eng-only
- Scope: [scenario ids]
- Browsers/Viewports: [matrix]
- Browser tool/version and observed viewport: [actual execution context]
- Result: [N passed / M failed / K unverified]
- Verdict: [Go / Go with conditions / No-Go / Blocked]  # optional unless release-facing

## Passed Journeys
## Findings
## Evidence
## Regression Candidates
## Blockers / Unverified Claims
```

Omit `## Stakeholder Pack` for engineering-only runs with no requested report surface.

### Business / release-owner

Same sections as eng-only, plus:

```markdown
## Stakeholder Pack
- Audience: [mixed | business | release-owner]
- Excel: [path | interim CSV | skipped: reason]
- PDF: [verified PDF path | uncompiled .typ + blocker | skipped: reason]
- HTML: [URL/path | skipped: reason]
- Projection gates: [pass | fail: reason]
```

### Audience rule

- **Engineering only, no requested report surface.** Deliver the machine YAML and engineering Markdown.
- **Mixed, business or release-owner audience, or explicitly requested Excel, PDF or HTML.** Use the [stakeholder report pack](stakeholder-report-pack.md) to plan surfaces. Derive deliverables once machine and engineering evidence exists and the projection gates pass.
- YAML remains source of truth; Excel/PDF/HTML are projections only.
- Release / go-no-go with non-dev decision makers: at least one of Excel, PDF, or hosted static HTML (real format or explicitly labeled interim).
