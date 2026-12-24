# Product Change Artifacts and Sync

Supporting reference for [Phased delivery](phased-delivery.md#product-change-planning).

## File by product purpose

Use the project's existing owner for each document (paths below are examples relative to project root, not a tree to scaffold). Keep names and headings about the product, not the editing tool.

For a new product, maintain FRD, SRS, and user stories alongside roadmap, capability specs, changes, decisions, and delivery board (in small projects, FRD and SRS may be two sections of one file). Keep each rule in one place and link to it.

Customer-facing materials (BRD, wireframes/prototype, meeting minutes, any combination, or none) are chosen once at project kickoff and recorded in the project brief—never re-asked per feature or generated unselected. Write minutes only for meetings that occurred.

| Document | Example | What belongs here |
|---|---|---|
| FRD | `docs/product/requirements.md` (FRD) | User goals, workflows, use cases; link accepted rule and capability scenario. |
| SRS | `docs/product/requirements.md` (SRS) | Release obligations (behavior, interfaces, data, perf, security); link reviewed definition and product test. |
| User story | Capability spec or change proposal | Who needs it, what, why, observable acceptance criteria; reuse existing scenarios. |
| Roadmap | `docs/product/roadmap.md` | Fenced Mermaid `timeline` (`ID : short user outcome`); active milestone has observable exit condition; later milestones outcome-level. |
| Capability spec | `docs/product/capabilities/exports.md` | Current accepted behavior and scenarios; failing code does not redefine the promise. |
| Change proposal | `docs/product/changes/C17-cancel-export.md` | Why, baseline revision, delta (`ADDED`/`MODIFIED`/`REMOVED`/`RENAMED`), non-goals, decision, formal revision ref. |
| Delivery board | `docs/product/board.md` | Fenced Mermaid `kanban` with one card per change ID, linked to its proposal; move only on real events. |

Example requirement delta:

```markdown
## ADDED Requirements
### Requirement: Cancel a queued export
The service SHALL NOT publish a download after it confirms cancellation.

#### Scenario: The export worker retries
- **WHEN** the worker retries an export whose cancellation was confirmed
- **THEN** no download becomes available
```

Product board answers "what is happening to C17?"; session board tracks agent assignments and requests. Never copy retries, transcripts, or private approval records into product docs.

## Deliver, adapt, and sync

- **Build against the agreement:** dispatch names unit, shared entry/revision, permitted effects, exclusions, and required check. Builder and reviewer open that entry and linked sources. Revalidate authorization on resume. No approval for this unit = no implementation.
- **Defect or internal workaround:** reviewer returns failing case; primary coordinates bounded repair and independent recheck. Alternative mechanisms must preserve promise and approved technical constraints.
- **Changed promise or constraint:** pause only affected work; revise proposal against baseline keeping earlier decision/revision; update formal artifact + scenarios together and rerun distinguishing cases; obtain owner decision on material delta.
- **Verified ≠ accepted:** after owner acceptance and sync authority, product/delivery lead reconciles approved delta into capability spec, FRD/SRS, stories, milestone, card, and formal/glossary pointers. Surface incompatible baseline drift rather than overwriting. Builder never edits the agreement to pass review.
