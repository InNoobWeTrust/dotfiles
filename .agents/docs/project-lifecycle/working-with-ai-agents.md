# Working with AI Agents as Junior Team Members

### The Junior Engineer Mental Model

When you prompt an AI agent, think of it as delegating to a junior engineer who:

- **Is extremely fast and never gets tired** — but doesn't have judgment
- Needs pointers to the current requirements, domain terms and evidence for the assigned scope
- **Will follow explicit rules mechanically** — but will invent answers to ambiguous questions
- **Can produce 500 lines of code in seconds** — which means 500 lines of technical debt if unguided

This mental model guides everything about how you interact with the AI: how you scope tasks, how you review its output, and how you design the rules that govern it.

### What you get before coding

Describe the behavior in your own words. For example, “Remember which columns I hide in each workspace.” The agent finds the governing files, records the proposed change and identifies a case you can audit, such as opening a second workspace. If the original request leaves the expected result there open, the agent brings you that question.

Before coding, you get links to the owning change or capability section, its revision and decision status, and the relevant domain files and checks. The change or study note is the entry point. It links the scoped glossary, ontology, facts and guardrails at the sections or identifiers the request uses. Current sources can be reused as written.

For example, a builder can receive `C17 r2 · docs/product/changes/C17.md#column-visibility`, its allowed write paths and the acceptance case to run. The builder opens the linked files. A reviewer or replacement follows the same entry. If you change the requirement, the agent updates the affected draft and checks there so the next person sees the correction. [Before coding or handoff](../../skills/project-foundation/references/domain-ontology.md#before-coding-or-handoff)

### The Skill System: What It Is and How to Use It

Skills are the AI's training manuals — complete workflows for specific task types. They live in `.agents/skills/` as directories with a `SKILL.md` entry point and optional `references/` for deep-dive content.

**Activating a skill is a binding contract.** Reading a catalog entry, description, or `SKILL.md` body to judge suitability costs nothing. Once the agent explicitly invokes a skill, selects a workflow track, or begins its first workflow action, it commits to that track — every phase, checkpoint, and deliverable in it. It cannot selectively skip steps of an activated workflow. This is enforced by the `rules/skill-use.md` policy.

**Skill routing works like this:**
1. The AI checks `skills/INDEX` to find which skill matches the current task
2. It opens the selected `SKILL.md`, chooses the branch that matches the requested outcome, and follows that branch
3. For complex tasks, it consults `skills/WIRING` for the correct composition pathway

**When to use a skill vs when to skip:**

| Task Type | Load This | Why |
|---|---|---|
| Implement or make an approved code change | `code-craft` | Smallest verified working solution; no upfront SOLID ceremony |
| Assess working code | `reviewer` maintainability route | A separate assessor classifies findings. The implementer handles mandatory cleanup within the locked footprint and obtains approval for optional changes. |
| Debug a bug | `investigation` (diagnosis) | Structured root cause analysis protocol |
| Define product intent or outcomes | `research-discovery` (ideation) | Clarify the goal, including an already-settled direction |
| Resolve technical constraints or trade-offs | `architecture-design` | Technical decisions and optional technical specification |
| Define acceptance behavior, including spec-only examples | `code-craft` | Observable outcomes and evidence without requiring implementation |
| Review code or specs | `reviewer` | Multi-lens review with bias-prevention gate |
| Build CI/CD pipeline | Project-specific CI/CD skill | Infrastructure templates and conventions |
| Write E2E tests | Project-specific testing skill | Page object models and data seeding patterns |
| Design UI | `ui-ux` | Design system compliance, accessibility |
| Brainstorm | `research-discovery` (ideation) | Structured creative ideation |

**When to use NO skill:** Formatting fixes, renaming variables, config value changes, typo corrections. The skill system is for non-trivial work — don't load a 500-line workflow for a one-line edit.

### Skill Composition

For complex tasks, the AI combines multiple skills in sequence. The canonical pathways are defined in `skills/WIRING`:

```
Debugging a bug:
1. investigation           → Diagnose the cause, tracing unfamiliar code when needed
2. code-craft              → Disciplined fix implementation
3. reviewer                → Verify the fix addressed the root cause

Implementing a new feature:
1. working-principles      → Clarify consequential unknowns using references/planning.md
2. investigation           → Use code exploration to map target views and backend domains
3. code-craft              → Disciplined implementation
4. reviewer                → Post-implementation review
```

Use `research-discovery` (ideation) for product intent, `architecture-design` for technical constraints, and `code-craft` for acceptance behavior. Use `ui-ux` for journeys and `technical-communication` (documentation) for presentation when needed; a PRD → TRD → BDD chain is not required.

### The Clarification Interview (Reverse Interview)

Before the AI builds anything complex, it should ask YOU questions — not the other way around. This prevents the most common AI failure: building the wrong thing because it filled in ambiguous requirements with assumptions.

The AI is required to probe for:

- **Goal & Boundaries** — What is DEFINITELY out of scope? What does "done" look like?
- **Edge Cases & Failure Modes** — What happens when data is missing? When the network fails? When the user does something unexpected?
- **Dependencies** — What existing modules, APIs, or services does this connect to?
- **Interface Concept** — From the caller's/user's perspective, what do they see/do?

The AI should ask only unresolved questions whose answers would change the outcome, prioritized by consequence. Use [discovery and planning principles](../../skills/working-principles/references/planning.md); do not repeat settled questions or require a fixed interview count.

**When to skip the interview:** Simple edits (typos, config values, renames), tasks where the specification is already exact and unambiguous, tasks that are purely mechanical.

### Memory: Context Continuity Across Sessions

When a coding session ends and the task will continue later, a scoped **short-term memory entry** can save the current state so the next session resumes without re-explaining everything. Session checkpoints are one kind of short-term entry. A **dream cycle** is a separate, report-first Consolidate procedure: it runs only after an explicit user consolidation request, never merely because a capture occurred, context grew, a limit was approached, or a Git commit is pending.

**What a short-term entry contains (self-contained so the next session can act):**
- Current goal and status
- Key decisions made (and why) — mark `(finalised)` or `(fluid)`
- Files touched (with paths)
- Verification state (what passed, what remains unverified)
- Known blockers
- Next actions (prioritized)
- Open questions for the user

**When to write a short-term entry:**
- The user asks for a checkpoint
- A major milestone completes and continuation is likely
- Context length is getting large (the session will soon lose early context)
- The user signals end of session or device switch

**When to run a dream cycle (Consolidate mode):**
- The user explicitly asks (for example, "consolidate memory" or "dream cycle")
- Accepted-task consolidation still requires that explicit request and a fresh report-only consolidator when delegation is available

Size or age pressure is reported for later human review; it does not authorize automatic consolidation, eviction, or archive. Long-term writes, marker changes, and eviction remain separate approval steps. Corrections are append-only and user-owned.

**Memory location is resolved by scope, not guessed from Git status.** The agent names the mode and selected `MEMORY_DIR` before persistence. Reusable versioned project knowledge may live in `.agents/memories/`; sensitive task, session and coordination state belongs in the selected external scope, never in a silent fallback directory. `~/.agents/memories/` is not a universal fallback. Full routing, frontmatter templates, dream-cycle phases, scoring and approval boundaries live in the [memory-techniques skill](../../skills/memory-techniques/SKILL.md).

**Progressive-disclosure meta-pattern.** The same short-term-leaf ↔ long-term-index shape applies to docs (`docs/README.md` + section indexes → `docs/**/detail-*.md`) and code (module `index.ts` / `__init__.py` / `mod.rs` → individual files). The `memory-techniques` skill's Structure mode applies it to any docs directory or source module on request.

---
