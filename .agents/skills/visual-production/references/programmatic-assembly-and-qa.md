# Programmatic Assembly, Hybrid Compositing & Visual QA

Reference for asset prep/composition (Step 4), rendering (Step 5), and visual QA/thumbnail (Step 6).

## Deterministic Time & 5-Layer Stack

Use generative models for organic textures/cutaways; use deterministic code for text, UI, diagrams, borders, timelines, and subtitles. Drive **all** motion from explicit `t` or `frame / fps` (`window.renderAt(t)`, `useCurrentFrame()`, `--ef-progress`/`addFrameTask`). **Never** use `requestAnimationFrame`, `setInterval`, or `Date.now()`. Round durations to frame steps (`30fps`≈33.3ms, `60fps`≈16.7ms); make exits 30–40% shorter than entrances.

1. **Backdrop / Clean Plate** (`backgrounds.json`): subtle drift or slow `zoompan`.
2. **Core Subject / Diagram / Map:** crisp SVG, georeferenced map, chart, or real UI screen (mobile-legible).
3. **Actors / Sprites / Cursors** (`characters.json`): consistent visual anchors + purposeful easing.
4. **Callout HUD:** year cards, metric badges, zoom circles, arrows, speech bubbles (`<= 5 words`).
5. **Captions & Polish:** active-word safe-zone subtitles, brief transitions (e.g., 0.25s rewind), subtle vignette.

## Hybrid Asset + Code Workflow

1. Extract unique characters/environments into `characters.json` / `backgrounds.json` with explicit **Visual Anchors** (palette, clothing, silhouette, line weight).
2. Source/generate **clean plates** (no baked-in text/subtitles) and transparent/clean-background cutout sprites only where SVG/HTML falls short.
3. Animate pans, zooms, callouts, fills, arrows, and captions in code/FFmpeg for fast iteration without regenerating images.

## Export Codec & Hygiene

Query `assets/toolchain-catalog.csv` (`role=export-codec`) in Step 0:
- **Linux/open-codec web:** `vp9-opus-webm` (avoids black video when H.264 decoder is absent).
- **Social/mobile/macOS QuickTime:** `h264-aac-mp4` (Constrained Baseline, `level 4.0`, `-bf 0`, `+faststart`) + AAC.
- **Mixed/unknown:** `dual-mp4-and-webm`.

Always set `yuv420p`, `setsar=1`, short GOP (`-g 60`), explicit `bt709` (`tv`) (`scale=out_color_matrix=bt709:out_range=tv` + H.264 VUI tags for MP4), `-bf 0` for compatibility MP4 (`pts/dts` start at `0.000000`), and resample audio to **`48000 Hz` stereo after `loudnorm` and `amix`**.

## Step 6: Visual QA & Thumbnail

Never claim done from exit code 0 alone:
1. **`ffprobe`:** verify width/height, fps, duration ≈ audio, `yuv420p`, codec/profile, `bt709`, `48000 Hz` stereo, `pts >= 0` / `dts >= 0`.
2. **Contact sheet (`ffmpeg`):** extract 12–16 evenly spaced frames (`tile=4x3` or `4x4`) and inspect for clipped text, caption/HUD collisions, safe-zone breaches (bottom 22% / right 15% on `9:16`), frozen/blank/corrupted transitions, and palette/anchor consistency. Fix and re-run on any failure.
3. **Thumbnail (`thumbnail.png`):** clean high-contrast frame (`1280×720` for `16:9`, `1080×1920` for `9:16`) with optional `<= 4`-word hook—no tiny paragraph subtitles.
