---
metadata:
  updated: "2026-12-17"
  review-after: "1–2 real uses or 2027-03-31"
  maintenance-review: "Prototype. Source/desk checks do not prove future agent obedience; validate concise approval reuse and scratch-to-production promotion after 1–2 real uses."
---

# Human stack approval

Use before **any design or implementation**, including utilities, documentation,
configuration and AFK work. This is a human-owned gate, not agent plan approval.

## Research, present, wait

**Ostrich principle: choose for the current release.** For software, use the stated
stage (prototype, MVP with real users, or production), who uses it, the data at
stake and the owner's tolerance for failure. Reuse known preferences. If the
stage, exposure or preference is unclear and would change the recommendation,
ask once with the stack proposal rather than assuming production requirements: “Can the operator safely rerun a failed import, or must this
version recover unattended?” State the resulting trade-off. If a clear error and
a safe rerun suffice, don't add a job queue for a hypothetical failure.

Read-only discovery, diagnosis, review and research may proceed first. Inspect
repository capabilities, native/platform and standard libraries, then established
tools and libraries relevant to the task. Use current official documentation and
repository evidence, not model familiarity. Do not design interfaces, schemas or
modules, or write prototypes, while researching the stack.

Present a proportionate proposal:

- Task/scope and capability → chosen provider/tool/library and relevant API.
- Relevant versions, runtime/platform, license and compatibility constraints,
  citing the inspected sources; distinguish unknown evidence.
- Considered established alternatives, why the selection fits, and concrete unmet
  requirements for **each** custom exception. Do not invent rejected alternatives.
- Dependency-file edits, installation/network scope and proposed fallbacks.
- For source work, recommend one layout in this proposal. Name the pattern or
  project convention, give the reason it fits, and show a concrete path for a
  representative responsibility. When several roles collaborate, say which role
  uses which. Leave exact module boundaries and the full file plan for design.

Start with the project's structure rules, framework conventions and a comparable
feature if one exists. Describe conflicting evidence so the user can resolve it
with the stack. In a new project, follow meaningful framework file conventions
and otherwise group by feature. Within a UI feature, choose a presentation pattern
when its roles match the way the framework handles input, state and rendering.
A service, CLI or library can use capability-named modules and its native entry
point. For a change within one file, name that file and its existing responsibility.

An order page in an existing Rails app could use this proposal.

> I recommend the app's current Rails stack and its MVC layout. The order model
> lives in `app/models/order.rb`. `app/controllers/orders_controller.rb` loads
> the order and `app/views/orders/show.html.erb` renders it. This follows the
> existing product page and adds no dependency. Approve this stack and layout,
> or tell me which part to adjust.

A tiny standard-library/native-tool fix or Markdown-only edit can use one concise
researched no-new-dependencies proposal. Do not manufacture a license matrix for
vacuous choices. Standard libraries are legitimate reuse; third-party dependencies
are not compulsory. Selection is not installation or external-effect permission.

After the applicable stack/layout approval is recorded, it may include a bounded
scratch-only spike or look-dev test. Name its disposable output location, prohibited
effects, evidence question and promotion gate. It remains outside production until
its structure, contracts and normal verification pass; reuse the existing approval
only while provider, layout and scope remain unchanged.

Wait for **one explicit user approval** covering the stack, applicable source
layout and custom exceptions. Incorporate requested adjustments before proceeding.
Record task/scope, proposal revision, approval source, conditions and fallbacks in
existing task context. A primary, worker, architect or decision tool cannot supply
this approval. Missing research, sources or receipt is `UNVERIFIED`: stop affected
design/implementation, not the permitted discovery needed to close the gap.

## Separate implementation from invocation

This gate controls the stack being designed or added to the deliverable, not every
invocation of an existing tool. "No new dependencies" in an implementation proposal
does not by itself mean "no runtime dependency resolution" or "offline execution."
Keep three scopes distinct: project dependency/manifest changes, an existing tool's
documented runtime resolution/cache writes, and persistent/global installation.

For example, preserving an existing Bun verification script without adding project
dependencies does not itself require `--no-install` when invoking it. Normal Bun
package resolution remains subject to the actual network/execution permissions;
the implementation constraint alone is neither a prohibition nor a grant of those
permissions. Explicit no-download/no-install restrictions and sandbox boundaries
still govern. Do not silently change invocation flags to enforce an inferred ban,
then report the induced failure as proof that the tool cannot run. If scope really
is ambiguous, name the concrete effect to clarify rather than conflating these
three categories.

## Carry the approved contract

Reuse approval for the same task, scope, stack and layout convention. A filename
can differ from the illustration while following the approved convention. Handoffs
carry the convention and its placement example, capability/API choices,
constraints, permitted dependency edits, approved exceptions, prohibited
substitutions and the human receipt/revision.
Pass the agreed stage, exposure and failure-handling preference to implementers
and reviewers; they need not ask the owner again unless the situation changes.
Ordinary local mechanics and primary plan approval remain within this contract.

A changed layout convention, provider, material API/runtime constraint, fallback or custom exception
needs renewed human approval **before** dependent design/code. If the approved
tool is unavailable, return the gap; do not silently substitute custom code or a
mock. AFK requires preapproved fallbacks or a halt.

## Review actual materialization

Trace each capability through actual API/tool use and relevant behavior. Imports,
incidental logging and libraries used elsewhere do not prove delegation of the
capability. Require sources showing why existing solutions are insufficient for
custom work and the human exception receipt. Report unverified evidence honestly.

Flag every library-free authored code unit/location directly to the user, including
approved domain-specific code. Deduct numerically per distinct capability under a
predeclared rubric (default reuse-policy component: `max(0, 10 - capability count)`),
listing flags and deductions even at the floor. A substitute project rubric must
retain all flags, explicit deductions and floor reporting; otherwise keep this
component alongside it. This is policy compliance, not an empirical quality score.
Approved custom work is not automatically incorrect, but is not exempt from flags
or deductions. Historical approval absent in a preexisting-code audit is unknown,
not evidence that its authors acted without permission. No automatic refactoring.
