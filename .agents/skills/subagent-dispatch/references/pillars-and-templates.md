# The Four Pillars (Prompt Contract)

Implement every pillar in the actual prompt and establish discovery via [Portable Worker Contract](worker-contract.md). Workers select their own working principles; never depend on inherited parent context.

### Pillar 1 — Precise Scope Instruction

- Name the exact deliverable (file paths, functions, URLs, data set) and explicit exclusions.
- Supply the smallest sufficient context (relevant decisions, contracts, sources, boundaries)—never omit essential constraints.
- State assignment type (investigation, design, implementation, verification), agreed vs. uncertain items, and what observation the result evaluates.
- **Code Implementer Contract Locking:** include exact locked interface signatures, DTO types, and error variants as code with:
  > *"The provided interface signatures and DTO schemas are FROZEN. Do not rename methods, alter parameter orders, change types, or reinvent public shapes. If deficient or unsatisfiable, STOP and report `INCOMPLETE: CONTRACT_DEFECT`."*

### Pillar 2 — Structured Output Contract

**Default report for substantial work** (short execution-only runs may use a compact [execution receipt](context-stewardship.md)):

```text
## 1. Objective Recap
One sentence restating the task.
## 2. Findings
<domain-specific template below>
## 3. Obstacles Encountered
Setup issues · workarounds · special flags · dependency/import issues · env quirks — or NONE.
## 4. Confidence & Caveats
High / Medium / Low + assumptions made.
## 5. Done Signal
TASK_COMPLETE, or INCOMPLETE with completed work, remaining steps, blocker, and next safe action.
```

Domain templates for section 2:
- **Code review:** `Critical Issues` · `Major Issues` · `Minor Issues` · `Approval Status` (`APPROVE | APPROVE_WITH_CHANGES | REJECT` + 1-sentence reason).
- **Research / analysis:** `Summary` (2–4 sentences) · `Key Evidence` (bullets with citations) · `Open Questions`.
- **Implementation:** `Changes Made` (file-by-file) · `Verification Result` (cmd, exit status, passed/failed/skipped, failure excerpts, unverified) · `Rollback Notes`.
- **Debugging / investigation:** `Root Cause` (1 sentence) · `Evidence Trail` (symptoms, cmds, locations, causal link; no private CoT) · `Proposed Fix` (`UNKNOWN` if unfound).

### Pillar 3 — Obstacle Reporting

Mandatory (`NONE` if clean): prevents the primary from rediscovering flags, env quirks, import failures, and workarounds.

### Pillar 4 — Allowed Actions Declaration

Soft contract enforced by instruction-following (pair with real sandbox/permissions for hard isolation):

- **Read-only:** `READ` specific files + guidance · `RUN` specific read-only commands · `NO file writes` · `NO destructive commands` · `NO network` beyond listed domains or `NONE`.
- **Implementation:** `READ` scope + guidance · `WRITE` listed files only · `RUN` test/lint cmds · `NO modifying locked contracts/public signatures` · `NO changes outside write targets` · `NO git commits/pushes`.
- **Clean-Room TDD:** same as implementation, **excluding** reading/viewing unit test files and test helpers (`*.test.ts`, `test_*.py`).

## Material decision brief (explain-before-question)

Use for formal commitment gates (breaking contracts, irreversible architecture, finalizing plans)—never multi-section templates during active exploratory Q&A (use 1–2 sentences there):

```text
### Decision brief: [approval or choice needed]
- Observed facts / evidence: [verifiable findings + sources; no inference]
- Interpretation: [labeled inference]
- Unknowns: [what could not be confirmed and why]
- Mental model: [2–3 plain-language sentences]
- Key terms: [decision-relevant term — one-line definition]
- Example: [one project-specific consequence]
- Options & consequences:
  - A — [change] → [consequence / reversibility / risk]
  - B — [change] → [consequence / reversibility / risk]
- Recommendation: [A/B + 1 sentence why, or "No recommendation — insufficient evidence"]
```

Never forward worker prose/transcripts verbatim, expose chain-of-thought, or ask questions depending on unseen files/results. After user answers, restate agreed model and remaining uncertainties (context-free answers are non-binding until confirmed).
