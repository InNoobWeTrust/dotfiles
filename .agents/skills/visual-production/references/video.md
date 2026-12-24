---
metadata:
  lifecycle: "Stage 1: Prototype (1-2 uses)"
  updated: "2026-12-17"
  aci-result: "PASS"
  aci-risks: "None; local tool discovery required at runtime"
  aci-upgrades: "Added goal routing, CSV catalogs, default+alternatives gate, audio-first sync, visual QA, and composable starter blocks"
  review-after: "1-2 real uses or 2027-03-31"
  maintenance-review: "Prototype upgrade; validate Step 0 budget/engine gate, the one-beat render decision and Step 6 rendered QA across real runs."
---

# Video Production

Animated explainers, walkthroughs, map stories, and product promos with audio-first pacing and visual continuity.

**Inputs:** topic, goal (`learning` | `work-explainer` | `product-promo`), audience, aspect (`9:16` | `16:9` | `1:1`), duration, language, rights/sources, local/API tools, optional `VIDEO_PROD_CACHE`.
**Outputs:** confirmed style/engine plan, verified source notes & layout map, `story.md`, `timeline.json`, `words.json`, manifests/composition source, rendered video + QA contact sheet + thumbnail (or blocked/source-only handoff).

## 7 Mandatory Gates

### Step 0: Goal, Style & Engine Gate
1. Probe local tools (`ffmpeg`, `ffprobe`, `node`, `python3`, headless browser, TTS/Whisper) and pre-authorized APIs; never install packages or call paid APIs unapproved.
2. Query [style-presets.csv](../assets/style-presets.csv) and [toolchain-catalog.csv](../assets/toolchain-catalog.csv) (DuckDB/SQLite/Python `csv` or lookup).
3. Present **1 default + 2–3 alternatives** with trade-offs/cost/network impact: mode (`Programmatic Motion` | `Hybrid Asset + Code` | `Generative Cinematic`), engine, style preset, audio/TTS path, and `export_codec` (`vp9-opus-webm` Linux/open-codec, `h264-aac-mp4` Constrained Baseline social/mobile/macOS/Windows, or `dual-mp4-and-webm` mixed). Record approved spend ceiling + per-asset regen cap (or `N/A` for local deterministic); unknown cost ≠ zero. Wait for confirmation.

### Step 1: Source Verification & Layout Map
Verify claims (`verified` / `simplified` / `disputed`), enforce fair comparisons, and write a [layout map](script-and-story-blueprints.md) covering positive/negative refs, pacing, palette/proportion cues, and rights/source bounds (plus [editframe-brand-video.md](editframe-brand-video.md) for Editframe brand videos).

### Step 2: Script & Beat Storyboard
Write `story.md` and `timeline.json` per [script-and-story-blueprints.md](script-and-story-blueprints.md): visual hook, motion intent every 2–4s, zero placeholders. If appearance/motion is uncertain, render one representative beat/keyframe first and decide **KEEP / ADJUST (1 bounded delta) / DISCARD** within the Step 0 regen cap.

### Step 3: Audio-First Narration & Word Sync
Generate/ingest narration **before** locking visual cuts; output `words.json` per [audio-sync-and-captions.md](audio-sync-and-captions.md) (or `silent-timed-captions` if no audio/TTS).

### Step 4: Asset Prep & Scene Composition
Extract generated sprites/plates with **Visual Anchors** into `characters.json` / `backgrounds.json`; pin brief/storyboard/anchor revisions. Confirm provider/cost/data disclosure before external calls. Use caller-supplied `VIDEO_PROD_CACHE` only with permission. Compose via [programmatic-assembly-and-qa.md](programmatic-assembly-and-qa.md), [starter-building-blocks.md](starter-building-blocks.md), or Editframe refs.

### Step 5: Composite, Mix & Render
Add [active-word safe-zone captions](audio-sync-and-captions.md), `-14` to `-16 LUFS` voice `loudnorm`, ducked BGM, sparse SFX. Encode with confirmed `export_codec`, explicit `yuv420p`, `bt709`, `setsar=1`, and `48 kHz` stereo audio resampled after `loudnorm`/`amix`. If a required renderer is missing, **stop** and deliver source/manifests cleanly.

### Step 6: Visual QA & Thumbnail
Run `ffprobe` + [12–16 frame contact sheet](programmatic-assembly-and-qa.md) (`ffmpeg`). Inspect rendered frames (not just source) for clipped text, HUD/caption collisions, safe-zone breaches, broken frames, desync, and anchor drift; export clean thumbnail. Without an image viewer, report visual QA `UNVERIFIED`.

## Stop Conditions

- Missing Step 0 confirmation (`export_codec`/budget/regen cap) → stop before generation/coding.
- Asset hits regen cap → stop; inspect last artifact and pick ADJUST (new bound) or DISCARD.
- Unapproved paid API, undisclosed data transfer, or missing renderer → stop; return source-only handoff.
- Unresolved factual/layout ambiguity → clarify before scripting.
- Contact-sheet defects (unreadable text, safe-zone breach, anchor drift, desync) → fix and re-verify.

## Deliverable Checklist & Anti-Patterns

- [ ] Step 0 confirmed (goal, mode, preset, engine, audio, `export_codec`, spend/regen cap)
- [ ] Source notes, layout map, positive/negative/rights refs
- [ ] Complete `story.md` + `timeline.json` (KEEP/ADJUST/DISCARD on uncertain slice)
- [ ] Narration + `words.json` (or `silent-timed-captions`)
- [ ] `characters.json` / `backgrounds.json` + pinned revisions (if sprites/plates used)
- [ ] Final video + `ffprobe`/contact-sheet QA + thumbnail (or blocked/`UNVERIFIED` handoff)

**Avoid:** single hardcoded engine/TTS/codec, untagged `libx264` High profile (black video on Linux/open-codec players), locking clips before audio, AI-rendered text/charts/borders, monolithic one-off pipelines, silent installs/paid calls, claiming done from exit code 0 without viewing frames.

Editframe refs: [tooling](editframe-tooling.md), [motion design](editframe-motion-design.md), [brand video](editframe-brand-video.md), [composition](editframe-composition.md) (MIT; [docs](https://editframe.com/llms.txt), [upstream](https://github.com/editframe/skills)).
