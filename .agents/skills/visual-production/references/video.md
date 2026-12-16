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

Transform concepts into animated learning explainers, technical/work walkthroughs, map stories, and product promos with audio-first pacing and visual continuity.

**Inputs:** Brief/topic, goal (`learning` | `work-explainer` | `product-promo`), audience, aspect (`9:16` | `16:9` | `1:1`), target duration, language, rights/source constraints, available local/API tools, and optional caller-supplied `VIDEO_PROD_CACHE`.
**Outputs:** Confirmed style/engine plan, verified source notes & layout map, `story.md`, `timeline.json`, `words.json`, asset manifests/composition source, rendered video (`webm`/`mp4` per confirmed `export_codec`) + QA contact sheet + thumbnail (or an explicit blocked/source-only handoff).

## Pipeline (7 Mandatory Gates)

### Step 0: Goal, Style & Engine Confirmation (Mandatory Gate)
1. Inspect available local tools (`ffmpeg`, `ffprobe`, `node`, `python3`, headless browser, TTS/Whisper) and any pre-authorized external APIs. Do not install packages or call paid APIs unapproved.
2. Query the [style presets](../assets/style-presets.csv) and [toolchain catalog](../assets/toolchain-catalog.csv) for the user's goal, language, and playback target. Retrieve a few candidates using an available CSV reader such as DuckDB, SQLite or Python `csv`, or use a targeted lookup.
3. Present **one recommended default** (mode: `Programmatic Motion` | `Hybrid Asset + Code` | `Generative Cinematic`, render engine, style preset, audio/TTS path, and **`export_codec`** defaulting to the most compatible choice: `vp9-opus-webm` for Linux/open-codec playback, `h264-aac-mp4` Constrained Baseline for social/mobile/macOS/Windows, or `dual-mp4-and-webm` for mixed/unknown players) **plus 2–3 concrete alternatives** with trade-offs and cost/network impact. Also record an approved generation/spend ceiling and a maximum regeneration count per asset or explicitly `N/A` for a local deterministic path; unknown cost is not zero. Wait for explicit confirmation before generating assets or coding scenes.

### Step 1: Source Verification & Layout Map
Verify factual/technical claims (`verified` / `simplified` / `disputed`), enforce fair system comparisons, and write a [spatial or conceptual layout map](script-and-story-blueprints.md). Capture positive references (attributes to preserve), negative references or examples to avoid, pacing/timing, palette/proportion cues, and rights/source bounds. Distinguish the editable source from its rendered appearance. For Editframe brand videos, also load the [brand video brief and gate](editframe-brand-video.md).

### Step 2: Script & Beat Storyboard
Write `story.md` and `timeline.json` matching the [goal blueprint](script-and-story-blueprints.md). Every beat must have a clear visual hook, motion intent every 2–4s, and zero generic placeholders. When appearance or motion is still uncertain, render one representative beat/keyframe under the confirmed Step 0 plan before building the full sequence. Inspect it, then decide **KEEP**, **ADJUST (one bounded delta)**, or **DISCARD** before downstream work. When Step 0 records a numeric cap, repeated revision cannot exceed it; confirmed `N/A` means a local deterministic path has no per-asset generation call and still uses the normal bounded-adjustment and loop breakers.

### Step 3: Audio-First Narration & Word Sync
Generate or ingest narration audio **before** locking visual cut timings, and produce `words.json` using the [word timing and caption guide](audio-sync-and-captions.md). Use `silent-timed-captions` if audio/TTS is unavailable.

### Step 4: Asset Prep & Scene Composition
- If using generated plates/sprites, extract entities with explicit **Visual Anchors** into `characters.json` and `backgrounds.json`. Pin the approved brief/storyboard and anchor revisions in the handoff or manifest so every worker starts from the same visual state. Confirm provider, cost, and data disclosure before calling external generators. Reuse `VIDEO_PROD_CACHE` only when caller-supplied with permission; skip caching if unset.
- Compose scenes using [deterministic time](programmatic-assembly-and-qa.md), [composable snippets](starter-building-blocks.md), or the Editframe references below when Editframe is selected.

### Step 5: Composite, Captions, Audio Mix & Render
Layer visuals with [active-word safe-zone captions](audio-sync-and-captions.md), `-14` to `-16 LUFS` voice `loudnorm`, ducked BGM, and sparse SFX. Encode with the confirmed `export_codec` using explicit `yuv420p`, `bt709` colorimetry, `setsar=1`, and `48 kHz` stereo audio resampled after `loudnorm`/`amix`. If a required renderer (`ffmpeg`, browser, Remotion, etc.) is missing, **stop** and deliver the source/manifests/storyboard cleanly—never silently install tools or fake a render.

### Step 6: Visual QA & Thumbnail
Run `ffprobe` and generate a [12–16 frame contact sheet](programmatic-assembly-and-qa.md) with `ffmpeg`. Inspect the actual rendered frames, not only the composition source, for clipped text, caption/HUD collisions, safe-zone breaches, broken frames, desynchronization, and divergence from the pinned anchors; fix before handoff, then export a clean matching thumbnail. If no authorized image viewer can inspect the frames, report visual inspection `UNVERIFIED` rather than inferring appearance from a successful render command.

## Stop Conditions
- Missing Step 0 confirmation of mode/engine/style/audio/`export_codec` or required budget/cap → stop before asset generation or scene build.
- An asset reaches its approved regeneration limit → stop; inspect the last artifact and choose ADJUST with a newly approved bound or DISCARD, rather than quietly continuing.
- Unapproved external paid API, undisclosed data transmission, or missing package/renderer → stop affected step and return source-only handoff.
- Unresolved factual or spatial layout ambiguity → clarify before scripting/rendering.
- Visual QA contact sheet shows unreadable text, safe-zone breach, divergence from pinned anchors, or desynced captions → fix and re-verify before claiming done.

## Deliverable Checklist
- [ ] Step 0 default + alternatives confirmed (`goal`, `mode`, `style_preset`, `render_engine`, `audio_path`, `export_codec`, generation/spend ceiling, per-asset cap or `N/A`)
- [ ] Source notes, spatial/conceptual layout and positive/negative/rights reference capture recorded
- [ ] Complete `story.md` and `timeline.json` (no placeholders or truncation); uncertain visual/motion slices received a KEEP/ADJUST/DISCARD decision
- [ ] Narration audio + `words.json` aligned (or `silent-timed-captions` timing)
- [ ] Character/background anchors (`characters.json`, `backgrounds.json`) and pinned source/brief/storyboard revisions recorded if sprites/plates used
- [ ] Final video (`webm`/`mp4` per confirmed `export_codec`) + `ffprobe`/rendered contact-sheet QA pass + matching thumbnail (or explicit blocked/UNVERIFIED handoff)

## Anti-Patterns
| Temptation | Why Wrong | Correct Path |
|---|---|---|
| Hardcode one render/TTS/codec choice without asking | May fail local decoders, cost limits, or platform needs | Propose a preferred default + 2–3 alternatives in Step 0 |
| Default to `libx264` High profile with untagged colorimetry | Causes black video with working audio on open-codec/Linux players | Use Step 0 `export_codec` (`vp9-opus-webm`, Constrained Baseline `bt709` `h264-aac-mp4`, or `dual-mp4-and-webm`) |
| Lock 8-second clips before generating audio | Speech pacing drifts from visual cuts and captions | Generate/ingest audio + `words.json` first (Step 3) |
| Let AI video models render text, charts, or borders | Generative pixels warp spelling, numbers, and geography | Render text, UI, maps, and charts via code/SVG/ASS overlays |
| Build a monolithic custom pipeline for one video | Hard to debug, swap engines, or iterate on timing | Compose simple blocks from `references/starter-building-blocks.md` |
| Install packages or call paid APIs silently | Violates authority, cost, and network bounds | Discover local tools; request approval before installs or paid APIs |
| Declare done from exit code 0 without viewing frames | Misses clipped text, safe-zone overlap, and frozen transitions | Run `ffprobe` + contact-sheet inspection (Step 6) |

## Editframe

When Editframe is selected, use its [tooling](editframe-tooling.md), [motion design](editframe-motion-design.md), [brand video brief](editframe-brand-video.md) and [web component or React composition](editframe-composition.md) references as applicable. These references adapt Editframe's MIT-licensed material. [Editframe documentation](https://editframe.com/llms.txt) and [upstream skills](https://github.com/editframe/skills).
