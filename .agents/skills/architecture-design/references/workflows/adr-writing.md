# ADR Writing

## When

Capturing an architecturally significant decision that is costly or difficult to reverse.

---

## Phase 1 — Decision Framing

```mermaid
flowchart LR
    A["Trigger / Issue"] --> B["Identify Context & Constraints"]
    B --> C["Define Decision Drivers"]
    C --> D["List 2-4 Options"]
```

**Do:**
- Identify the core problem statement and context
- Document key decision drivers (functional requirements, NFRs, team constraints, cost)
- Brainstorm at least 2–4 distinct, realistic options

**Ask:**
- Is this decision architecturally significant (costly to reverse later)?
- What explicit tradeoffs are we accepting?

---

## Phase 2 — Option Analysis & Tradeoffs

Evaluate options against decision drivers:

```mermaid
graph TD
    Drivers["Decision Drivers"] --> Eval{Option Evaluation}
    Eval --> OptA["Option A (Chosen)"]
    Eval --> OptB["Option B (Rejected)"]
    Eval --> OptC["Option C (Rejected)"]
```

| Option | Pros | Cons | Cost | Reversibility |
|---|---|---|---|---|
| Option A | ✅ ... | ❌ ... | Low | High |
| Option B | ✅ ... | ❌ ... | High | Low |

---

## Phase 3 — Drafting & Formatting

Use [the Nygard template](../adr-templates.md#template-a--nygard-minimal) for a quick internal decision or [the MADR template](../adr-templates.md#template-b--madr-detailed) for a major architectural shift. Record title, status, context, rationale, and both positive and negative consequences.

---

## Phase 4 — Review & Commit

Follow the [ADR lifecycle and file conventions](../adr-templates.md#adr-lifecycle). Submit the draft for peer review as a pull request within the approved Git scope. Record acceptance on merge or rejection with rationale, and update the decision index.

---

## Deliverables

- [ ] Decision context and drivers clearly documented (Phase 1)
- [ ] At least 2–4 options evaluated with pros/cons (Phase 2)
- [ ] ADR written using Nygard or MADR template (Phase 3)
- [ ] Negative consequences and explicit trade-offs stated (Phase 3)
- [ ] ADR committed to repository with proper index link (Phase 4)

## Pitfalls

| Temptation | Mitigation |
|---|---|
| Writing ADRs post-facto to justify past hacks | Write ADRs *during* the decision process, before implementation |
| Omitting negative consequences | Every architectural choice has trade-offs — document them honestly |
| Deleting or superseding an ADR | Apply the [history, retention and index conventions](../adr-templates.md#file-conventions). |

## Approvers

Tech Lead, Peer Engineers, Domain Architect.
