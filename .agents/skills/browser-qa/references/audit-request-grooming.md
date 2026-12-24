# Audit Request Grooming

Composes a bounded, reviewable input file (`qa/audit-requests/<run>.yaml`, run card, or scenario file) before browser execution. **Grooming mode, not execution mode**—never start browsing until the human QA owner approves the draft.

## Auto-entry signals

Enter here when executable QA lacks an approved input file, the request is broad/ambiguous ("test this PR", "check checkout on mobile"), env/auth/fixtures/rubrics aren't locked, or browsing would require guessing scope.

## Output contract (in order)

1. **Missing assumptions / blockers**
2. **Proposed audit scope summary**
3. **Draft input artifact** (use only explicit info; put gaps in `assumptions`/`open_questions`; align statuses to `pass` | `fail` | `unverified` | `blocked`)
4. **Review checklist for human QA owner**

## Five-phase serial interview

Ask one narrow question at a time, reflect briefly, summarize after 5–8 turns, then draft:
1. **Run type:** PR smoke, bug retest, regression spot check, or release audit slice?
2. **Target & access:** sanctioned env, base URL/entry, anonymous vs. auth, role/account, seed data/flags.
3. **Narrow scope:** 1 feature, 1 env, 1 role, **3–5 risky scenarios max** (never "what should I test in the whole app?").
4. **Rubric per scenario:** intent, pass/fail/unverified conditions, blocked prerequisites ("what exact visible result proves pass?").
5. **Execution/report:** browser(s), viewport(s), screenshot/trace needs, `eng-only` vs. stakeholder audience, template path if any.

## Summary template before drafting

```text
Proposed audit scope
- Request type / Target / Environment / Auth & role / Fixtures & flags
- Scenarios / Stop conditions / Audience / Open questions
```

## Stop & handoff

Stop grooming if no sanctioned env exists, role/auth is unclear, critical fixtures/flags are unknown, scope exceeds one bounded request, or the user wants heuristic review only.

Hand off to execution **only** when target is sanctioned, auth is known/unnecessary, fixtures are known/marked absent, 1–5 scenarios have pass/fail/unverified logic, stop conditions exist, and a human QA owner approved the input → [browser-audit-protocol.md](browser-audit-protocol.md), [browser-run-cookbook.md](browser-run-cookbook.md), or [scenario-schema.md](scenario-schema.md).
