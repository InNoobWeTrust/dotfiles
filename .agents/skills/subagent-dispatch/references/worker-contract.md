---
metadata:
  prototype: "2026-10-28"
---

# Portable Worker Contract

Use before launching any named, fallback, or dynamic worker. Model route selects execution capability; the worker interprets the assignment and loads its own working principles. Prompt guidance is not a permissions implementation.

**Inputs:** assignment intent, settled decisions/open uncertainty, authoritative sources, required evidence, tools, native permissions, authorized actions, delivery phase/exposure (`prototype`/`MVP`/`production`/`unknown`), core outcomes/non-goals, known obligations, and optional working-style reference/hint.
For project work: give unit, shared scope-relative entry + approved revision, permitted actions, expected evidence, stop conditions, and links to governing definitions/ontology/guardrails. Report inaccessible or superseded sources before dependent work.
**Output:** bounded task prompt + usable guidance-discovery entry point (supported harness fields only).
**Stop:** missing authority, inaccessible required sources/safety rules, incompatible route limits, or unresolved implementation contract. Missing phase/exposure blocks only phase-dependent judgment.

## Working-style selection belongs to the worker

Workers load available working-style guidance themselves. Main may pass a reference, a short hint (e.g., "skeptical, evidence-first"), or no direction—all three are valid. Never dump full personality prose or conflate title/personality with expertise or authority.

Select an exposed model route independently of working-style identity and primary provider family. For independent evidence (challenge, second opinion, retry after failure), prefer another model family; a separate qualified instance of the same family is acceptable. Check native permissions—an edit-capable route never authorizes edits in a read-only assignment. Preserve native deny rules.

## Discovery access

Establish a usable entry point once per worker context (exposed skill metadata, verified shared/project instruction entry, or short accessible pointer). Never assume inherited skills, conversation, system prompt, or filesystem access. When native discovery is absent, include:

> Before acting, read `<resolved working-style guidance path>` and select useful guidance for this assignment.

Permit necessary guidance reads when `READ` is otherwise restricted to task files (guidance access ≠ unrelated repo scouting). Never fabricate a successful load; missing mandatory rules or task evidence still blocks affected work.

## Compose the bounded handoff

1. **Assignment & authority:** investigation/design/implementation/verification/review; agreed vs. uncertain; delivery phase/exposure (or `unknown`); core outcomes/non-goals; obligations. State whether execution is settled or direction judgment (missing required direction receipts → `INCOMPLETE`).
2. **Scope & bounds:** precise sources, boundaries, acceptance evidence, action/resource limits, return shape, stop behavior ([dispatch gates](../SKILL.md#dispatch-routing-and-gates)).
3. **Discovery access:** omit full skills/personality payloads; short hint or reference optional.
4. **Materialization & style (planning/implementation):** carry human-approved [materialization choices](implementation-payload-and-preflight.md#materialization-choices--part-of-the-implementation-contract), accessible API docs, and one resolved style input (guide/profile, formatter/version, check cmd/cwd/config, target version, exceptions). Incompatible selections return to primary—never silently substitute. Keep choices intact on fallback.
5. **Requirement constraints:** link scoped requirement IDs and sections (audience, assumed knowledge, tone/style, format, exclusions, prohibitions). For authoring/updating, carry only the unit's needed audience/use constraints.

Any worker may stop an affected unit with `INCOMPLETE: CONTRACT_DEFECT` on an evidenced responsibility/dependency/contract conflict (citing proposed correction; preserve unaffected work). Primary resolves via independent design-acceptance challenge before resuming.

For genuine next-action uncertainty, point workers to an authorized decision-support capability if exposed in their harness (advisory only; never nested delegation). On fallback, preserve assignment/constraints and reassess access/limits ([named fallbacks are preferences](context-stewardship.md#treat-named-fallbacks-as-preferences)). Prompt "read-only" prose is not hard isolation—preserve native deny rules.

## Fresh-context reviews (Goldfish)

For assigned independent cold reads (no inherited author context, neutral packet, pre-explanation receipt, calibration rules), read and follow [Goldfish review](goldfish-review.md). If freshness cannot be established, stop the cold pass as `UNVERIFIED`.

## Dedicated user-requirement conformance

For substantive delegated/team work or explicit conformance requests, assign a **dedicated read-only subagent** separate from primary and authors covering the whole cumulative baseline (audience, style, format, constraints, functional goals). Read and follow [Conformance check](conformance-check.md). Missing original requirements or checker capability → `INCOMPLETE`, never vacuous `PASS` or primary self-check.

## Persistent task-role identity

When assigned a permanent `task_id` + `role_id`, load mandatory guidance/safety rules and memory protocol first, resolve `MEMORY_DIR`, then read in order: (1) `TASK_DIR/roles/<role-id>.md` (`TASK_DIR=MEMORY_DIR`), (2) `TASK_DIR/task.md`, (3) current approved plan. Confirm identity and validate scope before acting.

**Block** on identity mismatch, retired binding, missing/stale checkpoint conflicting with scope, duplicate active ownership, or unproven quiescence. Guards: same-pair only, single active, stable job only (distinct review/test/consolidation job = new role + fresh session), no cross-task reuse. After each slice, append (never rewrite prior bytes): approved plan revision + unit, restored sources, changed outputs (`PASS`/`FAIL`/`UNVERIFIED`), blockers, next safe action. Native permissions remain unchanged.
