---
name: developer-experience
description: "Improve developer workflows: discoverable configuration, common commands, diagnostics, reproducible runs, project navigation and contribution paths."
metadata:
  lifecycle: "prototype"
  created: "2026-10-23"
  review-after: "2027-01-23"
  maintenance-review: "Assess first 1–2 real uses for retain/revise/remove."
---

# Developer Experience

Make the next developer task easy to discover, execute, and verify. Start from concrete friction—change only the authorized slice.

## Gates

- **Native first:** Reuse existing files/tools/loaders (no mandatory `DX-SPEC.md`, portal, task runner, or observability backend). Missing automation → bounded manual view + gap report.
- **Human stack approval:** Before design or edits (even concise no-new-dep fixes), present native/stdlib tools, constraints, alternatives, and custom insufficiency; wait for explicit human approval tied to task/scope/rev. Read-only discovery may precede it; tool approval ≠ human approval.
- **Compatibility:** Check root engineering docs; backward compatibility is OFF unless enabled with scope (missing = unknown).

## Workflow

1. **Establish task:** User, starting state, goal, success check, and one observable friction (reproduce only within allowed effects, else source-only baseline).
2. **Assess & select slice:** For broad assessments mark each area adequate / friction / unknown / N/A; for narrow requests skip unrelated areas. Pick the smallest approved slice:
   - Configuration & invocation (types, safe template, runtime default parity, help, non-TTY) → [configuration-and-tasks.md](references/configuration-and-tasks.md)
   - Dependencies, dataflow/responsibility (**both** project + module-internal scales), & consistency owner → [structure-and-flow.md](references/structure-and-flow.md)
   - Question-led diagnostics (optional logs/tracing), run manifest, & tested checkpoints → [diagnostics-and-reproducibility.md](references/diagnostics-and-reproducibility.md)
   - Sources & limits → [sources.md](references/sources.md)
3. **Improve via existing owners:** Single authoritative code/schema source for defaults (verify runtime parity). Keep maps focused/labeled (static imports ≠ observed dataflow). Keep tracing optional (seed/lockfile ≠ replay proof). Never reorganize working code from discovery alone.
4. **Verify path:** Walk intended path from starting state (valid/invalid input, non-TTY, failure/recovery if promised). Record commands, rev, output, unrun checks; separate inspection, walkthrough, execution, and measurement.

## Stop conditions

Missing scope, human approval, root policy, or consumer decision → clarify first · Missing evidence/capability → bound claim · Secrets exposure, unauthorized export, untrusted restore, or duplicate external effects → stop operation · Architecture migration/new platform/cleanup needed → return to owner.

## Anti-patterns

Installing runners before proving friction · Overhauling narrow requests · Hand-maintaining defaults or trusting JSON Schema `default` · Calling imports dataflow/SRP proof or seeds reproducibility · Forcing tracing everywhere · Reorganizing files for consistency alone.
