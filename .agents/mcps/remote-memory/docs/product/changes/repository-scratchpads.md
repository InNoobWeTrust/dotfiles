---
audience: Product owner and maintainers reviewing RM-01
purpose: Record the approved change against the previous three-tool interface
scope: Revision 1 of repository scratchpad resolution
---

# RM-01 — Share a repository scratchpad

**Decision: approved, revision 1.** The product owner designated the current working tree as the approved state. The unit is the addition of `resolve_scratchpad`, including its resolver and stdio scenarios. The comparison point is Git revision `9a92da820ed8`: it offered `resolve_root`, `index` and `search`, but no scratchpad lookup. The addition is in the working tree, not in that base commit.

**Why:** One agent may need to hand another a disposable artifact, such as a diff for review. The recipient needs the same directory, but losing that diff should not affect task recovery. The change adds a cache lookup, not a fifth durable memory scope.

## ADDED Requirements

### Requirement: Share disposable files by repository ID

For one user cache and exact repository ID, the tool SHALL return one absolute scratchpad path and the ID. Lookup is the default; only `create:true` creates missing directories. Repeated creation SHALL preserve existing contents.

#### Scenario: A reviewer opens a diff

- **WHEN** a writer creates the scratchpad for `atlas`, leaves a diff there, and a reviewer looks up `atlas` using the same cache,
- **THEN** the reviewer gets the same path and can read the diff. Looking up a missing ID returns an error, not a new directory or the writer's files.

### Requirement: Refuse unsafe scratchpad paths

Resolution SHALL enforce the [location, ownership, permissions and exact-ID rules](../capabilities/project-scratchpads.md) before returning a path.

#### Scenario: A name resolves to the wrong place

- **WHEN** a managed directory is a symlink, or a filesystem would map the requested ID to an existing directory of different case,
- **THEN** the tool returns an error instead of returning that directory, including for `create:true`.

**Unchanged:** The three existing tools keep their [durable-memory and retrieval contract](../capabilities/memory-and-search.md). There is no promise of cache retention, promotion to memory, cross-host transfer or cleanup by the server.

[Canonical scratchpad spec](../capabilities/project-scratchpads.md) · [Settled decisions](../decisions.md) · [Milestone and verification](../roadmap.md) · [Delivery board](../board.md)
