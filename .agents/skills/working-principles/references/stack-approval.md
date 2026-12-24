---
metadata:
  updated: "2026-12-17"
  review-after: "1–2 real uses or 2027-03-31"
  maintenance-review: "Prototype. Source/desk checks do not prove future agent obedience; validate concise approval reuse and scratch-to-production promotion after 1–2 real uses."
---

# Human stack approval

Use before **any design or implementation** (incl. utilities, docs, config, AFK). Human-owned gate—not agent plan approval.

## Research, present, wait

**Ostrich principle (current release only):** match the stated stage (prototype / MVP / production), users, data at stake, and failure tolerance. Reuse known preferences; if unclear and material, ask once with the stack proposal (e.g., safe rerun vs. unattended recovery) and state the trade-off.

Read-only discovery/diagnosis/research may run first: check repo capabilities, native/platform/stdlib, then established tools/libraries using current official docs. Do not design interfaces/schemas/modules or write prototypes while researching.

Present a proportionate proposal:
- Task/scope + capability → chosen provider/tool/library + relevant API.
- Versions, runtime/platform, license, compatibility (cite sources; flag unknowns).
- Considered established alternatives, why selection fits, and concrete unmet requirements for **each** custom exception (never invent rejected alternatives).
- Dependency-file edits, install/network scope, and fallbacks.
- **Source layout:** pattern/convention (follow project/framework rules; else group by feature), rationale, and one representative path (note role ownership if multi-role). Leave exact module boundaries/full file plan for design.

Tiny stdlib/native-tool fixes or Markdown-only edits need one concise researched no-new-deps proposal (no vacuous license matrix). Stdlib = legitimate reuse. Selection ≠ install or external-effect permission.

Approved stack/layout receipts may cover a bounded scratch spike/look-dev test: name disposable path, prohibited effects, evidence question, and promotion gate. Keep it outside production until normal contracts and checks pass.

Wait for **one explicit user approval** covering stack, layout, and custom exceptions. Record task/scope, proposal revision, approval source, conditions, and fallbacks. No agent/advisor/tool can supply this approval. Missing research, sources, or receipt = `UNVERIFIED` (stop affected design/code, not permitted discovery).

## Separate implementation from invocation

"No new dependencies" controls project manifests—not invoking an existing tool. Keep 3 scopes distinct: (1) project manifest edits, (2) existing tool's documented runtime resolution/cache, (3) persistent/global install. Explicit no-download/no-install rules and sandbox boundaries still govern. Do not invent `--no-install` bans and report the self-induced failure as tool unavailability.

## Carry the approved contract

Reuse approval while task, scope, stack, and layout convention stay unchanged. Handoffs carry convention + example path, APIs, constraints, permitted dep edits, exceptions, prohibited substitutions, stage/exposure/failure preference, and receipt/revision. Any changed convention, provider, material API/runtime constraint, fallback, or exception requires renewed human approval **before** dependent work. Unavailable approved tool → return gap (never silently substitute custom code/mock); AFK needs preapproved fallbacks or a halt.

## Review actual materialization

Trace each capability through actual API/tool use (imports/incidental logs ≠ delegation). Flag every library-free authored unit/location to the user (incl. approved domain code) and deduct per distinct capability under the predeclared rubric (default: `max(0, 10 - capability count)`), reporting flags + deductions even at floor. This is policy compliance, not empirical quality; absent historical approval in preexisting-code audits = unknown, not violation. No auto-refactoring.
