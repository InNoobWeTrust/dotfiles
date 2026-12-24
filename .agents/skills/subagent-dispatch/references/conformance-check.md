# Dedicated user-requirement conformance

Supporting contract for [Portable Worker Contract](worker-contract.md#dedicated-user-requirement-conformance).

**Trigger:** substantive delegated/team work, or explicit user request for conformance checking. Assign a **dedicated read-only subagent**, separate from the primary and artifact authors. One stable checker job covers all points (never one agent per point or a polling monitor). Prefer another model family when practical.

## Inputs and cumulative baseline

Primary supplies authorized original requirement sources: original user requirement messages with stable IDs/order (or accessible task/request records with verbatim text), including earlier instructions and later corrections—not just the latest turn or a primary summary. List covered source range and known gaps; never claim unseen history was checked.

Maintain a cumulative table in the existing task/plan/checkpoint (inline for bounded work):
`ID | user requirement + source | active/superseded | acceptance evidence`

Split independently checkable obligations into separate rows. Include audience, assumed reader knowledge, tone/style, language, format, content, functional goals, and action limits when requested (never invent absent preferences). Record source-linked reason for supersession and retain the old row. New facts or compatible steering never waive prior requirements. Mark unresolved conflicts/ambiguous replacements `UNVERIFIED`.

Supply exact artifact paths/content, revision identity, prior receipt (if any), changes since receipt, and allowed `READ`/`RUN`/`WRITE`/network boundaries (default: `WRITE: NONE`, no repair, no new workloads, no nested delegation). Missing original requirements or unavailable checker capability → `INCOMPLETE` with exact gaps, never vacuous `PASS` or primary self-check fallback.

## Check and receipt

1. **Reconcile:** independently compare cumulative table against supplied original requirement sources; flag missing, distorted, or silently superseded rows.
2. **Verify every active row** against the identified artifact revision and authorized execution evidence:
   `ID | PASS/FAIL/UNVERIFIED | exact artifact/evidence location | rationale/gap`
   Cite concrete passages/examples for qualitative audience/style judgments (no keyword matching, no inferring expertise from topic, no trusting primary assurance). Source inspection ≠ runtime behavior.
3. **Report:** source coverage, baseline additions/disputes, revision checked, failed/unverified rows, and `TASK_COMPLETE` or `INCOMPLETE`. A completed review with `FAIL` rows is not conforming or user-accepted.

After any requirement or artifact revision, recheck affected rows and regressions against earlier constraints. After new-information adaptations and **before final handoff**, require a current receipt covering the **whole** active baseline. Preserve the checker's task/role binding and append checkpoints across repeated checks. A coder/general reviewer cannot be silently re-scoped into this job.

Primary corrects failures in scope and obtains rechecks—never waives user criteria. `FAIL`, unresolved conflicts, missing sources, stale coverage, or `UNVERIFIED` rows block unqualified readiness. This checks user-requirement coverage, not general correctness/security (retain separate quality, design, and findings-challenge gates).
