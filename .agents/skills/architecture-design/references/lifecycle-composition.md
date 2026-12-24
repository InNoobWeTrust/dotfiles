# Lifecycle and Composition Patterns

Load for plugin lifetimes, dynamic dependencies, cleanup/rollback claims, or concurrent streaming. Skip for linear code with no acquired resources or dynamic deps.

Source-derived from arXiv 2608.25512 v1 and Cordis `fiber.ts` (4.0.0-rc.12, unstable; DSH fork differs). Neither Cordis nor FBP is required; runtime behavior unverified here.

## 1. Two Axes & Dependency Ordering

- **Spatial (dependency availability):** activate when requirements satisfied; deactivate before they cease.
- **Temporal (effect lifetime):** release tracked effects (listeners, timers, handles) on exit.
- **Init providers before consumers; stop consumers before providers.** Define dependency-loss behavior explicitly; silence is not a contract.

## 2. Cleanup Ordering Scope

Do **not** assume global LIFO across separate registrations:
- Within **one** effect registration block (Cordis): disposers run in reverse sequential order.
- Across **separate** top-level registrations: teardown may start concurrently.
If cross-effect order matters, enforce it explicitly (sequenced awaits or explicit dependency). Verify your actual framework's API.

## 3. Reversibility Boundary

A state location is tracked only when the component can modify it exclusively **and** restore its prior state (paper §6.1). Classify every effect before claiming cleanup/rollback:

| Class | Reversal | Example |
|---|---|---|
| Reversible acquisition | Explicit authored inverse (verify it actually releases resource) | Open FD → close |
| Irreversible emission | Cannot be automatically retracted once sent | Email, event, external API write |
| Compensation | Restores business equivalence, not original state | Refund / compensating tx |

Separate acquisition from emission: closing a handle does not retract bytes already written. Withhold emissions until state persists, or define explicit compensation. Reloads do not preserve arbitrary local memory; nominal service keys across reloads do not prove behavioral compatibility.

## 4. Guarantee Limits

- **Lifecycle confluence ≠ deterministic agent/LLM output** or exactly-once effects.
- **Context/dependency controls ≠ code sandbox** against hostile code.
- **Matching service names ≠ behavioral compatibility.**
- **Bounded queues ≠ no deadlock.**

## 5. Streaming / FBP Vocabulary & Deadlock Check

Useful concepts (no runtime required): **process instance** (autonomous component), **port** (typed connection), **information packet (IP)** (ownership transfers), **connection** (external bounded buffer), **backpressure** (producer blocks on full buffer), **subnetwork**. A task DAG is not automatically FBP; FBP does not prohibit side effects.

Define bounded-buffer contracts: EOS/completion, cancel/abort, error propagation, drain behavior, ordering. Check **count-before-records deadlock**: consumer waits for a count emitted only after all records; full buffer deadlocks both sides. Feedback loops and split/recombine need explicit packet-count/order reasoning.

## 6. Disconfirming Desk Checks

- Unloading a plugin after sending an email does not unsend it.
- Two separate fiber effects may begin cleanup concurrently.
- Count-before-records deadlocks despite bounded channels.
- Equal service names do not establish behavioral compatibility.
- Equivalent lifecycle configs do not guarantee identical LLM output.

Sources: [arXiv 2608.25512](https://arxiv.org/abs/2608.25512) · [Cordis `fiber.ts`](https://github.com/cordiverse/cordis/blob/main/packages/core/src/fiber.ts) · [FBP concepts](https://jpaulm.github.io/fbp/concepts.html) · [FBP deadlock](https://www.jpaulmorrison.com/fbp/deadlock.shtml)
