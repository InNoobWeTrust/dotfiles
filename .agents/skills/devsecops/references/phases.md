# Pipeline Phases

### Phase 1 — Discover Project Context

1. **CI/CD platform:** `.github/workflows/` (GitHub Actions), `.gitlab-ci.yml` (GitLab CI), `Jenkinsfile` (Jenkins), `bitbucket-pipelines.yml` (Bitbucket). If none found, ask before generating.
2. **Project structure:** monorepo vs. single-service, independent build targets, build tools (`Makefile`, `package.json`, `pyproject.toml`), environments (dev/staging/prod), deploy method (Helm, docker-compose, serverless, manual).
3. **Existing quality gates:** check `make fix`, `make lint`, `make quality`, `make test`, and existing CI configs.

**Deliverable:** context summary (platform, structure, environments, build tools, quality commands).

### Phase 2 — Design Pipeline Architecture

Design before writing YAML:
1. **Stages:** consolidated quality pipeline (adapted to platform/commands): `env-setup` → `megalinter` (static/SAST/SCA) + `runtime-tests` (unit + coverage, parallel) → `quality` (telemetry + gate enforcement). Keep container image builds (`kind: Build`) separate from verification. Traditional: test → build → deploy → release.
2. **Triggers:** MR/PR → pre-merge (test + build); push to `main` → dev deploy; tag `v*` → prod deploy.
3. **Change detection:** path-filter independent targets (e.g., `backend/**` skips frontend; `frontend/**` skips backend; `docs/**` and `*.md` skip app builds).
4. **Retention & diagnostics:** keep dev build artifacts 7 days (longer for prod); auto-collect logs, pod status, and events on deploy failure.

**STOP CONDITION:** if platform or environment setup is unconfirmed, ask before generating config.

### Phase 3 — Generate Pipeline Configuration

Implement: path filters (`paths`, `changes`, `only`), quality gates (`make fix` → `make lint` → `make quality` → `make test`), env separation (pre-merge/dev/prod), explicit artifact retention, failure diagnostic collection, and secret refs from platform store (never hardcoded). Use idiomatic syntax: GH Actions (`on.push.paths`), GitLab CI (`rules:changes:`), Jenkins (`when { changeset }`).

### Phase 4 — Run Security Posture Audit

Run authorized scans on agreed scope. If scanners/commands are unavailable, halt affected claims and report exact missing coverage; never imply full coverage.

- **A. Secret Detection:** `trufflehog git file://. --only-verified`, `gitleaks detect --source .`, or `git secrets --scan`. Verify `.gitignore` covers `.env`, `*.pem`, `*.key`, `auth.json`, `credentials.json`, `service-account.json`, plus valueless `.env.example`. **CRITICAL / STOP:** high-confidence secret in git history requires rotation + rewrite; never rewrite shared history without explicit approval, rollback plan, and security lead/admin escalation.
- **B. Dependency Audit:** `pip-audit`/`safety check` (Python), `npm audit`/`yarn audit` (JS/TS), `govulncheck ./...` (Go). Report CVSS, exploitability, fix version. **CRITICAL:** exploitable CVSS ≥ 9.0 blocks release without fix or documented mitigation.
- **C. SAST:** `semgrep scan --config p/default` (pinned/deterministic over `auto`), `bandit -r src/`, `gosec ./...`, ESLint security plugins. Check hardcoded creds, SQL/command injection, insecure deserialization, missing auth, insecure RNG, prod debug mode.
- **D. IaC Scanning:** `checkov --directory .`, `tfsec .`, `trivy config .`. Check root containers, missing limits, open SGs, unencrypted stores, template secrets, privileged containers.
- **E. Audit Trail (business-critical):** single write path, server-authoritative state, operation logging (timestamp, status, diagnostics, trigger identity), write-through persistence.

### Phase 5 — Integrate Security into Pipeline

Wire: secret scanning on every commit (pre-receive/CI), dependency audit + SAST (changed files min) on every MR/PR, IaC scan on infra changes. Prefer native integrations: GH Actions (`trufflehog-action`, `dependency-review-action`, CodeQL), GitLab CI (`trufflehog`, `gemnasium`, `semgrep`), Jenkins plugins/steps.

### Phase 6 — Validate and Document

1. Validate config (`actionlint`, `gitlab-ci-lint`).
2. Update `docs/engineering/ci-cd-pipeline.md` (ASCII diagram, triggers/path rules, envs, security scans + failure actions, adding targets, debugging).
3. Summarize prioritized security findings with `file:line` refs.
