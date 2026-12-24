# Editframe Composition Reference

Editframe API (`@editframe/elements`, `@editframe/react`) for HTML/React video compositions rendered via browser, CLI, or cloud. Source: [editframe.com/skills/composition.md](https://editframe.com/skills/composition.md) · MIT · editframe.

## Core Model

Every element is temporal (`duration`, `ownCurrentTime`). Only the root accepts direct `currentTime` writes.

| Mode | Duration | Children |
|---|---|---|
| `fixed` | `duration` attribute | Parallel at `offset` |
| `sequence` | Sum minus `overlap` | Back-to-back; active visible |
| `contain` (default) | Furthest `offset + duration` | Parallel at `offset` |
| `fit` | Nearest ancestor's duration | Parallel at `offset` |

Media-driven → `contain`; editorial → `fixed duration="..."`; inherited → `fit`.

- **Transitions:** `overlap` sets `--ef-transition-duration` and `--ef-transition-out-start` (drive via WAAPI/CSS).
- **Vars:** `--ef-duration`, `--ef-progress` (0–1); `ef-text` adds `--ef-index`, `--ef-word-index`, `--ef-stagger-offset`, `--ef-seed`.
- **Scripting:** **Never use `requestAnimationFrame`** (throttled in headless/background tabs). Use `initializer = (tg) => {}` and `addFrameTask(({ ownCurrentTime, currentTime, duration, percentComplete, element }) => {})` (React: `initializer`/`onFrame`).

## Elements & Attributes

- `ef-video` / `<Video>`, `ef-audio` / `<Audio>`: `src`, `file-id` (overrides `src`), `sourcein`/`sourceout`, `trimstart`/`trimend`, `volume` (0–1, not dB), `mute`.
- `ef-image` / `<Image>`, `ef-captions` / `<Captions>`, `ef-waveform` / `<Waveform>`, `ef-surface` / `<Surface>`, `ef-motionblur` / `<Motionblur>`, `ef-pan-zoom` / `<PanZoom>`.
- `ef-text` / `<Text>`: `split` (`line`/`word`/`char`), `stagger`, `motion-blur`.
- `ef-timegroup`: `mode`, `duration`, `overlap`, `offset`.

## Rendering & Best Practices

- **Paths:** `renderTimegroupToVideo(tg, opts)` (browser WebCodecs), `editframe render` (CLI/cloud `window.EF_RENDER`), `ef-workbench.exportVideo()`. React exports require `<TimelineRoot>`.
- **Hierarchy:** `Timegroup(contain)` root → `Timegroup(sequence)` beats (`fixed`) + ambient overlays + sibling `<Audio>` bed (never child of `sequence`, or it doubles render length; set explicit `duration` or wrap in `fit`).
- **CSS first:** `@keyframes` → `animation-delay` stagger → ambient infinite `@keyframes` → transition-var morphs → small per-frame `addFrameTask`.
- **React entries:** `@editframe/react`, `@editframe/react/server`, `@editframe/react/r3f`, `@editframe/elements`, `@editframe/elements/server`.

```bash
npm install && npm run render
ffprobe output/demo.mp4
ffmpeg -i output/demo.mp4 -af volumedetect -f null -
```
Code that never rendered is not done. See also: `editframe-motion-design.md`, `editframe-brand-video.md`, `editframe-tooling.md`.
