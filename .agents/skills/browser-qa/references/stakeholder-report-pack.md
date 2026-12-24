# Stakeholder Report Pack

Load **only** when a non-dev/business/release-owner audience consumes results or Excel/PDF/static HTML is explicitly requested. Eng-only runs end with `summary.md` + YAML (omit `## Stakeholder Pack`). Keep English contracts here; locale/translation/org templates belong in the target repo.

## Core principle & audience gate

| Layer | Format | Audience | Role |
|---|---|---|---|
| Machine evidence | YAML (`run-card`, `findings`, `artifacts-manifest`) | Agents, CI | Canonical source of truth |
| Engineering summary | Markdown (`summary.md`) | Devs, QA, leads | Repro, severity, artifact links |
| Stakeholder pack | Excel + PDF (+ optional HTML) | Business / release owners | Decision, risk, next actions |

Never hand raw YAML to stakeholders, invent numbers unbacked by YAML, or map `unverified`/`blocked` to OK/pass. Ask once if unknown: audience (`eng-only` | `mixed` | `business` | `release-owner`) and preferred surfaces (`md-only` | `excel` | `pdf` | `html`). Do not block machine/eng records waiting for format preferences.

| Run type | Default outputs | Stakeholder pack |
|---|---|---|
| Spot check (eng-only) | `summary.md` + evidence links | Skip unless requested |
| Spot check (business decides) | Machine + eng MD | PDF or Excel KPI+Findings |
| Browser audit (eng-only / non-dev) | Machine YAML + eng MD | Skip / derive requested |
| Release go-no-go (non-dev) | Full machine + eng MD | **Required** (≥1 of Excel, PDF, HTML) |
| Automated suite re-run | Runner report + eng MD | HTML preferred; Excel/PDF for exec rollup |

**Status mapping:** `pass`→OK · `fail`→NG · `unverified`→**Unverified** (never OK) · `blocked`→**Blocked**.
**Severity phrasing (cite `finding_id`):** `critical` (blocks release / money or trust risk) · `high` (user-facing breakage; fix before broad release) · `medium` (degraded UX; schedule fix) · `low` (polish/edge case).

## Canonical machine record

```text
qa/artifacts/browser-audits/<date>/<run-id>/
  run-card.yaml · findings.yaml · artifacts-manifest.yaml · summary.md
  screenshots/ · traces/ · a11y/
  reports/                 # derived only; git-ignore + access-control
    stakeholder-summary.typ  # editable narrative (source for PDF)
    stakeholder-summary.pdf
    stakeholder-results.xlsx
    html/                    # index.html + assets/ (relative paths only)
```

Minimum finding fields: `finding_id`, `scenario_id`, `severity`, `evidence_grade` (`browser-audited` | `heuristic` | `unverified` | `blocked`), browser + viewport, expected vs. observed, artifact refs, `regression_candidate`, optional `stakeholder_safe` (default `false`).

## Projection gate (mandatory — fail closed)

Run before writing any Excel/PDF/HTML. On failure, emit eng MD + blocker note only.
1. **Sanitize text:** Redact tokens (`Bearer `, `session=`, `token=`, long base64), unneeded PII, and recon-sensitive internal paths/hostnames.
2. **Artifact sensitivity:** Exclude `sensitive: true` (default for traces/auth captures) from stakeholder Evidence Index and HTML assets. Check screenshots for URL-bar tokens, PII, or restricted data first.
3. **Provenance:** Keep `evidence_grade` + machine status visible on every journey/finding row; never format `unverified`/`blocked` as green OK.
4. **Count consistency:** Excel KPIs, PDF verdict inputs, and HTML totals must match `findings.yaml` + journey results exactly.
5. **Transmission & HTML assets:** Git-ignore/access-control `reports/`; use gated share/encrypted channel. HTML uses **relative/local assets only** (no third-party CDNs, fonts, scripts, or analytics).

## Generation realism

Emit **real** `.xlsx`/`.pdf`/HTML, or explicitly labeled interim files (`stakeholder-results.csv` with sheet map; uncompiled `stakeholder-summary.typ` marked `PDF build blocked` + missing compiler). **Never** rename MD/CSV to `.xlsx`/`.pdf` or fake binary formats.

## Engineering summary (`summary.md`)

```markdown
## Browser Audit Summary
## Passed Journeys
## Findings
## Evidence
## Regression Candidates
## Blockers / Unverified Claims
```

Add `## Stakeholder Pack` (Audience, Excel, PDF, HTML, Projection gates) **only** for stakeholder runs or requested projections.

## Excel workbook contract

Filename: `QA-Report-<project>-<run-id>.xlsx`.
- **Full pack sheets:** `Cover` (project, env, run ID, date, scope, overall result, verdict, prepared/reviewed/approved) · `KPI Summary` (1 metric/row: total, OK, NG, Unverified, Blocked, critical, high, blockers, browsers/viewports) · `Journey Results` (Journey ID, business name, priority, result, evidence grade, browser, viewport, notes) · `Findings` (Finding ID, severity, evidence grade, business impact, Source=`finding_id`+severity, expected, observed, journey, owner, status, safe evidence link) · `Evidence Index` (safe artifacts only) · `Decisions` (why now, options, recommendation, risk citing finding IDs + action table) · `Approval` (Prepared/Reviewed/Approved).
- **Executive subset (decision-only):** Cover + KPI + top Findings (max 10) + Decisions + Approval.
- Avoid: Excel as sole record, stack traces in cells, merged cells breaking filters, missing IDs, mapping Unverified→OK, linking sensitive traces, fake `.xlsx`.

## PDF executive summary contract

Filename: `QA-Executive-Summary-<project>-<run-id>.pdf`. Author directly in `.typ` from approved projection; compile and inspect final revision (layout, links, caveats, accessibility). Missing compiler → deliver uncompiled `.typ` marked blocked (do not install tooling, upload data, substitute MD, or pass off stale PDF).

- **Length:** 1 page default, 2 pages max.
- **Sections:** Title block · Verdict (`Go` | `Go with conditions` | `No-Go` | `Blocked`) · What we checked (3–7 journeys) · What works · What fails/blocks/unverified (impact + `finding_id`) · Risk if we ship anyway (cite IDs) · Decision needed (options + rec) · Approval (Prepared/Reviewed/Approved) · Evidence pointer.
- **Tone:** Business outcomes, no YAML/selectors, ≤2 safe thumbnail screenshots.

## Static HTML report contract

`reports/html/index.html` + `assets/` (stakeholder-safe screenshots only). Show overall counts, verdict, evidence grade, journey table, findings table with safe relative links, and Excel/PDF links. Sanctioned internal hosting with **auth or non-guessable URL** + documented TTL/retention. **Relative asset paths only** (zero CDN/remote loads). Vendor runner HTML (Playwright/Allure) is not an exec summary unless wrapped with verdict + business impact.

## Verdict guidance & pipeline

Derive outward only: `YAML → projection gates → summary.md → xlsx / typ→pdf / html` (never reverse-sync edits into YAML).

| Pattern | Typical verdict |
|---|---|
| All critical OK, no high/critical findings | Go |
| Non-critical failures only, workaround exists | Go with conditions |
| Any critical NG or release blocker | No-Go |
| Missing auth/fixtures/env proof | Blocked / No-Go |
| Material Unverified on critical path | Blocked or No-Go (never Go) |

## Consistency validator (done signal)

Before delivery verify: non-eng audience or explicit request · machine YAML + `summary.md` exist · projection gates pass · KPI counts match YAML · fail/unverified/blocked labels intact · every finding has `finding_id` + `evidence_grade` · no sensitive artifacts in Evidence Index/HTML · real formats or explicitly labeled interim · verdicts agree across MD/Excel/PDF/HTML · HTML uses relative assets only.

Recipients must be able to answer: **What failed, how bad is it for the business, what is the evidence grade, and what decision is needed?**
