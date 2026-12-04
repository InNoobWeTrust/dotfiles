---
audience: Maintainers of the remote-memory filesystem resolvers
purpose: Trace a validated identity or target to its local directory
scope: Durable scope roots, project scratchpads and retrieval paths
---

# Durable memory and project scratchpads

The MCP handlers pass validated identifiers to these resolvers and return the resulting
absolute paths to callers. Use the package reference for environment settings and example
tool calls. [Tools](../../README.md#tools)

| When changing | Follow the filesystem operation |
| --- | --- |
| Durable memory | `configuredBase` selects the data root. `BaseResolver.resolve` canonicalizes it. `resolveScope` locates the scope and checks its identity against `.scope.md`. [scope.ts](scope.ts) |
| Project scratch | `resolveScratchpad` selects the cache root and checks each managed directory. The stored leaf name must match the validated `repo_id` exactly. [scratchpad.ts](scratchpad.ts) |
| Retrieval paths | `resolveMemorySubdirectory` confines a search to an existing scope subtree. `resolveDirectoryTarget` canonicalizes a custom root and checks any exact files supplied by the caller. [scope.ts](scope.ts) |

Only explicit creation may make a missing scope or scratchpad. A custom memory mount must
already exist. A metadata mismatch fails the durable lookup. For scratch, the cache directory
must belong to the process user and exclude group and other write access. Each managed
component below it must be an owned directory with mode 0700. Reuse preserves its contents.

The stdio suite covers durable metadata, containment and explicit targets. Its scratchpad
cases cover concurrent creation, exact ID matching and unsafe locations.
[Resolver and retrieval tests](../../tests/e2e.ts) · [Scratchpad tests](../../tests/scratchpad.ts)
