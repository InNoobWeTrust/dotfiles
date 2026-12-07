---
name: game-design
description: "Design or tune a tabletop or video game. Use for core loops, meaningful choices, rules, encounter and level design, balance, progression, game feel, or art direction tied to play."
metadata:
  lifecycle: "Prototype"
  created: "2026-12-08"
  review-after: "Review after the first two uses. Check whether the proposed rule exposed a real choice and whether the next playtest could discriminate between designs."
---

# Game design

Use this workflow to create or revise a game concept, rule set, level or art direction. A question about what the current rules allow or how people played calls for a playtest. A confirmed implementation defect can go directly to the person fixing it.

For an art-direction brief, go directly to [Game feel and art direction](references/levels-and-feedback.md#game-feel-and-art-direction). Finish with the cue the player needs to recognize, how it appears in a representative scene or board position, and a way to check recognition at play size or viewing distance.

## Find the decision at the heart of play

1. Identify the players, what they already know, how they participate, and the relevant limits of the session, controls or physical components. For a revision, recover the current rules and the moment that prompted the change.
2. Describe one experience in terms a player could recognize. “I saw the tide coming and chose which delivery to save” gives more direction than “exciting.” Name a behavior you expect and one that would make you reconsider. A feeling remains a hypothesis until players describe it.
3. Trace one loop from the player's point of view. What can they see? What actions can they take? What do those actions cost? How does the world respond, and what decision becomes possible next? Include an ending, reset or voluntary stopping point that fits the game. In open-ended play the player may choose the goal.

The MDA framework connects authored mechanics, the behavior that emerges during play, and the experience players have. Work in both directions. When a rule is working as written but the play feels wrong, revisit the behavior the rule encourages. [Hunicke, LeBlanc and Zubek on MDA](https://www.cs.northwestern.edu/~hunicke/pubs/MDA.pdf)

## Make a playable slice

- Pick the uncertainty that could change the design. For a turn-based choice, give enough initial state, legal actions, costs, turn order and resolution for a second person to play through it. For a movement or timing question, include the actual input and response being judged. For an information puzzle, preserve what each player can see and when they see it.
- Match fidelity to the question. Tokens and a written rule can reveal an impossible trade. A rough playable level can reveal a route nobody takes. Input latency or the readability of a silhouette needs a sample at the intended speed or viewing size. When the assignment is design-only, deliver the slice as a playable-on-paper rule or a brief for the needed prototype. [The Level Design Book on blockouts](https://book.leveldesignbook.com/process/blockout)
- When designing rules or level choices, compare two plausible ways to play from the same start. Include what happens if someone waits, rushes, or ignores the advertised objective when that would be allowed. Work through the state changes. Check that promised outcomes are reachable and whether a cheap strategy bypasses the decision the player is meant to face.
- When a rule causes a mismatch, tune it. Predict who will experience the change, what they will do differently, and what might get worse. Preserve an earlier case that should still work. For levels, economies, learning curves or game feel, use the relevant section of [Levels, balance and feedback](references/levels-and-feedback.md).

## Hand off a design someone can try

For a playable slice, name the intended player and experience, give the exact design, and identify one question for the next playtest. For rules or level choices, show the trade-off in a worked turn or input sequence. For changes to game feel, show the input and expected response at play speed. Record the build or rule revision if one exists. Keep calculated results, designer assumptions and actual player evidence distinguishable. If a missing build, rule or audience prevents a conclusion, say which check can still be performed.

**Example.** A ferry game starts a route choice with three daylight and two fuel. The channel costs one daylight and two fuel. The canal costs two daylight and one fuel. Both reach the dock. Taking the channel leaves enough daylight for an optional two-daylight parcel pickup. Taking the canal leaves fuel for an optional one-fuel beacon repair. If the level ends at the dock and discards both resources, the routes lose that distinction. Show the optional jobs before the fork and ask a player what they were saving. The arithmetic establishes feasibility. The playtest establishes whether anyone saw and cared about the choice.
