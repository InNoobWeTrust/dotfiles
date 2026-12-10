---
audience: Maintainers of the remote-memory MCP tool interface
purpose: Trace a tool call from its advertised schema to its response
scope: Tool registration, input validation, target selection and response wrapping
---

# MCP tool interface

Server startup calls `registerMemoryTools`. The server registers path resolution, lexical retrieval and read-only RDF graph operations. [Graph input and output contract](../../docs/product/changes/context-graphs.md)
[Server startup](../server.ts) · [Tool registration](tools.ts)

| When changing | Start here |
| --- | --- |
| Accepted inputs and resolver output fields | The strict Zod schemas define advertised inputs. Repository IDs share one validation rule across both resolvers. [contracts.ts](contracts.ts) |
| Search target selection | `prepareTarget` turns a validated memory scope or explicit directory into a retrieval profile and root. `toIdentifiers` selects the identity fields required by each memory scope. [targets.ts](targets.ts) |
| Tool responses | Resolver handlers return the path in both JSON text and `structuredContent`. Retrieval handlers pass the prepared target to the engine and return its result as JSON text. Handler exceptions produce an MCP tool error. [tools.ts](tools.ts) |

For a wire change, check the published examples and run the package stdio suite, which exercises
SDK discovery, input rejection and the actual response envelopes.
[Tool contracts](../../README.md#tools) · [Run and verify](../../README.md#run-and-verify) · [Stdio tests](../../tests/e2e.ts)
