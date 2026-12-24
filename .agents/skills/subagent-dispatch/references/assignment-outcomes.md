# Assignment Outcomes

Improve role selection from observed work without turning anecdotes into model rankings. Store in the existing task/role event log under the selected memory scope (never a second database). Cross-project recall uses only explicitly authorized scopes.

## Capture at acceptance or interruption

Append one compact event per substantive assignment (useful, corrected, rejected, partial, or unverified):

| Field | Content |
|---|---|
| Identity / context | Event ID, date, task/unit/revision, role, session/run ID, configured route (actual upstream if verified, else `unknown`). |
| Assigned contract | Constraints + source/prompt pointer; note missing context, permissions, or disallowed checks. |
| Observation / evidence | Artifact/finding + source/check receipt; claimed vs. inspected result. Record successes too. |
| Attribution | Primary design/acceptance issue, implementer deviation, review false positive, provider/env failure, handoff defect, or unresolved (split mixed causes). |
| Disposition | Accepted, corrected, rejected, incomplete, or `UNVERIFIED`; counterexample, repair owner, uncertainty, outcome. |
| Routing implication | Narrow task/role-specific caution, good fit, or no change; confidence, scope, disconfirming evidence. |

Provider quota/overload = availability evidence, not reasoning failure. `TASK_COMPLETE` with no deliverable is not accepted work. Append corrections rather than erasing earlier events.

## Targeted recall and routing

For substantive role selection, retrieve only relevant agent/role/task-type outcomes from the existing memory index (no full-history rereads; mechanical launches need no audit). Use outcomes to refine descriptions, add contract examples/checks, or pair implementers with challengers.

One incident justifies a scoped, provisional task-local caution—never a model-wide demotion. Persistent profile/routing edits require repeated comparable evidence (sample size + selection bias noted) and separate authorization.

## Example

```text
E7 | 2026-10-15 | adapter/unit2 rev3 | implementer | session S
Route: provider/model; actual upstream unknown.
Contract: snapshot fields in phase2. Observed: invented nested payload (runner:42).
Attribution: implementer deviation (caught by primary before acceptance).
Disposition: corrected; independent fixture passes; live call UNVERIFIED.
Routing: scoped caution for DTO adaptation; supply producer fixture next time.
Sample: one assignment (not model-wide).
```
