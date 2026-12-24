# Implementing Explicit Execution Flow

Use for concrete implementations involving orchestration, branching, state, or effects. For small linear patches or scripts, prefer the smallest suitable native/stdlib/established capability — research and get human stack approval before design/code; custom orchestration requires evidenced insufficiency plus human exception approval. Do not add a framework for simple work or write a custom scheduler.

## Scope and contract

- **Inputs:** approved behavior/failure contracts, repo conventions, entry point, relevant source, safety/perf constraints.
- **Output:** working code with visible consequential decisions and effects, plus actual check results in handoff. [File navigation](file-navigation.md) gives local orientation, not task evidence.
- **Exclusions:** no mandatory DAG, new runtime, tracing system, diagram, class hierarchy, or adjacent rewrites.
- **Stops:** clarify ambiguous caller-visible behavior; require unchanged human-approved researched stack receipt before design/code (material changes/custom exceptions need reapproval).

## 1. Make the real flow visible

Trace one representative input from entry to result. Expose consequential decisions, external reads/writes, state owners, failure exits, and (for stateful/concurrent work) cancellation, ordering, retry, partial results, and cleanup.

```text
request -> validate input -> evaluate policy -> commit approved change -> return result
invalid input  -> explicit rejection
policy denial  -> rejection without write
commit failure -> propagate/report failure, never fake success
```

Keep transaction ownership and failure contracts inspectable at boundaries. Delegate scheduling/lifecycle to approved APIs; library-free glue/domain code still gets reuse-policy flags and deductions.

## 2. Reduce reader effort, not just line count

- Use explicit statements and named intermediates when nesting/chaining hides domain decisions.
- Keep linear code linear; extract only for a meaningful responsibility, invariant, effect boundary, or substantial algorithm.
- Inline trivial calculations/lookups; prefer existing modules/types over new manager classes, strategy hierarchies, registries, or extension points.
- Separate pure business decisions from I/O edges where practical. For shared state, declare owner and synchronization; never hide writes, retries, or fallbacks inside innocently named helpers.
- Prefer named fields for domain results without renaming approved contracts or adding DTOs to simple scripts.

## 3. Choose the view that answers the inspection question

| Behavior to inspect | Start with | Add machinery only when justified |
|---|---|---|
| Straightforward request / command / algorithm | Explicit orchestration, branches, contracts | Usually no graph runtime |
| Stateful lifecycle, legal transitions, cancellation | States/events and transition logic | Established state-machine tool (e.g., XState) |
| Concurrent streaming components | Component boundaries, channels, bounded buffers, termination | FBP runtime if communication/scheduling model needed |
| Agent routing, loops, checkpoint/resume | Routers, state updates, explicit effect boundaries | LangGraph-style runtime for persistent graph execution |
| Analytical transformations & lineage | Existing SQL/Ibis/Python flow | Dataflow stack selection (Hamilton/dbt) |
| Single execution trace | Existing logs, receipts, local traces | Extra instrumentation only for a concrete gap |

Inspection views operate inside an already human-approved stack. A DAG is acyclic (may have conditionals/repeats); do not disguise stateful loops as a DAG or hide conditions in opaque nodes. Static maps and a few traces never prove all paths. Inspect retry/resume idempotency (checkpoints alone ≠ exactly-once) and streaming backpressure/bounds/ordering/termination. Keep traces local; never collect sensitive payloads without authorization. Use [testing.md](testing.md) for verification.

## 4. Lifecycle, cleanup and streaming boundaries

Skip for linear code with no acquired resources or dynamic dependencies. Source-derived patterns (do not require adopting Cordis or an FBP runtime).

- **Effect teardown ordering:** Do not assume global LIFO across separate registration contexts. Within one Cordis effect block disposers run in reverse order; across separate top-level registrations teardown may run concurrently (Cordis 4.0.0-rc.12 / arXiv 2608.25512 §5.1.3). Make cross-effect sequence explicit via sequenced awaits or dependencies.
- **Dependency init/stop:** Init providers before consumers; stop consumers before providers; define dependency-loss behavior explicitly.
- **Reversibility contracts:** A state location is tracked only if the component can both modify it exclusively **and** restore its prior state. Classify each effect:
  - *Reversible acquisition* (open/close, register/deregister): explicit authored inverse (verify it actually releases the resource).
  - *Irreversible emission* (sent message, published event, external write): not automatically retractable on unload. Withhold until state persists or define explicit compensation.
  - *Compensation*: restores business equivalence, not necessarily original state; establish equivalence explicitly.
  - Separate the handle from what it sends: closing a descriptor does not retract bytes already written.
  - Reloads do not preserve arbitrary local memory; nominal service names across reload do not prove compatibility.
- **Bounded buffer contracts:** Bounded queues give flow control, not deadlock freedom. Specify EOS/completion, cancellation/abort, error propagation, drain behavior, and ordering. Check **count-before-records deadlock** (consumer waits for count emitted only after all records; full buffer deadlocks both). Feedback loops and split/recombine topologies need explicit packet-count/order reasoning.

## 5. Stage handoffs and signaling

### 5a. Payload references and manifest persistence

Pass a **descriptor** (stable ID, immutable URI/path, digest/version, schema, count, status) when payloads are large, reused downstream, persistent, sensitive, or fanned out; pass values directly when small, transient, single-consumer, and not needed for resume. When descriptor inventories grow large, persist the manifest to durable storage and pass a single manifest descriptor rather than serializing large lists in flow parameters. Descriptors require: durable producer publication before emission, consumer digest/identity validation, retention/cleanup ownership, and visible failure on dangling refs.

### 5b. Notification and event contracts

Before adding events, callbacks, pub/sub, or reactive subscriptions, declare:
1. **Type by purpose:** *state-change notification* (durable record is truth; event carries ID/descriptor), *event sourcing* (stream is truth), or *ephemeral telemetry/progress* (no commit table).
2. **Commit before notify:** withhold state-change events until state commits durably.
3. **Delivery & dedupe:** explicit per-channel semantics (at-least-once + idempotent consumers by event ID vs. at-most-once / drop-on-lag for telemetry).
4. **Ordering scope:** per-unit, per-key, or unordered.
5. **Backpressure & failure:** explicit block, coalesce, or drop policy; pair blocking with cancellation and progress monitoring.
6. **Loss recovery:** loss-intolerant consumers must reconcile/re-list from durable state after missed/out-of-order events.
7. **Signaling channel:** declared channels for cancellation, termination, error.
8. **Lifecycle owner:** single owner for subscription lifetime and unsubscribe cleanup.

Use direct callbacks or bounded queues for single-producer progress; external brokers only when decoupled lifecycles/independent consumers/cross-process routing require them inside the approved stack.

## Anti-patterns

| Shortcut | Problem | Prefer |
|---|---|---|
| One-liner compression | Hides decisions & intermediates | Explicit statements, domain names |
| Node/helper per operation | Wiring exceeds logic | Meaningful boundaries; inline trivial work |
| Huge opaque functions behind 3 nodes | Small picture ≠ inspectable internals | Readable stages & visible decisions |
| Manager/strategy for every mutation | Unnecessary indirection | Owned local state (supervisors for active failure domains are valid) |
| Happy-path-only diagram | Hides failures & ordering | Show consequential failures/state/ownership |
| Traces as complete proof | Only observed paths covered | Label unverified paths; keep tests/review |

## Sources

- [Classic FBP](https://jpaulm.github.io/fbp/concepts.html) · [FBP deadlock](https://www.jpaulmorrison.com/fbp/deadlock.shtml) · [Boundaries](https://www.destroyallsoftware.com/talks/boundaries)
- [XState](https://stately.ai/docs) · [LangGraph API](https://docs.langchain.com/oss/python/langgraph/graph-api) · [Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- [OpenTelemetry sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/) · [Cordis (arXiv 2608.25512)](https://arxiv.org/abs/2608.25512)
