---
audience: Agents and maintainers using repository scratchpads
purpose: Define how callers share disposable files and when lookup must fail
scope: Cache location and resolver behavior; excludes durable memory and retention
---

# Project scratchpads

Agents working on the same repository can hand each other temporary files without putting them in Git or [durable memory](memory-and-search.md). A scratchpad is a directory in the user's cache. If losing a file would prevent recovery, it does not belong here.

### Requirement: Share disposable files by repository ID

`resolve_scratchpad({repo_id, create?})` takes a caller-selected, nonsecret repository ID, not a checkout path. Use the same stable ID as for repository memory: 1–128 ASCII characters, starting with a letter or digit, followed by letters, digits, dots, underscores or hyphens. No other fields are accepted. Success returns the same `{path, repo_id}` in structured content and as JSON text. Callers read and write their own files at that absolute path.

#### Scenario: Look up without creating

- **WHEN** a caller omits `create` or passes `false` and the scratchpad does not exist,
- **THEN** the tool returns an error and creates no directory.

#### Scenario: Hand a file to another agent

- **WHEN** two callers using the same user cache request `{"repo_id":"atlas","create":true}`, even concurrently,
- **THEN** both receive the same directory. A later lookup or repeated creation preserves a file left there. A different ID does not resolve to that directory.

### Requirement: Refuse unsafe scratchpad paths

The location is `<canonical cache home>/agent-scratch/repos/<repo_id>`. Use an absolute `XDG_CACHE_HOME`; if it is unset, empty or relative, use `$HOME/.cache` and require an absolute `HOME`. Neither `MEMORY_ROOT` nor `XDG_DATA_HOME` selects this path.

The cache home itself may be a symlink: its canonical target must be a directory owned by the process user and not writable by group or others. Each managed directory beneath it must be owned by that user, have permission bits `0700` and not be a symlink. A canonical location inside a Git worktree is refused.

#### Scenario: Reuse is unsafe or ambiguous

- **WHEN** the repository directory has mode `0755`, or a managed path component is a symlink,
- **THEN** the tool returns an error rather than changing the permissions or following the link.
- **WHEN** only `Atlas` exists and a case-insensitive filesystem would return it for `atlas`,
- **THEN** the tool returns an error, even with `create:true`. On a case-sensitive filesystem the two IDs may have separate directories.

[Resolver](../../../src/scopes/scratchpad.ts) · [Wire schema](../../../src/protocol/contracts.ts) · [Stdio scenarios](../../../tests/scratchpad.ts)
