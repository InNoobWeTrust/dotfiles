---
metadata:
  source-inspected: "2026-10-18"
  source-inspection-note: "Upstream main is mutable; re-check installed versions/signatures at use time."
---

# OpenUI integration

Use with [generative-ui.md](generative-ui.md) for [thesysdev/openui](https://github.com/thesysdev/openui) (streaming component-composition language, not arbitrary generated React). Does not install packages or authorize hosted services.

## Package map

Inspect installed lockfile/types/versions first (`main` may lead npm); preserve existing app stack.

| Capability | Package |
|---|---|
| Server-safe parser, types, prompt generation | `@openuidev/lang-core` |
| React catalog & renderer (`defineComponent`, `createLibrary`, `Renderer`) | `@openuidev/react-lang` |
| Built-in React components / optional chat shell | `@openuidev/react-ui` |
| Custom React chat state/transport | `@openuidev/react-headless` |
| Vue / Svelte / Angular | `@openuidev/{vue,svelte,angular}-lang` |
| LangChain/LangGraph (AG-UI) / no-build | `@openuidev/langchain` / `@openuidev/browser-bundle` |

## Existing-app path

1. **Catalog:** register allowed components w/ typed schemas; keep calculations & permissions in app services.
2. **Server prompt:** export server-safe spec (`generate <library-file> --spec --out <spec-file>` when authorized; never import browser components into server code).
3. **Inference:** call `generateSystemPrompt({ library: librarySpec, promptOptions })` from `@openuidev/lang-core` (trusted instructions in `promptOptions.preamble`; no conflicting Markdown-only instructions).
4. **Transport:** match adapter to actual protocol (OpenAI SSE, AI SDK streams, AG-UI are not interchangeable).
5. **Renderer:** same catalog + required styles + `isStreaming` until close + explicit `onAction` (does not implement server auth).
6. **History:** store original structured output for replay (not DOM text); distinguish cancelled/failed turns.

## Provider boundaries & debug

- **Direct provider** (default, full prompt, app handles validation/fallback) vs. **OpenUI Gateway** (`cloud: true` + server-side Thesys key — optional hosted service, never migrate automatically). Autofix/cloud observability require separate disclosure & approval. Never request/read secrets; omit query/mutation components without an authorized `toolProvider`.
- **Debug/acceptance:** test known-valid, unknown component, malformed/truncated stream, cancelled turn, replay, and invalid action. Check catalog/spec drift, prompt mode, and transport framing first. Missing runtime/browser → return plan + `UNVERIFIED`.
