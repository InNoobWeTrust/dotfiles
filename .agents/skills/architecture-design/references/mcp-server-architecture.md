# MCP Server Architecture

Treat an MCP server as a normal server, not a protocol special case. MCP supplies JSON-RPC over stdio/HTTP; it does not replace standard server layering.

## Layer Mapping

| Server concept | MCP realization | Rule |
|---|---|---|
| Bootstrap / transport | stdio/HTTP transport, construction, config, shutdown | Thin, free of tool logic; single lifecycle owner |
| Router | Tool registry (`registerTool`) | One stable registry; static unless dynamic discovery is required |
| Endpoint | One tool handler | One task-shaped action; schema + handler + result contract together |
| Middleware | Validation, auth/capability, session acquisition, error normalization, logging | Cross-cutting logic once; handlers orchestrate, not protocol plumbing |
| Request contract | Input schema (Zod / JSON Schema) | Validate at boundary; caller-facing units; reject unsafe input pre-effect |
| Response contract | Bounded structured result | Stable shape, compact, actionable errors; no leaked transport internals |
| Streaming / async | Notifications, progress, logs | Protocol channels only; keep unary results deterministic and bounded |
| State / sessions | Server-owned pool/manager | Centralize lifecycle, eviction, recovery, sync |
| Reverse requests | Server→client (`applyEdit`, sampling, elicitation) | Refuse/mediate by default; read-only endpoints never mutate via side channel |
| Observability | Logs, stderr, metrics, traces | Out of user-facing results; bounded and redacted |

```mermaid
flowchart LR
    T[Transport / bootstrap] --> R[Router / tool registry]
    R --> M[Middleware]
    M --> E[Endpoint: one tool/file]
    E --> S[Domain services]
    S --> A[Adapters]
```

Dependencies point inward. Endpoints/domain services never import transport or registry internals.

## Layout & Task-Shaped Endpoints

```text
src/server.ts          bootstrap, instructions, shutdown
src/tools/index.ts     router: registers every endpoint
src/tools/<tool>.ts    endpoint: schema, annotations, handler
src/tools/shared.ts    middleware, context, shared response contracts
src/<domain>.ts        services, state, adapters
```

Expose caller tasks (`definition`, `references`, `rename`), not setup ceremony (`discover`, `start`, `events`, `relist`). Small surfaces may stay in one registration module until navigation cost is real.

## Anti-Patterns & Checklist

- **Reject:** monolithic file mixing bootstrap/schemas/middleware/handlers; protocol-shaped endpoints; duplicated session/error plumbing; unnecessary dynamic registration; read-only annotations on mutating tools; unmediated reverse-request side effects; progress/streaming mixed into unary results; unbounded payloads.
- [ ] Each layer named; dependency direction holds; bootstrap free of endpoint logic.
- [ ] Cross-cutting concerns implemented once; contracts explicit, caller-facing, bounded.
- [ ] Streaming/progress and reverse requests governed separately; endpoints testable without real transport.
- [ ] Lifecycle/state centralized, observable, recoverable.
