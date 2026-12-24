# Editframe Tooling Reference

Setup/workflow for Editframe dev server, API/CLI, scaffolding, editor GUI, and webhooks. Sources (MIT · editframe): [dev-server](https://editframe.com/skills/dev-server.md), [editframe-api](https://editframe.com/skills/editframe-api.md), [editframe-create](https://editframe.com/skills/editframe-create.md), [editor-gui](https://editframe.com/skills/editor-gui.md), [webhooks](https://editframe.com/skills/webhooks.md).

## Core Tools

- **Scaffolding:** `npm create @editframe` (project template + deps + tooling).
- **Dev Server:** Vite plugin, Next.js plugin, or standalone `dev-server` package — on-demand local transcoding, local asset serving, URL signing (no cloud needed).
- **API / CLI:** JS/TS SDK + CLI to create renders, upload/process media & captions, transcribe audio (WhisperX, `ef-captions`-compatible), sign playback URLs. Commands: `editframe render` (server-side render), `editframe transcribe` (audio transcription).
- **Editor GUI:** timeline, scrubber, canvas, preview, playback/volume/mute, fullscreen, PiP, resolution picker, trim handle, hierarchy panel. In-app export: `ef-workbench.exportVideo()` (clone → render → dispose).
- **Webhooks:** configure endpoint → verify HMAC signatures → handle status payloads (render complete, file processing).

## Workflows

- **Local dev:** `npm create @editframe && npm install && npm run dev` → preview in browser.
- **Cloud render:** upload assets → create render job via API → receive webhook → sign URL for playback.

## Package Entry Points

| Import | Env | Contains |
|---|---|---|
| `@editframe/elements` | Browser | Custom elements, canvas/WebCodecs |
| `@editframe/elements/server` | Node/SSR/Browser | Types + `getRenderInfo()` (browser runtime) |
| `@editframe/elements/gui` | Browser | Editor GUI elements |
| `@editframe/elements/styles.css`, `/theme.css` | Browser | Base + theme CSS |
| `@editframe/react` | Browser | Composition + GUI + hooks |
| `@editframe/react/server` | Node/SSR/Browser | Composition components only |
| `@editframe/react/r3f` | Browser | `CompositionCanvas`, `OffscreenCompositionCanvas`, `useCompositionTime` |

## React Hooks & Config

- `useTimingInfo()` — `{ ownCurrentTime, duration, percentComplete }` for Timegroup ref
- `useMediaInfo(ref)` — `{ readyState, duration, currentTime, paused }` for Video/Audio
- `usePanZoomTransform(ref)` — PanZoom state/helpers
- `useRenderData<T>()` — reads `window.EF_RENDER_DATA`
- `usePlayback(target)` — play, pause, seek, volume state
- `ef-configuration` / `<Configuration>` (opt-in prod only; skip for local-only files): `api-host`/`apiHost`, `signing-url`/`signingURL`, `image-proxy`/`imageProxy` (`"auto"` | `"none"`).

See also: `editframe-composition.md`, `editframe-motion-design.md`, `editframe-brand-video.md`.
