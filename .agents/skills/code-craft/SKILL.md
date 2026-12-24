---
name: code-craft
description: "Implement non-trivial changes, fixes, refactors, and post-lock cleanup, or specify behavior deltas and acceptance. Excludes formatting and config-only edits."
---

# Code Craft

Working behavior fast, inside a sound structure. Speed comes from small **scope**, never skipped structure.

**Ostrich principle:** In a prototype/MVP, make the agreed user journey work first. Extra guards/fallbacks/tests must earn their cost against a real caller/input/deployment failure; without one, omit special cases and use clear errors or safe retry. Always protect trust boundaries, real data, and promised behavior.

Before editing, open the owning spec and linked `docs/` glossary, ontology, facts, and guardrails; record deltas inside authorized scope before dependent edits. Missing/conflicting sources block only affected work.

- **Specs & acceptance:** [spec-changes.md](references/spec-changes.md) · [testing.md#behavior-and-acceptance](references/testing.md#behavior-and-acceptance). Stop at requested spec unless coding is authorized.
- **Tool preference:** LSP/programming tools → terminal tools (`rg`, AST, repo formatters/checks) → plain reads/targeted edits. Check symbols/refs/diagnostics first; prefer semantic refactors. Never install/reconfigure tools without authority. Search ≠ completeness proof.

## 1. Outcome and Structure

**Pre-code human gate:** Recorded human approval of researched stack, source layout, and custom exceptions (scope, revision, receipt) precedes interfaces, schemas, module plans, or prototype code. Primary/architect/tool approval never substitutes. Layout/provider/API/exception changes need reapproval. Missing evidence = `UNVERIFIED` and stops affected work.

- **Structure plan first:** Settle [structure-standard.md](references/structure-standard.md) §3 before writes adding capabilities, file groups, public surfaces, or dependency edges (project overrides win).
- **Multi-level planning:** For non-trivial work, run **architecture → structure → slice** with a separate author worker and separate independent reviewer per level. Lower levels and source writes wait for parent approval. No self-review; missing delegation/reviewer = `INCOMPLETE`.
- **Simplification before code:** For material complexity, run adversarial simplification (separate simplifier + separate judge: accept local minimum, request one correction, escalate ambiguity, or stop blocked). Implementer ≠ simplifier ≠ judge. Missing independence/checks = pending.
- **Code-intent fit:** [code-intent-fit.md](references/code-intent-fit.md) when code conflicts with intent. Keep server/MCP layers separate.
- **Rewrites & compat:** Classify old behavior delete/preserve. **Backward compatibility is OFF** unless root docs enable it with scope. Delete approved paths without shims.

## 2. Test-Flight Slice & Verify

- Stay in planned homes and limits (`<= 400` non-test changed LOC/step, one concern, no drive-by edits, no leftover old paths). Simple = fewer concepts, not fewer files.
- Keep [file navigation](references/file-navigation.md) current; follow one [style policy](references/style-policy.md).
- Floor: safety, auth, data integrity, opted-in compat, dep suitability, isolation, correctness.
- Verify with [testing.md](references/testing.md) and [real-first execution](references/testing.md#real-first-execution). Use observable feedback loops when output is inspectable; never weaken tests/gates.
- Run **structure gates** (or label manual check) with actual output before handoff. List test-flight shortcuts.

## 3. Lock, Assess, Clean Up

After user confirms test flight, follow [cleanup-pass.md#2-lock](references/cleanup-pass.md#2-lock): lock checks + behavior proof first, then send a separate assessor the outcome, revision/files, evidence, shortcuts, stack receipt, and record path (unavailable = pending). Report library-free flags and reuse deductions immediately.

Optional adversarial pruning on locked change uses a separate simplifier (may reuse assessor findings) + **separate judge**; missing independence/checks = pending, while mandatory cleanup continues. Lock authorizes behavior-preserving cleanup inside footprint; route defects to repair and outside debt to [legacy batches](references/cleanup-pass.md#6-legacy-remediation-existing-projects).

## Stops & Delivery

Stop for missing authority, unsafe execution, unresolved required behavior, out-of-plan writes, or defective locked contract (`INCOMPLETE: CONTRACT_DEFECT`). Deliver change map, gate/check output, limitations, cleanup status. Refs: [implementation-essentials.md](references/implementation-essentials.md), [execution-flow.md](references/execution-flow.md), [pattern-catalog.md](references/pattern-catalog.md), [lock-patterns.md](references/lock-patterns.md), `assets/structure-gates.csv`, `assets/model-traps.csv`.

| Temptation | Instead |
|---|---|
| Stuff code into nearest file | Keep planned homes |
| Write first, place later | Structure plan before first write |
| Claim gates pass | Paste actual output; else `UNVERIFIED` |
| Mix refactor and feature | Separate tidy from behavior steps |
| Defer structural mess | Clean post-lock inside footprint |
| Restructure unlocked code | Add lock checks first or leave untouched |
