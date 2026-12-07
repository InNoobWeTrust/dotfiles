---
name: game-playtesting
description: "Plan, run or interpret tabletop and video game playtests. Trace what current rules allow, test strategies and encounter balance, or interpret what players learn, choose or feel."
metadata:
  lifecycle: "Prototype"
  created: "2026-12-08"
  review-after: "After the first one or two real playtests, check whether the evidence changed a design decision."
---

# Game playtesting

Start with the decision the test should inform. “Can a player win by abandoning the village?” calls for comparing strategies. “Does a new player notice the village is in danger?” calls for observing a first play. A crash with known reproduction steps can go straight to defect triage.

## Set up a comparison

Record the rules or build version, starting position, target audience and play question. State what you expect to happen and what result would change your mind. Define victory, loss or another observable outcome in the game's own terms. Keep the rules sheet, encounter or save small enough to reset.

| Available evidence | How to use it |
|---|---|
| Written rules, cards or a board | Trace legal moves by hand. Record the state after each move. A legal winning trace demonstrates reachability. To rule out a win, show a bound or exhaust the reachable states. |
| Playable build, save or simulator | Use an available, authorized tool. Give each automated player an explicit rule for choosing moves. Reset the starting state and compare the intended strategy with a plausible alternative and a shortcut. For chance-based games, repeat the comparison on matched seeds or recorded draws when available. |
| Players or consented session records | Observe people from the intended audience with the materials they would ordinarily receive. Identify whether they are new or returning, what they saw and any help they received. Use this evidence for questions about discovery, understanding and experience. |

An automated win establishes what that policy achieved under those conditions. A handful of losses can motivate a search for an impossible objective. If the decisive inputs are missing, deliver the feasible checks and a protocol for the outstanding question. Human reactions stay unknown until there is human evidence. [Holmgård and colleagues on automated players with different objectives](https://arxiv.org/abs/1802.06881)

## Observe a human session

Use an authorized session or an existing record shared for this purpose. Tell participants what you will observe and let them stop or decline recording.

1. Give a neutral starting prompt such as “Here are the materials a new player gets. Play the opening round as you normally would.” For a tabletop game, leave the players to set up from the rulebook if setup is the question. For a digital game, give them the actual first-run state.
2. Note the turn or timestamp, available cue, player's action and resulting state. Let the decision play out. If you give a hint or resolve a disputed rule, record when it happened so assisted play stays identifiable. [Valve's account of observing outside players](https://www.gamedeveloper.com/design/the-cabal-valve-s-design-process-for-creating-i-half-life-i-)
3. At a natural pause, ask what the player was trying to do and what they expected. A player who walked past an objective might have missed it or deliberately postponed it. Keep the action, the player's account and your explanation distinct. [Steve Bromley on moderating playtests](https://www.stevebromley.com/blog/2015/01/06/some-things-ive-learned-about-moderating-playtesting-sessions/)

## Decide and retest

Return the question, setup, prediction, evidence and decision to keep, change or investigate. Count only the opportunities where the event could have occurred. Give player counts separately from attempts or simulated runs. In a small session, report the observed failure and its conditions. Population frequency needs a suitable sample.

For a revision, change one rule, cue or tuning value where practical. Record the old and new values and replay both the intended and shortcut cases. Check whether a previously viable choice disappeared. Use fresh players to retest discovery and returning players to test learning or mastery. If the cause remains uncertain, name the observation that would distinguish the competing explanations.

Use the [worked rules test](references/worked-rules-test.md) to practise recording a counterexample and retesting a change with pencil and paper.
