# Audio-First Sync, Captions & Sound Mixing

Reference for **Step 3 (Audio-First Narration & Word Sync)** and **Step 5 (Captions & Audio Mix)**.

---

## Core Rule: Audio-First Timing

Generate or ingest narration audio **before** locking visual scene durations in `timeline.json`. Fixed arbitrary intervals (such as 8-second clips) drift out of sync with speech. Lock every scene cut, callout pop, and SFX cue to actual spoken timestamps.

---

## Step 3A: Propose Default Voice Path + Alternatives

Query `assets/toolchain-catalog.csv` for `role=tts-narration` and present a **preferred default plus alternatives** in Step 0 or Step 3 confirmation:

| Scenario | Preferred Default | Alternatives to Offer |
|---|---|---|
| **Vietnamese narration** or **flagship product promo** | `user-supplied-audio` (e.g., recorded voice, Vbee, ElevenLabs file supplied by owner) | `piper-or-kokoro-tts` (local offline draft), `cloud-or-edge-tts` (if network + API approved), `silent-timed-captions` |
| **English learning / technical explainer / batch drafts** | `piper-or-kokoro-tts` (local offline neural voice if installed/model provided) | `user-supplied-audio`, `cloud-or-edge-tts`, `silent-timed-captions` |
| **No audio / muted social feed / rapid prototype** | `silent-timed-captions` (timed at ~145 WPM + BGM optional) | Any TTS option above once audio capability is supplied |

**Pronunciation pre-pass:** Before generating TTS, spell out tricky acronyms, brand names, units, and mixed-language loanwords phonetically in a separate `tts_text` field while keeping clean spelling in the caption `display_text`.

---

## Step 3B: Word-Timestamp Contract (`words.json`)

Produce `words.json` alongside the narration audio (via `whisper-alignment`, provider word-boundary events, or reading-speed calculation for `silent-timed-captions`):

```json
[
  { "word": "Every", "start": 0.08, "end": 0.34 },
  { "word": "request", "start": 0.36, "end": 0.78 },
  { "word": "enters", "start": 0.80, "end": 1.14 }
]
```

**Rules:**
- Verify timestamps are monotonically increasing (`end >= start`) and total duration matches `ffprobe` audio duration.
- Preserve punctuation on display tokens where helpful, or align display text cleanly back to `story.md` so brand names and technical terms never show transcription typos.

---

## Step 5A: Active-Word Captions & Platform Safe Zones

### Active-Word Highlight Style
- Group words into short readable phrases: **3–5 words/chunk** for `9:16` vertical video; **6–9 words/chunk** for `16:9` horizontal video.
- Highlight the currently spoken word in a high-contrast accent color (e.g., gold `#FFD54F` or brand accent) over white/light text inside a semi-opaque dark pill (`rgba(15,18,24,0.78)`) or crisp 3–4px dark outline (`BorderStyle=1`).
- Use clean sans-serif typography with full diacritic support for the target language (e.g., `Noto Sans`, `Inter`, `Be Vietnam Pro`).

### Platform Safe Zones
Keep captions, HUD cards, and critical labels strictly inside safe margins so platform UI overlays (titles, buttons, progress bars) never cover text:

| Aspect | Resolution | Avoid Zones | Recommended Caption Band |
|---|---|---|---|
| **Vertical (`9:16`)** | `1080×1920` (or `720×1280`) | Top `12%` (~230px), Bottom `22%` (~420px), Right `15%` (~160px), Left `6%` | Centered horizontally (shifted slightly clear of right rail if full-width), **`65%–76%` from top** (`MarginV` ~460–540 at 1080×1920) |
| **Horizontal (`16:9`)** | `1920×1080` | Outer `5%` (~96px sides, ~54px top/bottom) | Centered horizontally, **`80%–90%` from top** (`MarginV` ~90–140 at 1920×1080) |
| **Square (`1:1`)** | `1080×1080` | Outer `8%` margins | Centered horizontally, **`78%–88%` from top** |

---

## Step 5B: Audio Loudness, Ducking & SFX Rules

- **Voice loudness:** Normalize primary narration to **`-14` to `-16 LUFS`** integrated loudness with **`-1.5 dBTP`** true-peak ceiling via FFmpeg `loudnorm`.
- **Background music (BGM):** Keep BGM **`-18` to `-24 dB`** below voice during narration (or use `sidechaincompress` ducking), rising briefly only during pauses or intro/outro transitions.
- **SFX discipline:** Place sparse, purposeful SFX cues (`pop` on callout badges, `whoosh` on transitions, `rewind` on hook resets, `stamp`/`tick` on milestones) at `-10` to `-14 dB` relative to voice. Avoid constant noisy risers that fatigue viewers.
- **Sample-rate hygiene:** Resample all audio inputs to a uniform `48000 Hz` stereo before final muxing (`-c:a aac -b:a 192k`).
