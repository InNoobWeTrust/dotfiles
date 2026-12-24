# Browser Run Cookbook

Repo-agnostic startup, fixture, auth, artifact, and teardown patterns for controlled web QA runs. Follow [preflight and ownership](terminal-browser.md#preflight-and-ownership) after QA-owner approval.

## Preflight checklist

Lock before running: (1) target env (local/preview/staging), (2) readiness signal (port/log/health endpoint), (3) fixture source (seed command/API/shared state), (4) auth model (anonymous/seeded/cookie bootstrap/test endpoint), (5) artifact root + naming, (6) `terminal-browser` availability, tab, engine/viewport, and required specialist collectors. Missing prerequisites stop execution or mark blocked/unverified.

## Runner invocation contract (illustrative)

Use an existing project runner when available (don't build a wrapper for ordinary CLI checks):
`run-browser-audit --run-card <run-card.yaml> --scenario <scenario.yaml> --browser chromium --viewport iphone-12 --artifacts-root <dir>`
- Exit `0`: requested scenarios finished (`pass`/`fail`/`unverified`) with required artifacts.
- Exit `2`: retryable blocker/partial · `3`: misconfigured runner/run-card · `4`: unsafe/missing startup/auth/fixture contract.
- Outputs: `summary.md`, `run-card.yaml`, `artifacts-manifest.yaml`, evidence files.

## Startup, fixtures & cleanup

- **Startup patterns:** `already-running` (health 200) · `local dev server` (port poll) · `preview build` (log pattern) · `containerized app` (health endpoint). When starting the app, record process owner (`runner-managed` | `external`), startup log, PID, and teardown (`stop-on-complete` | `leave-running` | `external-owner`).
- **Fixtures & cleanup:** Declare command + proof and cleanup model (`per-run-isolated` | `reset-command` | `shared-preview`). Stateful scenarios with no cleanup model must be downgraded or blocked.

## Auth and secret handling

- Use anonymous, seeded credentials, cookie/session bootstrap, or test-session endpoints (unreachable in production).
- Never hardcode credentials in scenarios/summaries or harvest real-user sessions.
- Redact tokens/session IDs in summaries/manifests; clear injected cookies/ephemeral sessions where possible.

## Artifact convention

```text
qa/artifacts/browser-audits/<date>/<run-id>/
  summary.md · run-card.yaml · findings.yaml · artifacts-manifest.yaml
  screenshots/ · traces/ · a11y/
  reports/  # derived stakeholder pack only; git-ignore + access-control
```

Link every artifact from `artifacts-manifest.yaml` (git-ignored, access-controlled, retention policy + owner). Mark sensitivity explicitly: traces default to `sensitive: true` / `stakeholder_safe: false` (eng-only); screenshots default `stakeholder_safe: false` until content-checked. Derive `reports/` only after [stakeholder projection gates](stakeholder-report-pack.md). Hosted `reports/html/` requires sanctioned hosting, **auth or non-guessable URL**, and TTL/retention.

## Matrix & escalation

Minimum matrix: Chromium desktop + 1 mobile viewport (verify observed dimensions; mobile-width Chromium ≠ iPhone/Safari/touch). Expand for release-critical, browser-sensitive, mobile-core, or regression-prone flows using approved specialist suites.

Escalate instead of continuing if readiness/fixture proof fails, auth bootstrap fails, shared-state isolation is untrustworthy, artifacts fail to collect, or work drifts into backend/security/perf root-cause beyond audit scope.
