## Phase 1 — Define the Problem

### 5W Framework
1. **Who** — affected/reporting party
2. **What** — exact behavior vs. expected
3. **Where** — file, module, environment
4. **When** — start time, intermittent vs. constant, temporal pattern
5. **Why it matters** — impact

Crisp statement: _"[Who] experiences [What] in [Where] since [When], causing [impact]."_

### Gap Framing & Observation Discipline
- **Gap framing:** State *current → desired* gap. Reject bare symptoms or pre-baked fixes (*"we need a cache"*). When stuck, reframe across 5 angles: broader, narrower, another stakeholder, inverted (*"what guarantees failure?"*), or drop one assumed constraint.
- **See / Think / Wonder & Ladder of Inference:** Separate tool/log facts (**See**) from interpretations (**Think**, anchored to observations) and falsifying questions (**Wonder**). Walk down the 7-rung ladder (`data pool → selected subset → assigned meaning → added assumption → conclusion → belief → action`) to inspect contradicting evidence.
- **Affirming-the-consequent guard:** Symptom `X` ≠ proof of cause `X`; check competing causes before patching.

### Kepner-Tregoe Situation Appraisal (Tangled Issues)
1. **List** all threats, issues, opportunities.
2. **Separate** compound issues into distinct concerns.
3. **Prioritize** by urgency, seriousness, and growth.
4. **Route** each: root-cause analysis, decision, or risk prevention.

---

## Systematic Debugging Protocol

> **Iron Law**: no durable fixes without root-cause investigation and supporting evidence first. Explicitly authorized containment and bounded probes remain unresolved interventions, not verified resolution.

Apply to any technical failure—especially under time pressure, when "one quick fix" looks obvious, after failed attempts, or when the system isn't fully understood.

### Emergency Containment Before Diagnosis
Time pressure alone does not waive diagnosis. Only act if the human owner explicitly authorized the specific containment scope; otherwise escalate without acting. Keep stabilization minimal, preserve evidence, and record scope, owner, observations, stop/rollback limits, and next review. Resume the four phases after stabilization. Symptom disappearance ≠ causal confirmation.

Use the optional [Cynefin lens](cynefin.md) when context is uncertain/mixed; probes require hypothesis, owner, limits, observation, stop/rollback, review, and execution authority.

### Phase 1: Root Cause Investigation
1. **Read & Frame Symptom:** Exact errors/warnings, observed vs. expected, known component/version/env.
2. **Check Existing Knowledge Early:** Bounded [existing-knowledge check](existing-knowledge.md) before lengthy reproduction/instrumentation/tracing; record applicability + distinguishing check, or exception/access gap.
3. **Reproduce Consistently:** Exact trigger steps; test candidates rather than assuming online match = same cause.
4. **Check Recent Changes:** Refine external search as versions/subsystem/signature clarify.
5. **Instrument Multi-Component Boundaries:** Log inputs/outputs and env/config propagation at each layer.
6. **Trace Data Flow:** Trace backward to bad-value origin; fix at source, not symptom.

- **Bound diagnosis as well as fixes:** Name the next discriminating observation + time/attempt allowance. If exhausted or repeating without new evidence, pause, preserve history, reframe, and refresh external search or ask an authorized expert.
- **Silent failures** (hangs, races, leaks, corruption): Define "correct behavior" first, then locate where reality diverges.
- **Wrapper hides mechanism:** Compare direct vs. wrapped path with identical input, initial state, and settings; observe inputs/outputs at the boundary. If both pass once on an intermittent bug, it did not reproduce—neither path is cleared.

### Phase 2: Pattern Analysis
1. **Find working examples** in the same codebase and upstream references.
2. **Read reference implementations completely** (don't skim).
3. **Identify differences** between working and broken.
4. **Understand dependencies** (components, settings, env).

### Phase 3: Hypothesis and Testing
1. **Single hypothesis:** "I think X is a causal factor because Y"; don't exclude alternatives by assumption.
2. **Test minimally:** Smallest change, one variable at a time.
3. **Verify before continuing:** Confirm observation distinguishes alternatives; symptom change alone isn't enough.
4. **Admit unknowns:** Say "I don't understand X" instead of guessing.

### Phase 4: Implementation
1. **Create failing reproduction test** (TDD cycle).
2. **Implement single fix** targeting root cause (one change at a time).
3. **Verify fix** and check for regressions.
4. **If fix doesn't work:**
   - `< 3` fixes: Return to Phase 1 only with new evidence or a changed falsifiable hypothesis + bounded next check.
   - `≥ 3` fixes or stalled diagnosis: **STOP**, reassess framing, upstream reports, and alternatives. Count alone doesn't prove an architectural cause:
     - Each fix reveals new shared state/coupling elsewhere → investigate architectural coupling as a hypothesis.
     - External root cause (vendor/API/OS) → document constraint, separate completed diagnosis from verified remediation, propose handling (retry/timeout/error/monitoring).

### Red Flags — STOP
- "Quick fix now, investigate later" presented as resolution; unauthorized containment.
- "Just try changing X and see" or durable fix proposed before tracing data flow.
- "One more fix" when 2+ failed, or 3+ failed / diagnosis repeating without new evidence.
- Each fix exposes new problems in a different place.
- Treating a similar search hit as causal proof, or zero hits as proof of novelty.

### Rationalizations to Reject

| Excuse | Reality |
|---|---|
| "Simple issue, no process needed" | Simple issues have root causes too |
| "Emergency, no time" | Only specifically human-authorized containment precedes diagnosis |
| "Just try this first" | First fix sets the pattern; investigate first |
| "Test after confirming fix" | Untested fixes don't stick |
| "Multiple fixes save time" | Can't isolate what worked; creates new bugs |
| "Reference too long" | Partial understanding guarantees bugs |
| "Must be unique; stay local" | Search existing knowledge early; refine with new evidence |
| "No failed fixes yet, keep digging" | Budget diagnostic checks too; stalled gathering needs reassessment |
| "Someone online fixed it this way" | Verify env, mechanism, and distinguishing local prediction first |
