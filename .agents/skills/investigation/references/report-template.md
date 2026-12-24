## Done Checklist

Use remediation checks **only** for durable resolution claims. For unresolved diagnosis, authorized containment, or probes, state status explicitly without checking remediation items complete.

- [ ] Problem defined in 5W terms
- [ ] Status and verification scope explicitly stated
- [ ] Early existing-knowledge check + any stall-triggered refresh recorded (or explicit exception/access gap) with applicability, prior attempts, and next distinguishing check
- [ ] *(Durable remediation)* Causal explanation confirmed with evidence (retain multiple causes where warranted)
- [ ] *(Durable remediation)* Solution addresses evidenced causes, not just symptoms
- [ ] *(Durable remediation)* Proposed intervention challenged from first principles (Phase 4)
- [ ] Action plan has concrete steps
- [ ] Verification plan exists
- [ ] Prevention measures in place

*Containment/probe handoff instead:* record actual authority (specific human scope for chaotic containment), owner, limits, observations, stop/rollback, next review (plus hypothesis + disconfirmer for probes). Keep resolution status unresolved.

## Problem-Solving Report Template

```markdown
# Problem-Solving Report: [Title]
**Status:** [unresolved diagnosis / authorized containment / hypothesis probe / verified remediation]
**Evidence scope:** [target, revision, conditions, time window; checks executed & unavailable]
**Context (optional lens):** [bounded concern, provisional posture, evidence, disconfirmers, reassessment]

## 1. Problem Definition (5W)
- **Who / What / Where / When / Impact:** [concise fields]
- **Statement:** "[Who] experiences [What] in [Where] since [When], causing [impact]."

## 2. Root Cause Analysis
**Existing-knowledge check:** [query framing; source URLs + versions/conditions; candidate/rejected + reason; next distinguishing check & result; or exception/unavailable retrieval. No hits ≠ novelty.]
**Method:** [5 Whys / Ishikawa / MECE / Iceberg / First Principles]
- *(5 Whys)* 1–5 → **Candidate cause: [answer; confirming/disconfirming evidence]**
- *(Ishikawa)* Table: `Category (Methods/Machines/Materials/Manpower/Measurement/Environment) | Possible Causes | Evidence | Verdict`
- *(Iceberg)* Event / Pattern / Structure / Mental Model
**Causal finding:** [evidenced factors & excluded alternatives, or unresolved hypotheses]

## 3. Solution (5 Hows — or Bounded Contract)
*(Durable remediation)* 1. How to fix? 2. How to implement? 3. How to execute? 4. How to verify? 5. How to prevent?
*(Containment/probe — not resolution)* Hypothesis & disconfirmer (probe) | Owner & authorization | Limits | Observation | Stop/rollback | Review

## 4. Action Plan
| # | Action | Owner | Timeline | Done? |
|---|---|---|---|---|
| 1 | | | | [ ] |

## 5. Verification
- **Success metric / Observed vs. expected:** [symptom disappearance ≠ causal proof]
- **Resolution status:** [verified only within evidenced scope, else unresolved]
- **Check date / Lessons learned:**
```
