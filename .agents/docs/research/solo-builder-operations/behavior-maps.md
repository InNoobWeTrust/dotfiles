# Behavior maps as a working agreement

For a solo builder and a coding agent, the useful question is not “Is there a diagram?” It is **“Can I see which decision is mine, what changes if I answer differently, and how we will know the code honors my answer?”** This is a research proposal for using existing module READMEs and test maps, not a new repository policy.

## What practitioners do differently

| Practitioner and source | Practice worth borrowing | Limit on transfer |
|---|---|---|
| Matt Wynne, Cucumber project lead, [Introducing Example Mapping](https://cucumber.io/blog/bdd/example-mapping-introduction/) | In discovery, separate the story, known rules, illustrative examples, and unanswered questions. Many questions suggest missing context; many rules may mean the story needs splitting. Some obvious rules need no example. | A conversation aid, not a requirement to automate every example. For an agent, an unanswered question must not silently move into the rules column. |
| Adam Dymitruk, [Event Modeling](https://eventmodeling.org/posts/what-is-event-modeling/) | In his worked hotel example, follow one guest’s booking across screens, commands, facts and the resulting availability view. Use Given/When/Then locally to explain when a command succeeds or what the calendar should show. | A timeline tells **one story** well; it does not enumerate all possible futures. Borrow the technique without adopting event sourcing or its storage architecture. |
| Simon Brown, [C4 diagram levels](https://c4model.com/diagrams) and [dynamic diagrams](https://c4model.com/diagrams/dynamic) | Choose zoom by audience and question. A static view places responsibilities; a dynamic view explains a particular collaboration. Brown advises using only levels that add value and using dynamic diagrams sparingly. | C4 is primarily a structural model. It tells you where to look, not whether cancelling a reservation should issue a refund. |
| David Parnas, [On the Criteria To Be Used in Decomposing Systems into Modules](https://www.cs.tufts.edu/~nr/cs257/archive/david-parnas/criteria.pdf) | His keyword-index example contrasts modules based on processing stages with modules hiding changeable design decisions. Both can deliver the same external behavior; changing a representation affects them differently. | **Do not convert every box in a flowchart into a source directory.** A journey can cross modules; a single module can own several transitions. Organize by responsibility, then link the views. |
| Michael Nygard, [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) | Small, repository-local records preserve *why*. Proposed, accepted and superseded are different states; reversing a significant choice does not erase its history. | Reserve a separate decision record for consequential choices. An ordinary transition can link directly to its agreed requirement; it need not spawn another document. |
| Martin Fowler, [Specification by Example](https://martinfowler.com/bliki/SpecificationByExample.html) | Examples are easier to discuss than general predicates, but several examples can fit different underlying rules. Use them as a cross-check, not the sole specification. | A passing BDD scenario is evidence about that example. It is neither proof of a general invariant nor evidence that the builder wanted the rule. |

These sources are practitioner reports, design arguments and worked examples, not controlled trials of human–agent collaboration. The [Grok Bot account](grok-team-working-process.md) contributes a concrete agent-team comparison: Tan describes looking at a statechart from the user's perspective and at artifacts from the running product. The [QMD case](../../skills-and-rules/formal-verification.md) shows a different use of a model: checking an already-stated invariant against possible interleavings. Do not conflate the two or attribute this proposed workflow to Shopify.

## How to use the documents during work

1. **Orient at the parent.** The project or feature README names the actor, the outcome and the modules that own the relevant decisions. Link down; don't redraw the same diagram at three scales. A useful child README answers a question the parent deliberately leaves out. Don't create a child merely to satisfy a depth quota.
2. **Bring back the changed branch before building it.** The agent finds the original requirement and sketches only the affected behavior. Mark what is already agreed and what is proposed. Use a statechart when prior state changes the outcome; a decision table when combinations of conditions matter; an event sequence when order across actors matters. For a simple invariant, one sentence may be clearer than any of these.
3. **Reverse-interview using a distinguishing example.** Don't ask “Does this diagram look right?” Show an input for which two plausible interpretations produce *different visible results*. The builder selects the rule or defers it. Stop that branch there if unsettled; no implementing it provisionally, no writing expected results that make the choice for the builder. If the decision is already sourced, do not ask again.
4. **Implement behind the agreed behavior.** Link the accepted branch to its source owner and the existing test-map leaf. Reuse coverage; retain a BDD scenario only under the existing retention criteria. State the observable result in domain terms, not framework calls. BDD here means agreement by concrete example, not a requirement for Gherkin, step definitions or another toolchain.
5. **Return a comparison, not a documentation dump.** Show the changed branch, the outcome the code actually produced, and any unverified part. A behavior change updates the owning README and affected evidence together; a refactor preserving the contract need not redraw it. A move may need only a locator update. A disagreement between observed code and accepted behavior is something to investigate, not permission to regenerate the diagram from code and call it correct.

## Worked handoff: a booking with a pending payment

*Illustrative, not a proposed product requirement.* At the product level, the README need only show **request a room → receive a booking decision**. At the reservation level, the question is **what may the guest rely on while payment is pending?**

```text
Requested ── payment confirmed ──▶ Booked
Requested ── payment declined  ──▶ Not booked
Requested ── payment pending   ──▶ OPEN: hold the room, or leave it available?
```

The agent's useful question: **“There is one room left. Ana's payment is pending when Ben tries to book. Can Ben still book it?”** This is small enough for the builder to answer but consequential enough to change inventory behavior. Suppose the answer is *hold the room*. The owning README records that answer and its source; the inventory module owns availability, not the payment adapter. The pending branch now points to `Held`, not an invented timeout or refund policy. If hold duration becomes relevant, it is a separate unresolved decision.

A discriminating example is: **Given** one room held for Ana while payment is pending, **when** Ben checks availability, **then** that room is not offered. Link an existing check if it covers this. Don't add tests asserting a lock type, repository call count, or database schema. Those details could change while the exact agreed behavior remains intact. Nor does this one example prove correct handling of every concurrent booking; that is a separate claim requiring a sourced invariant and different evidence.

**Contrast: changing how the module stores reservations**, with the same public behavior and evidence, does not warrant another diagram, interview or retained test. **Contrast: switching from disposable storage to the builder's live database** is an authorization change, not a transition inside the booking model. An accepted diagram grants no access to that target.

## A small pilot, not a rollout

Try this on **one upcoming feature that already contains a real ambiguity**, not an inventory of the whole codebase. Have the agent bring the changed README branch and one distinguishing example before implementation. Note whether the builder actually corrected an assumption while it was cheap, how much review and repair time it took, and whether the resulting example reused coverage or added a justified leaf. Compare with one routine change intentionally handled without a diagram update. If the map merely restates code, questions increase without changing decisions, or scenarios multiply, simplify or drop that layer. No pilot was run for this note; the booking example is a desk walkthrough.
