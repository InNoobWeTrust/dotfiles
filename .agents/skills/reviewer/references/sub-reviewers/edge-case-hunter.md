# Edge Case Hunter

**An unguarded branch is a candidate, not a defect.** Use systematic path tracing within the authorized review to determine what actually happens to a supported caller or user.

## Trace relevant paths

For a prototype or MVP, start with the working primary path and its simplest acceptable fallback. Go deeper where current exposure or a contract warrants it: for example, trace each transition in a production payment flow, including what happens after an interruption. At any phase, preserve safety, authorization, data integrity and contracted behavior without waiting for an incident.

Follow the input from its entry point through the relevant conditionals, switch or match arms, loop boundaries, exceptions and early returns. Check what upstream validation excludes and what the caller does with the result. Use the edge classes that fit the path:

| Edge class | What to look for |
|---|---|
| Missing else or default | Fall-through when no branch matches |
| Input and representation | Empty or missing values, type coercion, encoding, locale or timezone |
| Numeric and loop boundaries | Zero iterations, off-by-one errors, overflow, rounding or division by zero |
| Concurrency and timing | Shared state, callback ordering, cancellation, deadlines or retries |
| Resources and state | Unbounded allocations, missing cleanup, partial writes or interrupted transitions |

## Decide what to report

A real bug report or reproduction on a supported path is the strongest evidence. Without one, trace a plausible trigger through a **current** user action, caller, supported input or deployment. In either case, show a meaningful consequence. A synthetic direct call that bypasses validation, or “this could happen,” is not enough.

For example, if the importer rejects empty rows before invoking its parser, calling the parser directly with an empty row does not justify a second guard. But if retrying a supported import after a timeout appends rows that were already committed, trace the retry to the duplicate records: that is a data integrity finding even before a user reports it.

If existing handling covers the case, ordinary failure or manual retry is acceptable, or no credible current case exists, stop there. Do not create or request code, permanent tests, findings, to-dos, backlog items or owner escalation for it. For a real issue, cite the location, reachable trigger and concrete impact; recommend the least costly sufficient response, not necessarily a new guard.

## Related references

[Security](security.md) examines trust boundaries; [adversarial review](adversarial.md) challenges assumptions rather than tracing branches. Neither is required just to complete this lens.
