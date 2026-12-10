---
audience: Product owner and maintainers choosing storage or retrieval behavior
purpose: Identify settled choices and their consequences
scope: Storage lifetimes, identity checks, file ownership and search freshness
---

# Remote memory: settled decisions

These choices describe the approved package working tree. They distinguish constraints a change must preserve from details maintainers can vary.

## Where does a file belong?

| If the file is… | Put it here | Consequence |
| --- | --- | --- |
| Formal vocabulary, asserted facts and guardrails for a project | Its project or subproject `docs/` | A directory target can read the maintained formal files in place. |
| Reusable project working knowledge intended to travel in Git | `<git-root>/.agents/memories` | Read it directly from the checkout; it is not an external scope. |
| A project spec the project elects to keep outside Git | The `repository` memory scope | Reuse the repository ID; there is no separate spec scope. |
| A resumable task plan or checkpoint | The `task` memory scope | Both repository and task ID identify the recovery record. |
| A disposable diff, draft or intermediate result for peers | The [project scratchpad](capabilities/project-scratchpads.md) | Peers using the same user cache and exact ID can reuse it. Eviction must not lose the only recovery copy. |

## What does a resolver own?

**Return a path; let the caller own the contents.** `resolve_root` creates and verifies scope identity metadata; `resolve_scratchpad` locates a directory in a separate cache namespace. Neither is a file-management or synchronization API. Callers must share a filesystem namespace or arrange a mount to use each other's paths. An ID selects a location; it is not an access credential.

**Do not silently substitute a location.** A missing custom `MEMORY_ROOT` is an error, not an invitation to create a replacement store. A scratchpad request likewise refuses an unsafe managed directory or a differently spelled ID rather than returning the wrong files. This trades automatic recovery for a visible failure the caller can act on.

## What does retrieval promise?

**Read one explicit target afresh.** Indexing and searching build an in-memory corpus per call. A direct edit is visible to the next call without a background indexer; the caller pays the cost of rebuilding within the [documented limits](../../README.md#environment-and-safety). A verified memory scope and an explicitly chosen directory are different targets. Directory mode searches files the **server process** can read. It neither verifies scope identity nor checks whether the caller is authorized to read those files.

[Memory and search spec](capabilities/memory-and-search.md) · [RM-01: why scratch is separate](changes/repository-scratchpads.md) · [Resolver and storage reference](../../src/scopes/README.md)

Graph operations use that same explicit scope or directory. Callers name every input and select an inference mode. [Formal retrieval and validation](changes/context-graphs.md)
