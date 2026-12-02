# Starter Building Blocks (Composable Primitives)

Simple, minimal building blocks you can compose and adapt for your chosen engine (`html-svg-canvas-ffmpeg`, `remotion`, `editframe`, `ffmpeg-hybrid`, or `manim`). Pick only the blocks you need; swap any block without rewriting the pipeline.

---

## Block 1 — Minimal Beat & Timeline Manifest (`timeline.json`)

Links script beats directly to audio timestamps, camera intent, HUD callouts, and SFX:

```json
{
  "title": "How Request Queue Backpressure Works",
  "goal": "work-explainer",
  "style_preset": "strategy-hud-map",
  "aspect": "9:16",
  "width": 1080,
  "height": 1920,
  "fps": 30,
  "audio_path": "narration.wav",
  "beats": [
    {
      "id": "hook",
      "start_s": 0.0,
      "end_s": 4.2,
      "narration": "Your API did not crash from traffic. It drowned in its own retries.",
      "visual": "gateway_overload_hud",
      "camera": "zoom_in(1.0 -> 1.12)",
      "callout": "RETRY STORM x8",
      "sfx": "whoosh"
    },
    {
      "id": "rewind",
      "start_s": 4.2,
      "end_s": 7.5,
      "narration": "Wait, let us trace one slow database query from the start.",
      "visual": "clean_4node_topology",
      "camera": "pan_reset",
      "callout": "1 SLOW QUERY",
      "sfx": "rewind"
    }
  ]
}
```

---

## Block 2 — `words.json` → Active-Word `.ass` Subtitle Generator

Minimal Python 3 stdlib snippet (zero external packages) converting `words.json` into a safe-zone `.ass` subtitle track with active-word gold highlighting:

```python
import json, sys

def fmt_ass(sec: float) -> str:
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60
    return f"{h}:{m:02d}:{s:05.2f}"

def build_ass(words: list[dict], w: int = 1080, h: int = 1920, chunk: int = 4) -> str:
    margin_v = int(h * 0.25) if h > w else int(h * 0.10)
    font_size = int(w * 0.058) if h > w else int(h * 0.052)
    header = (
        f"[Script Info]\nScriptType: v4.00+\nPlayResX: {w}\nPlayResY: {h}\n\n"
        f"[V4+ Styles]\n"
        f"Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,"
        f"Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,"
        f"Alignment,MarginL,MarginR,MarginV,Encoding\n"
        f"Style: Cap,Inter,{font_size},&H00FFFFFF,&H00FFFFFF,&H0012141A,&HC012141A,"
        f"-1,0,0,0,100,100,0,0,1,4,0,2,80,80,{margin_v},1\n\n"
        f"[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n"
    )
    events = []
    for i in range(0, len(words), chunk):
        grp = words[i : i + chunk]
        for idx, cur in enumerate(grp):
            t0 = fmt_ass(cur["start"])
            t1 = fmt_ass(grp[idx + 1]["start"] if idx + 1 < len(grp) else cur["end"])
            line = " ".join(
                f"{{\\c&H004FD5FF&}}{w_item['word']}{{\\c&H00FFFFFF&}}" if j == idx else w_item["word"]
                for j, w_item in enumerate(grp)
            )
            events.append(f"Dialogue: 0,{t0},{t1},Cap,,0,0,0,,{line}")
    return header + "\n".join(events) + "\n"

if __name__ == "__main__":
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    print(build_ass(data), end="")
```

---

## Block 3 — Deterministic Time-Driven HTML/SVG Scene Block

Minimal HTML+SVG frame renderer driven exclusively by `window.renderAt(t)`. Capture frames with Playwright/Chromium (`page.evaluate(f"renderAt({t})")` → screenshot) or adapt the math into Remotion `useCurrentFrame()` / Editframe `addFrameTask`:

```html
<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  html, body { margin: 0; background: #0f141e; overflow: hidden; font-family: Inter, sans-serif; }
  svg { display: block; width: 1080px; height: 1920px; }
</style>
</head>
<body>
<svg viewBox="0 0 1080 1920">
  <rect width="1080" height="1920" fill="#0f141e" />
  <line x1="240" y1="760" x2="840" y2="760" stroke="#334155" stroke-width="10" stroke-linecap="round" />
  <line id="edge" x1="240" y1="760" x2="840" y2="760" stroke="#38bdf8" stroke-width="10"
        stroke-linecap="round" stroke-dasharray="600" stroke-dashoffset="600" />
  <circle cx="240" cy="760" r="64" fill="#1e293b" stroke="#38bdf8" stroke-width="6" />
  <circle id="target" cx="840" cy="760" r="64" fill="#1e293b" stroke="#64748b" stroke-width="6" />
  <text x="240" y="772" fill="#f8fafc" font-size="32" text-anchor="middle">API</text>
  <text x="840" y="772" fill="#f8fafc" font-size="32" text-anchor="middle">Queue</text>
  <g id="badge" opacity="0" transform="translate(540, 620)">
    <rect x="-150" y="-36" width="300" height="72" rx="16" fill="#f59e0b" />
    <text y="10" fill="#0f141e" font-size="30" font-weight="700" text-anchor="middle">BOUNDED: 100</text>
  </g>
</svg>
<script>
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  window.renderAt = (t) => {
    const p = easeOut(clamp((t - 0.3) / 1.0));
    document.getElementById("edge").setAttribute("stroke-dashoffset", (600 * (1 - p)).toFixed(1));
    document.getElementById("target").setAttribute("stroke", p > 0.95 ? "#f59e0b" : "#64748b");
    const b = easeOut(clamp((t - 1.2) / 0.35));
    const badge = document.getElementById("badge");
    badge.setAttribute("opacity", b.toFixed(3));
    badge.setAttribute("transform", `translate(540, ${(640 - 20 * b).toFixed(1)})`);
  };
  window.renderAt(0);
</script>
</body>
</html>
```

---

## Block 4 — FFmpeg Hybrid Composite + Audio Mix + Caption Burn-In

Composable FFmpeg recipe combining a clean plate with subtle zoom, an overlaid transparent sprite, `.ass` subtitles, ducked BGM, and `48 kHz` stereo loudness-normalized narration. Choose the output encoding tail matching your confirmed `export_codec`:

```bash
# Shared filtergraph (explicit bt709 + yuv420p + setsar=1; 48 kHz stereo AFTER loudnorm/amix)
FILTER='\
  [0:v]scale=1200:-1,zoompan=z='\''min(zoom+0.0008,1.12)'\'':d=300:s=1080x1920:fps=30[bg]; \
  [1:v]scale=420:-1[sp]; \
  [bg][sp]overlay=(W-w)/2:H*0.42:shortest=1,ass=captions.ass,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1[vout]; \
  [2:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[vo]; \
  [3:a]aresample=48000,aformat=channel_layouts=stereo,volume=-20dB[bgm]; \
  [vo][bgm]amix=inputs=2:duration=first:dropout_transition=2,aresample=48000[aout]'

# Option A: Open-codec WebM (vp9-opus-webm — Linux/Flatpak/browser-safe)
ffmpeg -y -loop 1 -t 10 -i plate.png -loop 1 -t 10 -i sprite.png -i narration.wav -stream_loop -1 -i bgm.mp3 \
  -filter_complex "$FILTER" -map "[vout]" -map "[aout]" \
  -c:v libvpx-vp9 -crf 28 -b:v 0 -deadline good -cpu-used 4 -row-mt 1 -g 60 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a libopus -b:a 128k output.webm

# Option B: Universal Social/Mobile MP4 (h264-aac-mp4 — Constrained Baseline + explicit BT.709 VUI)
ffmpeg -y -loop 1 -t 10 -i plate.png -loop 1 -t 10 -i sprite.png -i narration.wav -stream_loop -1 -i bgm.mp3 \
  -filter_complex "$FILTER" -map "[vout]" -map "[aout]" \
  -c:v libx264 -profile:v baseline -level 4.0 -bf 0 -g 60 -preset medium -crf 18 -video_track_timescale 30000 \
  -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0 \
  -c:a aac -b:a 192k -movflags +faststart output.mp4
```

---

## Block 5 — Visual QA Contact Sheet & Thumbnail

Run after every render to inspect framing, subtitle placement, and safe zones before handoff:

```bash
# 1. Verify streams, resolution, fps, and duration
ffprobe -v error -show_entries format=duration -show_entries stream=codec_name,width,height,r_frame_rate -of default=nw=1 output.mp4

# 2. Generate a 4x3 visual QA contact sheet (~12 evenly spaced frames)
ffmpeg -y -i output.mp4 -vf "fps=12/$(ffprobe -v error -show_entries format=duration -of csv=p=0 output.mp4),scale=360:-1,tile=4x3" -frames:v 1 qa_contact_sheet.png

# 3. Export a clean candidate thumbnail frame (adjust timestamp to hook peak)
ffmpeg -y -ss 00:00:02.0 -i output.mp4 -frames:v 1 -q:v 2 thumbnail_raw.png
```
