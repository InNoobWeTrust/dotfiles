# Proportionate Verification and Testing

Select meaningful checks and their persistence category before writing them. Use existing repo gates and protect established suites: never delete, weaken, or bypass them without explicit authorization.

## Behavior and acceptance

Follow the project entry to the owning behavior source (README or governing spec by audience-safe ID). For private requirements, keep the full map with the spec. Model lifecycle transitions with a statechart, combined conditions with a decision table, cross-owner ordering with a sequence, or simple invariants in a sentence. Show only decisions owned at each level; link rather than duplicate.

Mark unresolved outcomes as questions, not expected results. A BDD example distinguishes an observable outcome from a plausible wrong one (actor, preconditions, action, externally observable outcome, plus negative/permission/invalid-input/recovery paths). Use Given/When/Then only when it clarifies. One diagram edge ≠ one new test; reuse coverage first. Never redraw the agreement to match unexpected code.

Spec-only work ends with agreed behavior, open questions, and how to check it. Before calling implemented behavior complete, compare each in-scope criterion with actual code paths and observed checks, naming missing/stale evidence. Status labels alone never prove coverage.

## README test map

Before writing/assigning a new or substantively changed retained scenario, place it in the owning map: **original requirement → observable behavior/invariant → scenario & why it matters → test location**. Link requirement by stable ID or source link. Get user decision before adopting a new expected behavior or execution target.

Use a navigable Markdown tree (project README → module READMEs → nearest test location, respecting native layouts like Rust `#[cfg(test)]`):
```markdown
- R-12 — Cancel a draft (link to requirement)
  - Cancelling leaves saved version unchanged.
    - Cancel after editing — catches accidental persistence. Location: `src/draft.rs` → `tests::cancel_preserves_saved_version`.
```
Show only the changed branch at handoff. Update locators on behavior-preserving moves. Temporary probes stay outside the map and cannot become acceptance gates.

## Evidence and persistence

- **Reuse first:** Before adding a retained scenario, name: (1) prior user instruction/confirmed contract, (2) critical invariant or user-visible E2E journey, and (3) regression not already covered. Missing any → omit it.
- Other leaf-unit checks/one-off harnesses stay in approved scratch and are cleaned up before handoff. Implementation/commit approval ≠ permission to retain extra tests.
- Exercise relevant negative/failure paths, not only happy paths. Define acceptance criteria and a disconfirming check before judging; report `PASS`/`FAIL`/`UNVERIFIED` with evidence.
- Escalate hard-to-enumerate failure modes to formal verification.

## Real-first execution

- **Real-first selects a method, not a target.** An E2E label does not authorize a shared engine or host service. If live integration cannot run in scope, report the limit and continue authorized checks.
- **Default to actual implementation with real deps.** Pure calls and deterministic fixtures are real execution.
- **Ownership follows who defines the interface,** not transport/process/repo boundaries. Owned/standalone interfaces require **actual execution** — never replace with a double to avoid setup/cost. Unavailable/unsafe owned component = `UNVERIFIED`, never a fake.
- **External services we do not control:** Use a contract-derived mock/stub/fake/fixture once an authoritative contract exists (external spec, published schema, provider docs — never client code or model guess). Recorded responses are point-in-time samples only. Missing authoritative contract blocks the mock.
- **State substitutions and contract source.** Contract-derived doubles verify only attributed contract logic, not provider availability, auth, real responses, or failure modes.
- **Oracle integrity:** Derive expected results and disconfirming conditions from requirements/specs/invariants — never from current implementation output or guesses. Never weaken assertions for green.
- **Match claimed engine/version/platform:** SQLite ≠ PostgreSQL. Unavailable required target = `UNVERIFIED`.
- Preserve existing suites, clean up owned state, and never assume local machines/DBs are disposable. Missing real resources never authorize installs, safety bypasses, or simulated passes.

## Optional test-first loop

Use a failing check first when it clarifies contract or guards a regression: observe intended failure → smallest correct change → lock behavior → mandatory structural cleanup inside footprint. Not mandatory for docs, trivial edits, or exploration.

## Optional clean-room verification

Use independent fresh contexts when blindness strengthens evidence. Give implementers only approved spec and permitted sources (not hidden tests); give verifiers acceptance contract and authorized checks. Claim blindness only when isolation is verifiable; missing capability = `UNVERIFIED`.

## Observable feedback loops

Use when output is inspectable (UI, render, 3D, audio, chart, data shape) or long runs must show progress:
1. **Declare observable & checker before iterating** ("doorway passable", "suite passes").
2. **Runnable baseline early** — smallest working artifact first.
3. **Share the observation channel** — screenshots, renders, logs, measurements, audio + exact location notes.
4. **Change one thing, then re-observe** — never stack speculative fixes.
5. **Add invariants for what eyes miss** — scale, bounds, diffs, resource limits.
6. **Protect source of truth** — checkpoint before batch/destructive runs; one writer per file.
7. **Separate self-report from proof** — accept only checker output; missing check = `UNVERIFIED`.

Stop after **3 consecutive attempts without progress** or spent budget; return known facts and next discriminating check.
