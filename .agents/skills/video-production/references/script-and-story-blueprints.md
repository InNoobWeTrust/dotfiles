# Script & Story Blueprints

Reference for **Step 1 (Source Verification & Layout Map)** and **Step 2 (Script & Storyboard)**. Use this to ground facts, spatial/system topology, and narrative pacing before generating audio or visuals.

---

## Step 1A: Pre-Script Source Verification

For factual, historical, scientific, or technical narration, verify claims against primary/reputable sources before writing the script. Never invent statistics, dates, or system guarantees to heighten drama.

| Claim | Status (`verified` / `simplified` / `disputed`) | Source | Visual Implication |
|---|---|---|---|
| e.g., System X processes step A before step B | `verified` | Architecture doc / code | Draw edge `A -> B` |
| e.g., Analogy comparing queue to a conveyor belt | `simplified` | Narrative framing | Label as analogy; show bounded capacity |

### Accuracy & Fair-Comparison Rules
- Distinguish **verified fact**, **pedagogical simplification**, and **disputed/myth**. State material conditions and trust assumptions rather than universal claims ("always faster", "100% secure").
- When comparing two systems or approaches, separate properties that differ from properties **both share**. Test every contrast against a concrete counterexample so you never imply a baseline lacks a capability it actually has.

---

## Step 1B: Spatial & Conceptual Layout Map

Before writing prompts or scene code, write a short explicit layout map so spatial relationships are never hallucinated:
- **Geographic / Map videos:** List entities with cardinal directions, relative scale, neighboring regions, and movement routes (e.g., `West: Region A | Center: Strait | East: Region B; Route: North -> South`). Verify borders against georeferenced data rather than freehand LLM coordinates.
- **Technical / Work explainers:** List nodes, layers, data direction, and state transitions (`Client -> Gateway -> Queue -> Worker -> DB`). Lock node colors and positions once across all scenes.
- **Product promos:** List exact UI screens/components, user entry point, primary action, and observable outcome. Fetch or inspect actual brand hex colors and assets—never guess colors from memory.

---

## Step 2: Narrative Blueprints by Goal

Choose the blueprint matching the user's goal. For Editframe brand videos, also apply `references/editframe-brand-video.md`.

### 1. Learning / Concept Explainer

**Short-form (45–90s, `9:16` or `16:9`):**
1. **0–8s Visual Hook / Twist:** Lead with a concrete surprise, paradox, or tangible scale anchor—never "Today we will learn about X."
2. **8–14s Rewind / Anchor:** Briefly reset to the starting question (*"Wait—let's rewind to see why..."*).
3. **14–75s Progressive Beats (4–6 beats):** Each beat teaches one atomic mechanism using a concrete visual change (zoom-in callout, cutaway, scale lineup, or map shift). Add one crisp visual contrast or micro-gag when helpful without breaking accuracy.
4. **Final 5s Takeaway / Loop:** Close with one crisp mental model; for Shorts, phrase the final line so it loops cleanly back into the opening hook.

**Long-form (2–10m+, `16:9`):**
- Open with a 15–25s stakes/mystery preview, then structure into **3–5 chapters**. Each chapter opens a curiosity gap, explains one mechanism with diagrams/examples, and resolves into the next chapter.

### 2. Technical / Work Explainer

1. **0–6s Concrete Tension:** Show the exact failure, bottleneck, or manual pain the system solves.
2. **6–18s Mental Model First:** Show the 3–4 box architecture overview before zooming into implementation details.
3. **18–55s Trace One Concrete Input:** Follow one real request/payload/record step-by-step through the diagram, highlighting active nodes and state changes as spoken.
4. **55–75s Proof & Trade-off:** Show measured behavior, benchmark delta, or explicit constraint/trade-off (`data-pulse` or side-by-side comparison).
5. **Final 5–10s Summary:** State where it fits and what to check next.

### 3. Product Promotion

1. **0–5s Specific User Pain:** Name the concrete friction a specific user feels—skip generic buzzwords.
2. **5–15s Structural Truth:** Show what makes this product materially different (apply the substitutability test: could a direct competitor ship the exact same claim unchanged? If yes, sharpen it).
3. **15–40s Mechanism in Real UI / Flow:** Demonstrate 2–3 causal product beats (`input -> action -> outcome`) using real UI captures, exact brand palette, and spotlight zoom callouts.
4. **40–55s Concrete Proof:** Show a measurable result, time saved, or live output artifact.
5. **Final 5s Clear CTA:** One specific next action (URL, command, or trial step).

---

## Pacing & Pattern-Interrupt Rules

- **Speaking pace:** Budget **130–160 words per minute** (~2.2–2.6 words/second) for narration; leave ~0.3–0.5s breathing room at major scene transitions.
- **Visual beat cadence:** Introduce a visible state change every **2–4 seconds** (camera pan/zoom, callout badge, arrow pulse, highlight swap, or counter tick). Never leave a static frame longer than 4s.
- **Anti-filler rule:** Every sentence in `story.md` must map to a concrete visual action in `timeline.json`. Cut throat-clearing phrases (*"In today's fast-paced world..."*, *"Without further ado..."*).
