---
name: game-design
description: "Design or tune tabletop/video games: core loops, choices, rules, levels, balance, progression, game feel, or art direction tied to play."
metadata:
  lifecycle: "Prototype"
  created: "2026-12-08"
  review-after: "Review after the first two uses. Check whether the proposed rule exposed a real choice and whether the next playtest could discriminate between designs."
---

# Game design

Create or revise a game concept, rule set, level, or art direction. For what current rules allow or how people played, run a playtest; route confirmed bugs directly to the fixer.

For art-direction briefs, jump to [Game feel and art direction](references/levels-and-feedback.md#game-feel-and-art-direction) and deliver: player cue to recognize, scene/board appearance, and play-size/distance recognition check.

## Find the decision at the heart of play

1. **Context:** Players, prior knowledge, participation, and session/control/component limits (for revisions, recover current rules and the trigger moment).
2. **Experience:** Describe one recognizable player moment (not “exciting”), plus an expected behavior and a disconfirming one. A feeling is a hypothesis until players report it.
3. **Core loop:** From the player's view, trace visible state → legal actions → costs → world response → next decision → fitting end/reset/stop point.

Use [MDA](https://www.cs.northwestern.edu/~hunicke/pubs/MDA.pdf) in both directions: if a rule works as written but play feels wrong, revisit the behavior it encourages.

## Make a playable slice

- **Pick the decisive uncertainty:** Initial state, legal actions, costs, turn order, and resolution (turn-based); actual input/response (movement/timing); exact player visibility (information puzzle).
- **Match fidelity to the question:** Paper tokens test trades; blockouts test routes ([Level Design Book](https://book.leveldesignbook.com/process/blockout)); play-speed/viewing-size samples test latency and silhouette readability.
- **Compare two paths from the same start:** Include waiting, rushing, or ignoring the objective when legal. Trace state changes to verify promised outcomes are reachable and no cheap bypass skips the intended choice.
- **Tune mismatches:** Predict who notices, what changes, and what might worsen; preserve a working case. See [Levels, balance and feedback](references/levels-and-feedback.md) for levels, economies, learning curves, and feel.

## Hand off a design someone can try

Deliver: intended player + experience, exact slice design, worked turn/input trade-off (or play-speed input/response), one next playtest question, and build/rule revision if present. Keep calculated results, assumptions, and player evidence separate; state remaining checks if a build/rule/audience is missing.

**Example.** Ferry fork: 3 daylight, 2 fuel. Channel (1 daylight, 2 fuel) leaves daylight for an optional 2-daylight pickup; canal (2 daylight, 1 fuel) leaves fuel for an optional 1-fuel beacon repair. If the level ends discarding both resources, the choice collapses—expose optional jobs before the fork and ask what the player saved for.
