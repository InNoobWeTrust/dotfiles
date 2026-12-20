# Proportionate Verification and Testing

Select meaningful checks and their persistence category before writing them.
Use existing repository gates and protect established suites: never delete,
weaken or bypass them without explicit user authorization.

## Behavior and acceptance

Follow the project entry to the source that owns the behavior. The README can
hold the agreement or link to the governing spec by an audience-safe identifier.
For private requirements, keep the full behavior and test map with the spec.
If even its existence is private, omit the public entry. Use a statechart for
lifecycle transitions, a decision table for combinations of conditions, or a
sequence for ordering across owners. A simple invariant can be a sentence.
At each level show only the decisions it owns;
link to the next level for detail rather than duplicating the map.

Mark unresolved outcomes as questions, not expected results. After agreement,
connect the rule to the README test map below. A BDD example distinguishes an
observable outcome from a plausible wrong one; it need not specify method calls,
storage choices or UI click sequences unless those are part of the contract.
One diagram edge does not imply one new test. Reuse coverage first. At handoff,
compare observed behavior with the agreed branch and name any gap; do not
redraw the agreement to match unexpected code. For a behavior-preserving
refactor, update stale links if necessary, not the model or suite by default.

For acceptance criteria, user stories or BDD examples, establish the actor,
preconditions, action and externally observable outcome. Include meaningful
negative paths, permissions, invalid inputs and recovery where relevant. Use
Given/When/Then only when it clarifies a scenario; prose or a small example table
is sufficient otherwise. Resolve contradictory outcomes with the authorized owner.

Specification-only work ends with agreed behavior, open questions and how the
outcome could be checked; it does not require implementation or test execution.
Before calling implemented behavior complete, an agent compares each in-scope
criterion with actual code paths and observed checks, noting missing or stale
evidence. Exercise checks only within authorization. No mandatory traceability
matrix, status-symbol parser or extra commit gate is needed. Status labels alone
never establish coverage or readiness to commit.

## README test map

Before writing or assigning a new or substantively changed retained scenario,
place it in the owning map described above: **original requirement → observable behavior
or critical invariant → scenario and why it matters → test location**. Link
the requirement by stable ID or source link. A proposed map entry is not a
requirement: get the user's decision before adopting a new expected behavior,
acceptance condition or execution target. Within a settled leaf, fixtures and
assertions are implementation details.

Use a navigable Markdown tree. The project README links behavior areas to the
owning module READMEs; each README expands only its own branch. At the level
nearest the tests, record the regression the scenario catches and its path or
named inline test. For example, **if R-12 already requires this outcome**, a
Rust module README could contain:

- R-12 — Cancel a draft (link to the original requirement)
  - Cancelling leaves the saved version unchanged.
    - Cancel after editing — catches accidental persistence of draft edits.
      Location: `src/draft.rs` → `tests::cancel_preserves_saved_version`.

The ID and path above illustrate the shape; use the project's actual sources.
Organize test directories by the same feature/module responsibilities and depth
as source code, splitting branches when responsibilities split. Respect native
test discovery and inline layouts such as Rust's `#[cfg(test)]`; map them in
the corresponding README rather than moving or duplicating the tests. Do not
create empty levels or repeat a full tree in each README.

Show only the changed branch at handoff. For a behavior-preserving move, update
the locator; no new decision is needed. Apply the map when scenarios are added
or changed, not as a mandate to migrate, delete or inventory untouched suites.
Temporary probes need not become map leaves, but cannot become acceptance gates,
change product behavior or expand the permitted execution target.

## Evidence and persistence

- Reuse existing coverage first. Before writing or delegating a new retained
  scenario, name the prior user instruction or confirmed contract, the critical
  invariant or user-visible end-to-end journey, and the regression not already
  covered. If any is missing, omit the scenario rather than queue it for user
  review. A failed exploratory check of unspecified behavior does not define a
  requirement, justify changing the product, or block delivery.
- Other leaf-unit checks, exploratory assertions and one-off harnesses remain
  outside the repository in approved scratch and are cleaned up before handoff.
  Implementation or commit approval does not authorize retaining extra tests.
- Prefer direct execution or existing checks when those establish the outcome.
  Exercise relevant negative/failure paths, not only the happy path.
- Define acceptance criteria and a disconfirming check before judging the result.
  Report PASS, FAIL or UNVERIFIED with observed evidence and limitations. A green
  test does not prove that its asserted behavior is the right contract.

When required behavior is settled but failure modes are hard to enumerate, the
`formal-verification` method owns escalation and checker-report judgment.

## Real-first execution

- Real-first selects a method, not a target. An E2E label does not authorize a
  shared engine or host service. If live integration cannot run within scope,
  report that limit and continue the authorized checks.
- Default to exercising the actual implementation with real dependencies and
  observing relevant effects. Direct pure-function calls and deterministic input
  fixtures are real execution, not dependency substitution.
- Determine ownership by who defines the interface, not by transport, process,
  deployment or repository boundaries. Code, services and databases the current
  system owns stay owned when reached over HTTP or run separately. Organisational
  membership or deployment topology alone does not establish ownership; what
  governs is whether the current system defines and controls the contract.
- Owned and standalone interfaces require actual execution. Do not replace them
  with a double to avoid setup, isolation or cost. If an owned component is
  unavailable or unsafe to run, report that behavior UNVERIFIED; do not invent a
  fake under a feasibility or side-effect exception.
- For an external service we do not control, use a contract-derived mock, stub,
  fake or fixture first once it has an established contract. Establish that
  contract from an external specification, published schema, or provider
  documentation — not from client code or a model's guess. Recorded provider
  responses are sample fixtures only: they evidence observed behavior at one point
  in time and do not certify the full interface, error contract, or provider
  availability. Unknown or missing authoritative contract evidence blocks the
  mock rather than authorizing an invented interface.
- State what was substituted and the contract source. A contract-derived double
  verifies only behavior attributed to that external contract; it does not verify
  the provider's availability, authentication, real responses or failure modes
  and is not real provider integration. It may exercise genuine local logic, but
  keep that evidence separate from boundary verification.
- Establish expected results and a disconfirming condition from requirements,
  specifications, invariants or independently verified facts before judging the
  run. Do not copy the implementation's current output into expected values or
  use a model's plausible guess as the oracle. Exercise a relevant failure path
  that would expose incorrect behavior; do not weaken assertions to obtain green.
- Match the claimed engine, version or platform. A different real target verifies
  only that target: SQLite results do not establish PostgreSQL behavior. If the
  required target is unavailable, report that coverage as UNVERIFIED.
- Apply this selection policy to new or changed checks. Preserve existing suites
  and report their actual coverage limits; do not delete, weaken or relabel them.
  Keep execution within existing authority, data and resource bounds, clean up
  owned state, and do not assume a local machine or test database is disposable.
  Missing real resources do not authorize installs, safety bypasses or a simulated
  pass.

## Optional test-first loop

Use a failing check first when it clarifies the contract or guards a regression.
Observe the intended failure, then implement the smallest correct change. Adjust
structure as needed for that authorized behavior, keeping checks intact; once
behavior is locked, structural findings inside the task footprint are mandatory
cleanup while optional refinements require explicit approval. Test-first is not
mandatory for documentation, trivial edits or exploratory research.

## Optional clean-room verification

Use independent fresh contexts when blindness materially strengthens evidence.
Give implementers only the approved specification and permitted sources, not
hidden tests; give verifiers the acceptance contract and authorized check surface.
Specify allowed commands, diagnostics, actions and resource limits. An interface
or specification mismatch returns to the primary instead of an unchanged retry
loop. Claim blindness only when context/source access can actually be verified;
otherwise label the independence limit. Missing runtime capability means
UNVERIFIED, not a simulated pass or permission to install/bypass controls.

## Observable feedback loops

Use when the work produces output the agent can inspect, or when a long run must
show it is still making progress. This complements direct execution; it does not
replace the acceptance contract.

1. **Declare the observable and the checker before iterating.** "The doorway is
   passable", "the gear meshes", "the suite passes" beat "looks good". If no
   checker exists, write the smallest one first.
2. **Get a runnable baseline early.** Prefer the smallest artifact that produces
   real output over a larger unfinished design; expand in stages once it runs.
3. **Share the observation channel.** Feed the agent what a human would use:
   screenshots, multi-angle renders, logs, test output, measurements, audio. Pair
   each artifact with exact location or movement notes, not vague praise.
4. **Change one thing, then re-observe.** Record what was tried and what changed;
   do not stack speculative fixes on an uninspected result.
5. **Add invariants for what eyes miss.** Unit scale, bounds and colliders,
   front/back alignment, pixel or geometry diffs, resource limits.
6. **Protect the source of truth.** Checkpoint before batch or destructive tool
   runs; keep one writer per file; reconcile partial edits before retrying.
7. **Separate self-report from proof.** "The model says it is done" is a
   hypothesis. Accept only the checker's observed result; mark a missing check
   UNVERIFIED.

Stop after three consecutive attempts without progress, or when the budget is
spent; return what is known and the next discriminating check.
