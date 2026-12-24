## Phase 1: Context & Candidate Profiling

1. **JD analysis:** extract must-have hard requirements (skills, years, certs) and soft signals (culture, mindset, communication).
2. **Hiring org profile:** independently verify beyond self-reports—financials/funding/news (layoffs, pivots), Glassdoor/Blind recurring themes, LinkedIn turnover/tenure, legal/labor/regulatory issues, leadership stability and team growth (expanding vs. backfill).
3. **Candidate profile:** capture must-have, strong-signal, bonus traits, red flags, and 2–3 ideal personas. Output format: Typst + PDF for human readers when available (else structured Markdown), preserving any required ATS/parser format.

## Phase 2: Resume Screening & Claim Extraction

1. Extract employment history, education, skills, achievements, certs, and projects.
2. Rate each must-have and strong-signal trait: **Strong Match / Partial Match / Missing / Unverifiable**.
3. Flag gaps, vague claims, inflated titles, or listed skills lacking hands-on evidence. Never assign unattributed durations before/after a listed role unless CV dates establish chronology; state gaps neutrally and ask.

## Phase 3: OSINT Verification

| Source | Check |
|---|---|
| **LinkedIn** | Title/date alignment, endorsements, public activity |
| **GitHub / GitLab** | Contributions, code quality, complexity, commit patterns |
| **Technical forums** | Depth, tone, community helpfulness |
| **Personal site / blog** | Writing, side projects, leadership, values |
| **Registries / press** | Directorships, press, accomplishments, disputes |

- **No speculation:** absent online evidence ≠ misrepresentation; mark unverifiable.
- **Traceability:** link every claim to a source or exact quote.
- **Legal applicability:** never claim jurisdiction-specific legal coverage from a jurisdiction-neutral packet; cite an authoritative jurisdiction source or state the role-relevance/privacy boundary.
- **Privacy:** stay within professional/public footprints only.

## Phase 4: Tri-Directional Risk Assessment

1. **Candidate risks:** misrepresentation (inflated wins, degree mills, ghost portfolios), flight risk (very short tenures, salary mismatch), conflicts of interest (parallel ventures, undisclosed advising), reputational exposure.
2. **Company risks:** financial instability (downsizing, funding, legal), employer brand/burnout patterns, bait-and-switch vs. advertised JD.
3. **Recruiter/intermediary risks** (skip if direct): asymmetric info (hidden timeline details), scope creep vs. real team need.

## Phase 5: Evaluation Report Format

Same format gate as Phase 1; keep candidate data local within privacy/authorization boundaries:

```markdown
# Candidate Evaluation: [Name]
## Summary Verdict
[STRONG FIT / POTENTIAL FIT / WEAK FIT / NO FIT] — one-paragraph justification.
## 1. Trait Match
| Trait | Rating (Strong/Partial/Missing/Unverifiable) | Evidence / Notes |
## 2. Resume Verification
| Claim | Status (Verified/Unverifiable/Inconsistent) | Source / Note |
## 3. OSINT Findings & Digital Footprint
- LinkedIn / GitHub / Public writing (with links)
## 4. Risk Assessment
- Risks to hiring party | Risks to candidate
## 5. Recommendation & Interview Probes
[Proceed / Pass / Request Info] + 3–4 targeted questions for discrepancies/key areas.
```

## Data Retention & Deletion

Delete candidate evaluation reports once hiring concludes; discard OSINT files after the active screening window; apply strict need-to-know access controls.
