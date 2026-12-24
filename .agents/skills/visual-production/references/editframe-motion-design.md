# Editframe Motion Design Reference

Motion graphics principles mapped to Editframe (load during Visual DNA & Shot Listing). Source: [editframe.com/skills/motion-design.md](https://editframe.com/skills/motion-design.md) · MIT · editframe.

## Core Rules

1. **One focus at a time** — don't animate unrelated elements simultaneously.
2. **Intent first** — if removing an animation doesn't weaken the message, cut it.
3. **Material consistency** — same material moves the same way.
4. **Exits faster than entrances** — 30–40% shorter.
5. **Respect physics** — unless style intentionally breaks it.

## Mechanism Mapping

| Concept | Editframe Mechanism |
|---|---|
| Easing / physics | CSS `animation-timing-function` + `@keyframes` |
| Stagger | `ef-text split="word"` + `--ef-word-index` (`--ef-char-index`, `--ef-line-index`, `--ef-stagger-offset`, `--ef-seed`) |
| Progress-driven | `--ef-progress` (0–1, per frame) |
| Procedural | `addFrameTask` (pure function of `ownCurrentTimeMs`; no `Date.now()`/`Math.random()`) |
| Exit / overlap | `--ef-transition-out-start`; `overlap="1s"` on `ef-timegroup[mode="sequence"]` |

## Intent → Emotion & Context

| Emotion | Timing | Easing | Material | Exag. |
|---|---|---|---|---|
| Playful | 250ms | Bounce | Rubber | 120% |
| Confident | 400ms | Smooth | Metal/Glass | 102% |
| Calm | 800ms | Gentle | Paper/Wood | 101% |
| Urgent | 200ms | Sharp | Stone/Metal | None |
| Premium | 600ms | Fluid | Leather/Glass | 103% |
| Friendly | 350ms | Slight bounce | Plastic | 105% |

Context: social/mobile `200–400ms`, explainer `500–800ms`, cinematic `1000–1600ms`, ads hook `<3s`.

## Materials & Physics

| Material | Base | Deform | Bounce | Friction | Density |
|---|---|---|---|---|---|
| Feather | 2000ms | 80% | 0% | Low | Very low |
| Paper | 800ms | 30–40% | 10% | Med | Low |
| Leather | 500ms | 20–30% | 15% | High | Med |
| Rubber | 600ms | 60–80% | 80% | High | Med |
| Wood | 500ms | 5–10% | 20% | Med | Med |
| Plastic | 350ms | 10–20% | 30% | Low | Med |
| Glass | 400ms | 0% | 25% | Low | Med-high |
| Metal | 300ms | 0–5% | 5% | Med | High |
| Stone | 600ms | 0% | 5% | High | Very high |
| Liquid | 1400ms | 100% | 0% | Var | Low |

- **Duration:** `Material.base × WeightMultiplier × DistanceFactor` (weight: Light `0.5–0.7×`, Med `1.0×`, Heavy `1.5–2.0×`; distance: `px/100`, capped at `3×` linear or `√distance`).
- **Frame alignment:** 24fps ≈ `42ms`, 30fps ≈ `33ms`, 60fps ≈ `17ms` (round to multiples).
- **Volume conservation:** `scaleX(1.25) × scaleY(0.8) = 1.0`.
- **Easings:** ease-in `cubic-bezier(0.55,0,1,0.45)`, ease-out `(0,0.55,0.45,1)`, ease-in-out `(0.45,0,0.55,1)`, tight spring `(0.68,-0.1,0.265,1.1)`, loose spring `(0.68,-0.55,0.265,1.55)`.

## Attention Flow & Stagger

Delays: char `30–50ms`, word `80–120ms`, line `200–300ms`, list item `50–80ms`, card `100–150ms`, section `400ms+`.
`Total = (NumItems - 1) × StaggerDelay + ItemDuration` (keep `<2s` for UI; scale for video). Patterns: linear, accelerating, center-out wave, decelerating. Follow reading order unless disrupting intentionally.

```html
<ef-text split="word" style="animation: 0.5s word-in both; animation-delay: calc(var(--ef-word-index) * 80ms)">
  Your message builds word by word
</ef-text>

<ef-timegroup mode="fixed" duration="10s"><div style="width: calc(var(--ef-progress) * 100%)"></div></ef-timegroup>

<ef-timegroup mode="sequence" overlap="1s">
  <ef-timegroup mode="contain" style="animation: 1s fade-out var(--ef-transition-out-start) both"></ef-timegroup>
  <ef-timegroup mode="contain" style="animation: 1s fade-in both"></ef-timegroup>
</ef-timegroup>
```

## Iteration, Accessibility & Anti-Patterns

1. **Broad strokes (40%):** sequence, rhythm, basic opacity/pos.
2. **Easing (20%):** curves, ±50ms tuning.
3. **Secondary (25%):** squash/stretch, anticipation, overshoot.
4. **Polish (15%):** edge cases, 60fps, a11y. **10-View Test:** if annoying by view 7, simplify.

**A11y:** no flashes `>3Hz`, legible contrast, sufficient read time, static fallback, captions.

**Avoid:** uniform duration/easing across everything, simultaneous unrelated motion, polishing before sequence works, linear easing everywhere, ignoring weight multipliers, unaligned frame durations.

See also: `editframe-composition.md`, `editframe-brand-video.md`, `editframe-tooling.md`.
