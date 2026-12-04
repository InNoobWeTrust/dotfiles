---
description: "Readable implementation, capability reuse, meaningful verification and test persistence."
globs: "*"
alwaysApply: true
trigger: always_on
---

# Implementation Baseline

- Before design or implementation, obtain the human-approved researched stack
  and custom-exception receipt; no primary, architect or tool can approve it for
  the user. Before custom logic, check repository capabilities, platform/standard libraries
  and established tools; for CLI/TUI discovery consult directories such as
  [Terminal Trove](https://terminaltrove.com/list/). Reuse suitable capabilities;
  justify custom replacements by an evidenced unmet requirement and obtain human
  approval. Selection does not authorize installation or network effects.
- **Mandatory reuse review:** trace each changed capability to actual approved
  library/native-tool APIs and relevant behavior. Standard libraries count;
  unused imports, incidental logging or library use elsewhere do not. Every
  library-free authored unit/location must be flagged directly to the user, even
  when custom code is approved. Group deductions by distinct capability, not
  helper count. Predeclare the **maintainability—reuse policy score**: default
  `max(0, 10 - distinct library-free capabilities)`, listing every unit and every
  deduction even at the floor. A project rubric replaces this component only if
  it retains these flags, explicit numerical deductions and floor reporting;
  otherwise report this component alongside it. This is a policy score, not an
  empirical quality rating or merge threshold. Never invent a conversion or
  double-count a capability. Unknown coverage/approval is `UNVERIFIED`; report
  observed flags regardless. Unapproved custom substitutions or proceeding without
  approval fail review despite green tests. Approved custom code still loses
  points but is not thereby a correctness defect. Reviews of preexisting code
  without historical receipts report approval unknown, not invented misconduct.
  See the [reuse audit](../skills/reviewer/references/reuse-review.md).
- Favor clear responsibilities, small useful interfaces, visible effects and
  idiomatic code. Settle affected consumer behavior/contracts before independent
  implementation; formal signatures/files only where coordination needs them.
  Apply the [code structure standard](../skills/code-craft/references/structure-standard.md)
  to new and existing projects. The project's root engineering docs and linter
  config take precedence. Where they leave placement open, use feature-first by
  default. A project or framework layout jointly approved with the stack governs
  placement within that task's scope. Forward-only layers, functional
  core/imperative shell, banned bucket names, complexity/size/duplication/dead-code/
  boundary limits and the ≤400-LOC step budget hold unless those project sources
  explicitly override them. Enforce limits with project gates (baseline + ratchet
  for legacy debt) rather than model judgment. One-export files remain contextual.
- Follow the [module README placement guidance](../skills/technical-communication/references/progressive-disclosure.md#human-facing-code-module-documentation-modulereadmemd).
- Keep compact [file navigation](../skills/code-craft/references/file-navigation.md)
  in native docstrings/comments: purpose for new hand-maintained files; grouped
  symbols and consequential edges where needed. Refresh affected navigation when
  responsibilities, dependencies or consumer flows change. Tiny files need only
  one line; no unrelated retrofit or generated-file edits. Verify source/callers
  before trusting the map; a header does not establish codebase integrity.
- **Map behavior before implementing or testing it.** For new or changed behavior,
  distinguish agreed rules from open choices and map the observable outcome to
  its source in the owning README. For changes users or operators can observe,
  follow [Product change planning](../skills/team-operating-model/references/phased-delivery.md#product-change-planning).
  Before editing code or tests or delegating implementation, record the approved
  change and its acceptance checks in the project's change record or owning
  document. Update the board or roadmap when the work affects a card or milestone.
  For a repair that restores documented behavior, reuse the existing requirement
  and checks. For private requirements, keep the full map
  with the spec and include only what the README audience is authorized to see.
  Parent READMEs link to the owner; choose module boundaries by responsibility,
  not one directory per diagram box. If plausible answers differ materially,
  return that branch and one example that distinguishes them to the user before
  coding, testing or delegating implementation of it. A sketch is not approval.
  See [Behavior and acceptance](../skills/code-craft/references/testing.md#behavior-and-acceptance).
  Apply prospectively; an unchanged contract needs no redraw or retrofit.
- **Structure before volume:** Before generating new or changed capabilities,
  file groups or runtime/trust boundaries, settle a concrete **structure plan**
  (file homes, responsibilities/layers, public surface, allowed dependency edges,
  exemplar followed) under the [code structure standard](../skills/code-craft/references/structure-standard.md)
  and [source-boundary contract](../skills/architecture-design/references/structural-integrity.md).
  The structure plan is design direction: an eligible direction route or the user
  authors or approves it; atomic-execution routes materialize it strictly and stop
  if code does not fit the planned homes. Green tests or an acyclic graph cannot
  replace placement and gate verification. Cohesive edits inside one existing owner
  need only a one-line owner rationale.
- **Test flight, lock, mandatory cleanup:** An early test-flight slice narrows
  **scope** so the user can probe misunderstanding quickly—it never waives structure
  or limits. Once the user locks working behavior, protect it with lock checks and
  dispatch a separate maintainability assessment. **Structural findings inside the
  task footprint are mandatory behavior-preserving cleanup** in the same task,
  executed in budgeted steps with structure gates and lock checks green after each;
  only cosmetic/optional suggestions wait for separate approval. Pre-existing debt
  outside the footprint follows ratcheted remediation batches, while the touched-unit
  rule forbids worsening any touched file. See
  [Test flight, lock, clean up](../skills/code-craft/references/cleanup-pass.md).
- When current code conflicts with intent, establish affected behavior/consumers
  before choosing a patch or scoped refactor. Do not add compensating layers merely
  to preserve accidental behavior; surface unresolved consequential effects before
  implementation. Use [Code-intent fit](../skills/code-craft/references/code-intent-fit.md).
- Reconcile affected guidance, links, indexes and owned outputs with each change;
  place new material under its actual owner and keep drafts/history off the default
  requirement route. Tidiness is not a clean Git status or permission to discard
  user work, deduplicate blindly or clean unrelated areas.
- Honor an existing glossary and resolve conflicting critical business meanings;
  routine names need no user approval or unsolicited glossary bootstrap.
- Before writing or assigning a new retained scenario (including in an existing
  test file), use existing coverage first. Without additional user approval,
  retain it only if you can name the prior user instruction or confirmed contract,
  the critical invariant or user-visible end-to-end journey it establishes, and
  the regression existing checks would miss. Record that chain in the owning
  audience-appropriate [test map](../skills/code-craft/references/testing.md#readme-test-map)
  before writing or delegating the scenario; no unmapped retained tests.
  A map entry, agent plan or worker consensus grants no authority. A new
  expected behavior, acceptance condition or execution target needs the user's
  decision first; omit unsupported optional coverage rather than queue it. A failed exploratory assertion about
  unspecified behavior is not a defect or release gate.
- Temporary checks stay in approved scratch and are cleaned up before handoff.
  For all checks, verify the code within the authorized execution boundary.
  Relaxing one constraint changes only that constraint: container network access,
  for example, does not authorize a host service, socket, store or runtime.
  Without an authorized target, report the relevant integration unverified;
  do not substitute a shared instance or block unrelated work.
- **Ownership decides test doubles:** Exercise standalone code and interfaces
  owned by the current system with actual execution and real dependencies.
  Use a mock, stub, fake or contract fixture first only for an external service
  we do not control whose contract is established outside this system; cite that
  external contract rather than inventing it. HTTP, process or repository
  boundaries do not make an interface external. If an owned component is
  unavailable or unsafe, report that coverage UNVERIFIED instead of inventing a
  substitute; an unknown or missing contract is not permission to mock. Derive
  expected results from requirements, specifications or independently verified
  facts, never from the code's output or a model guess. Direct pure-function
  calls with deterministic fixtures are real testing. Report substituted
  boundaries as UNVERIFIED, never as real provider integration. See
  [Testing](../skills/code-craft/references/testing.md#real-first-execution).
- Honor existing suites and quality gates: never delete, weaken or bypass them
  without explicit user approval. TDD and clean-room testing are optional methods,
  not exemptions from outcome verification or test-retention boundaries.
- Scientific ideation is exempt from production roadmaps, TDD, modularity and
  terminology bureaucracy, not data integrity, safety or resource bounds.

Methods: [Implementation essentials](../skills/code-craft/references/implementation-essentials.md),
[Testing](../skills/code-craft/references/testing.md).
