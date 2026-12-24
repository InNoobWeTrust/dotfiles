# Editframe Brand Video Generator Reference

Two-pass pipeline for Editframe brand videos (`launch` | `product-demo` | `explainer` | `brand-awareness` | `social`; `15s/30s/60s/90s`; `web/instagram/tiktok/youtube/linkedin`). Source: [editframe.com/skills/brand-video-generator.md](https://editframe.com/skills/brand-video-generator.md) · MIT · editframe.

## Pass 1 — The Brief (Required Before HTML)

### Step 0 — Fetch the Brand First
- **URL supplied:** fetch immediately to extract exact CSS hex codes and 3–5 assets (logo, screenshots, imagery). If unreachable, **stop** and ask whether to use text only.
- **Text only:** ask for missing critical details (product names, hex codes, visual marks). Never guess colors from memory.

### Brief Elements
1. **Structural Truth:** one material fact true of this brand and false of any direct competitor (*substitute test*: swapping names breaks it).
2. **Formal Constraint:** mechanical rule forced by the truth: *"Because [truth], this video [does X mechanically]."* + single argument: *"This video argues [X] by showing [Y]."*
3. **Authorial Angle:** *"This video argues [X] which this brand's marketing never says because [Y]."* (Avoid category truths/homepage copy.)
4. **Felt Arc:** distinct entry → exit emotion in minimum steps. **Scene budget:** `floor(duration_seconds / 10)` max (15s→2, 30s→3, 60s→6).

**Checkpoint:** pause and ask user to confirm or adjust the brief before generating HTML.

## Pass 2 — The Composition

- **Single Gate:** for every element, ask *"Could a direct competitor use this unchanged?"* If yes, delete/replace it.
- **Scene Rules:** every scene shifts emotional state (no two adjacent leave it unchanged); causal sequence (not reorderable list); prove, don't assert.
- **Hard Stops:** exact hex codes from brief; canvas uses `addFrameTask` (never `requestAnimationFrame`), no empty canvas without complete `addFrameTask`, frame at `1s` visibly differs from `20s`; no circle/blob faces (use real photo or recognizable features); actual logo geometry (no `fillRect()` organic forms); ≥1 named product.
- **Completeness Check:**
  - [ ] Scene durations sum to target duration EXACTLY (+ `<!-- Scene 1: 8s, ... = Xs total -->` comment)
  - [ ] Closing tags present (`</ef-timegroup>`, `</script>`, `</style>`)
  - [ ] Every scene passes substitutability gate & advances single argument
  - [ ] Final closing/CTA scene included (4–8s)

## Factual Verification

Every statistic/quantified claim must come directly from brand site, press releases, or official communications with context (what, where, when). Never invent numbers—use qualitative truth or quote verbatim.

## Ecosystem Refs

Editframe guides: [brand-examples](https://editframe.com/skills/brand-video-generator/brand-examples.md), [composition-patterns](https://editframe.com/skills/brand-video-generator/composition-patterns.md), [emotional-arcs](https://editframe.com/skills/brand-video-generator/emotional-arcs.md), [genre-selection](https://editframe.com/skills/brand-video-generator/genre-selection.md), [editing](https://editframe.com/skills/brand-video-generator/editing.md), [visual-metaphors](https://editframe.com/skills/brand-video-generator/visual-metaphors.md), [video-archetypes](https://editframe.com/skills/brand-video-generator/video-archetypes.md), [typography-personalities](https://editframe.com/skills/brand-video-generator/typography-personalities.md), [video-fundamentals](https://editframe.com/skills/brand-video-generator/video-fundamentals.md), [color-psychology](https://editframe.com/skills/brand-video-generator/color-psychology.md), [transition-styles](https://editframe.com/skills/brand-video-generator/transition-styles.md).

See also: `editframe-composition.md`, `editframe-motion-design.md`, `editframe-tooling.md`.
