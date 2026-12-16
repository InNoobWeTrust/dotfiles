# Compaction and Step Recall

Load this only when Recall or Consolidate needs more than a plain file lookup.

## Part 1 — Context compaction

Use compaction when the active context is long, repetitive, or starting to rot.

### Trigger signals

- More than ~5 meaningful tool turns on one thread
- Re-reading the same files or logs without new insight
- Competing candidate fixes are starting to blur together
- You need to hand work across sessions or subagents

### Compaction output

Produce a compact state block with exactly these sections:

```markdown
## Goal
## Confirmed Facts
## Decisions
## Open Risks
## Next Best Step
## Evidence Pointers
```

Rules:

1. Keep only durable facts, not raw transcript.
2. Preserve file paths, commands, and error fingerprints.
3. Separate **confirmed facts** from guesses.
4. Name unresolved forks explicitly instead of merging them into mush.
5. Resume from the evidence pointers in the compact state block. For project work, open the current scoped spec, change or study note, verify the authorized unit and revision, and read the affected linked files before continuing. Update stale pointers and surface superseded or inaccessible sources.
6. The compact state must have a durable home: append it to the active short-term entry under a `## Compact State` section; or append it to the resolved task-role working entry (`TASK_DIR/roles/<role-id>.md`) when the work belongs to a specific role within a task — do not create a duplicate flat short-term file when such an entry already serves as the working record; or include it verbatim in a handoff artifact saved to short-term memory.
7. The saved handoff artifact lives in `short-term/<created-stamp>--<branch-slug>--<topic-slug>.md` or in an existing task-role entry (`TASK_DIR/roles/<role-id>.md`). Either way, include at least: topic, updated timestamp, the compact state block, and the intended recipient/session if one exists.
8. If neither write target exists yet, stop and create/choose one before claiming compaction is complete.

## Part 2 — Step-level similar-trace recall

Sometimes the right recall question is not "same topic?" but "have we seen this kind of step before?"

### Good similar-trace queries

- "Have we seen a verifier fail because the toolchain was missing?"
- "Have we already had a branch drift / stale diff problem like this?"
- "What prior session had the same kind of auth-edge-case blocker?"

### Search template

When a similar-trace query is requested, search memory using 3 buckets:

1. **Step shape** — what operation is being attempted? (review, refactor, migration, verifier repair, dispatch, consolidation)
2. **Failure / blocker shape** — what went wrong? (missing tool, stale context, oscillation, auth ambiguity, path confusion)
3. **Recovery shape** — how was it resolved? (narrow scope, add checkpoint, regenerate state, ask user, split work)

Concrete search boundary:

- Search active repo-local `short-term/*.md` first
- Also search task-role entries at `TASK_DIR/roles/<role-id>.md` when the resolved query relates to a known task or role; `TASK_DIR=MEMORY_DIR` is the selected task root
- Then search `short-term/archive/*.md` if no active match is strong enough
- Then search `long-term/INDEX.md` and follow matching topic/bucket entries
- Normalize the query into 1 token for step shape, 1-3 tokens for blocker shape, and 1-3 tokens for recovery shape
- Score matches as: step-shape match = required, blocker-shape match = +1, recovery-shape match = +1, exact error/command/path overlap = +1
- Return at most 3 best candidates ranked by score desc, then `updated` desc as tiebreaker
- If no candidate matches the step shape plus at least one of blocker/recovery shape, return `NONE FOUND` and do not force analogy

Return results in this format:

```markdown
## Similar Trace Recall
- **Prior entry**: [path]
- **Why it matches**: [step shape + blocker shape]
- **What resolved it**: [recovery pattern]
- **What differs now**: [important mismatch]
- **Reuse recommendation**: [apply / adapt / do not reuse]
```

If nothing matches:

```markdown
## Similar Trace Recall
NONE FOUND
- Searched: [paths / buckets]
- Best next move: [continue current investigation / ask user / compact current thread first]
```

## Operator note

Compaction and similar-trace recall complement each other:

- **Compaction** keeps the current thread coherent.
- **Similar-trace recall** imports a prior pattern without dumping irrelevant history.
