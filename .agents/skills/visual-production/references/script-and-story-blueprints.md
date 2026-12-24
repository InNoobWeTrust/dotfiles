# Script & Story Blueprints

Reference for Step 1 (Source Verification & Layout Map) and Step 2 (Script & Storyboard).

## Step 1A: Pre-Script Source Verification

Verify claims before scripting; never invent stats, dates, or guarantees. Tag each claim `verified` / `simplified` / `disputed` with source and visual implication (draw edges for verified facts; label analogies explicitly). State conditions/trust assumptions instead of universals (“always faster”, “100% secure”). When comparing systems, separate shared properties from differing ones and test contrasts against a counterexample.

## Step 1B: Spatial & Conceptual Layout Map

Lock layout before prompts or scene code:
- **Geographic/Map:** cardinal directions, relative scale, neighbors, routes (use georeferenced data, not freehand coordinates).
- **Technical/Work:** nodes, layers, data direction, state transitions (`Client -> Gateway -> Queue -> Worker -> DB`); lock colors/positions across scenes.
- **Product promo:** exact UI screens, entry point, primary action, outcome; fetch actual brand hex codes/assets (never guess).

## Step 2: Narrative Blueprints by Goal

For Editframe brand videos, also apply `references/editframe-brand-video.md`.

### 1. Learning / Concept Explainer
- **Short-form (45–90s):** 0–8s visual hook/paradox (no “Today we will learn…”) → 8–14s rewind/anchor → 14–75s 4–6 progressive beats (1 atomic mechanism + visual change each) → final 5s takeaway (loop back to hook on Shorts).
- **Long-form (2–10m+, `16:9`):** 15–25s stakes preview → 3–5 chapters (curiosity gap → mechanism → next bridge).

### 2. Technical / Work Explainer
0–6s concrete failure/pain → 6–18s 3–4 box mental model → 18–55s trace 1 real input step-by-step → 55–75s measured proof/trade-off → final 5–10s summary & next check.

### 3. Product Promotion
0–5s specific user pain → 5–15s structural truth (substitutability test: could a competitor claim it unchanged?) → 15–40s 2–3 causal UI beats (`input -> action -> outcome`, real UI + brand palette) → 40–55s concrete proof → final 5s single CTA.

## Pacing Rules

- **Speech:** 130–160 WPM (~2.2–2.6 words/s); 0.3–0.5s breathing room at major transitions.
- **Visual beats:** visible state change every **2–4s** (no static frame `>4s`).
- **Anti-filler:** every sentence in `story.md` maps to a visual action in `timeline.json`; cut throat-clearing intros.
