# Programmatic Assembly, Hybrid Compositing & Visual QA

Reference for **Step 4 (Asset Prep & Scene Composition)**, **Step 5 (Render)**, and **Step 6 (Visual QA & Thumbnail)**.

---

## Core Principle: Deterministic Time, Clean Layers

Use **generative models** for rich organic textures/cutaways and **deterministic code/compositing** for text, UI, diagrams, borders, timelines, and subtitles. Never rely on video-generation models to spell labels or draw accurate maps/charts.

---

## 5-Layer Composition Stack

Assemble every frame from bottom to top with clear visual hierarchy:

1. **Layer 1 — Backdrop / Clean Plate:** Textured parchment, grid paper, dark blueprint, or clean generated environment plate (`backgrounds.json`). Apply only subtle drift or slow `zoompan`.
2. **Layer 2 — Core Subject / Diagram / Map:** Crisp vector SVG, georeferenced map layer, animated chart, or real product UI screen. Keep labels legible at mobile viewing distance.
3. **Layer 3 — Actors / Sprites / Cursors:** Cutout chibi/peg-doll characters (`characters.json`), animated mouse cursor, or unit tokens with consistent visual anchors and purposeful easing.
4. **Layer 4 — Callout HUD:** Year cards, metric badges, dotted zoom-in circles, arrows, and concise speech bubbles (`<= 5 words` per bubble).
5. **Layer 5 — Captions & Polish:** Active-word subtitles inside safe zones, brief transition wipes/glitch (e.g., 0.25s rewind), and subtle edge vignette.

---

## Deterministic Time Contract

When rendering HTML/CSS/Canvas/SVG or React compositions to video:
- Drive **all** motion from an explicit time `t` (seconds) or frame index `frame / fps` (e.g., `window.renderAt(t)` in HTML/Playwright, `useCurrentFrame()` in Remotion, or `--ef-progress` / `addFrameTask` in Editframe).
- **Never** use `requestAnimationFrame`, `setInterval`, or `Date.now()` for scene state—headless capture runs off-clock and backgrounded.
- Round animation durations to frame boundaries (`30 fps` → 33.3ms steps; `60 fps` → 16.7ms steps) and keep **exit animations 30–40% shorter than entrances**.

---

## Hybrid Asset + Code Workflow (Low Cost, High Consistency)

1. Extract unique characters and environments into `characters.json` and `backgrounds.json`, each with an explicit **Visual Anchor** (palette, clothing, silhouette, line weight).
2. Generate or source **clean plates** (no baked-in text or subtitles) and **transparent/clean-background cutout sprites** only for assets that cannot be drawn cleanly as SVG/HTML.
3. Animate camera pans, zooms, callout pops, territory fills, arrows, and active-word captions in code or FFmpeg so you can revise timing or wording in seconds without regenerating images.

---

## Export Codec & Compatibility Rules (Step 0 & Step 5)

Query `assets/toolchain-catalog.csv` (`role=export-codec`) in Step 0 and propose the most compatible default for the target playback environment plus alternatives:
- **Linux desktop / open-codec web review:** Default to **`vp9-opus-webm`** (royalty-free VP9 + Opus in `.webm`) so players without proprietary H.264 decoders never show black video with working audio.
- **Social publishing / mobile / macOS QuickTime:** Default to **`h264-aac-mp4`** (Constrained Baseline, `level 4.0`, `-bf 0`, `+faststart`) + AAC.
- **Mixed or unknown target players:** Propose **`dual-mp4-and-webm`** to ship both containers from the same mastered source.

### Mandatory Encoding Hygiene
- Always force **`yuv420p`**, **`setsar=1`**, short keyframe intervals (`-g 60`), and explicit **`bt709` (`tv`)** colorimetry (`scale=out_color_matrix=bt709:out_range=tv` plus H.264 VUI tags when encoding MP4).
- Avoid B-frames (`-bf 0`) on compatibility-critical MP4 exports so initial `pts_time` / `dts_time` start cleanly at `0.000000`.
- Resample audio to **`48000 Hz` stereo** **after** `loudnorm` and `amix` (since `loudnorm` internally upsamples and mono sources can otherwise propagate mono).

---

## Step 6: Mandatory Visual QA & Thumbnail Delivery

Do not declare a rendered video ready solely from a zero exit code. Verify the rendered artifact directly:

1. **Stream, Codec & Metadata Probe (`ffprobe`):**
   - Confirm exact target width/height, frame rate, non-zero duration matching audio, `yuv420p`, confirmed codec/profile (e.g., `vp9` or `Constrained Baseline`), explicit `bt709` colorimetry, `48000 Hz` stereo audio, and non-negative packet timestamps (`pts >= 0`, `dts >= 0`).
2. **Contact-Sheet Visual Inspection (`ffmpeg`):**
   - Extract 12–16 evenly spaced frames into a single grid image (`tile=4x3` or `4x4`) and inspect it visually.
   - Check specifically for:
     - Clipped or truncated text at edges
     - Active-word captions overlapping HUD cards, speech bubbles, or UI buttons
     - Safe-zone violations (bottom 22% / right 15% on `9:16`)
     - Frozen, blank, or corrupted transition frames
     - Consistent character/color palette across cuts
   - If any check fails, fix the layout/timing and re-run Step 6 before handoff.
3. **Matching Thumbnail (`thumbnail.png`):**
   - Export a clean high-contrast frame (`1280×720` for `16:9` or `1080×1920` cover for `9:16`) showing the main visual focal point with optional `<= 4`-word punchy hook text—never clutter with tiny paragraph subtitles.
