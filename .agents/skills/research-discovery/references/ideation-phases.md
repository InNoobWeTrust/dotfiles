## Phase 1: Frame the Problem

1. State *current → desired* gap in one sentence (reject symptoms and pre-baked fixes).
2. Ask “Why?” 3 times for core motivation.
3. Define success criteria and key assumptions.
4. Apply Double Diamond (diverge/converge on the *real gap* before solutions). When stuck, reframe from 5 angles: broader, narrower, other stakeholder, inverted (*“what guarantees failure?”*), or dropping one constraint.

*Tip:* for bugs/root-cause analysis, route to root-cause investigation (5 Whys, Fishbone, OODA); for unfamiliar code, use codebase navigation first.

## Phase 2: Divergent Techniques

| Technique | When | How |
|---|---|---|
| **Classic Brainstorm** | General | Quantity over quality; suspend judgment; build on ideas |
| **Silent Brainwriting** | Groups / multi-worker | Write independently in silence, share anonymously, build silently, then discuss |
| **SCAMPER** | Improving existing | Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse/Invert |
| **Worst Possible Idea** | Blocks | Generate terrible ideas, then invert them |
| **Random Entry** | Ruts | Force connections from a random word/image |
| **Analogy / Metaphor** | New angles | Cross-domain structural borrowing (*“Where is this already solved?”*) |
| **What If...** | Extremes | Drop constraints (unlimited budget, 1 day, etc.) |

## Phase 3: Facilitation & Flow

- **Rules:** probe (*“What if…?”, “Why not…?”*), defer judgment, build (*“Yes, and…”*), push past the first 5–10 conventional ideas, shift viewpoints (competitor, skeptic, newcomer).
- **Flow:** target 10–20 raw ideas; capture fast without editing; pivot technique or add a wild constraint if stalled; support graceful pause capturing all raw ideas.

## Phase 4: Convergent Techniques

Strictly separate **Diverge** from **Converge** (never critique while generating):
1. **Affinity mapping:** cluster related ideas into named themes.
2. **Elimination:** cut duplicates and hard-constraint violations.
3. **Score:** Impact vs. Effort vs. Risk.
4. **Select:** top 3–5 ideas.
5. **Rough prototype:** cheapest probe on the top candidate before committing.

## Phase 5: Multi-Perspective Evaluation

Lens-check top ideas (use strategic/incentive analysis when adoption/resistance depends on people or institutions):
- **Product Owner:** real user problem? Clear value?
- **Architect / Dev:** feasible and aligned with quality standards?
- **Security:** attack vectors, input risks, privacy?
- **Devil's Advocate:** why will this fail? Blind spots?

## Phase 6: Action Plan & Output

For saved human-facing reports, use document-formatting defaults (Typst + PDF archival if available; else plain Markdown). Content outline:

```markdown
# Brainstorming Session: [Topic]
- **Date / Techniques Used:** ...

## 1. Problem Statement
[One-sentence gap + success criteria]

## 2. All Raw Ideas
[Grouped by affinity themes]

## 3. Prioritized Ideas (Top 3-5)
### Idea A: [Name]
- **Summary / Value Proposition:** ...
- **First Step / Success Metric / Risks & Open Questions:** ...
```
