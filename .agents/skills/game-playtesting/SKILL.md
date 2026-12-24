---
name: game-playtesting
description: "Plan, run, or interpret tabletop/video game playtests: trace rules, test strategies and balance, or observe what players learn, choose, or feel."
metadata:
  lifecycle: "Prototype"
  created: "2026-12-08"
  review-after: "After the first one or two real playtests, check whether the evidence changed a design decision."
---

# Game playtesting

Start with the decision the test should inform (e.g., strategy viability vs. first-play discovery). Send crashes with known repro steps directly to defect triage.

## Set up a comparison

Record rules/build version, start state, audience, play question, prediction, disconfirming result, and observable win/loss criteria. Keep the slice small enough to reset.

| Evidence | Use |
|---|---|
| Written rules/cards/board | Trace legal moves by hand with state after each move. One legal win proves reachability; ruling out a win needs a bound or exhausted state space. |
| Build, save, or simulator | Run authorized tools with explicit move policies. From reset, compare intended strategy, alternative, and shortcut (matched seeds/draws for chance games). |
| Players / consented records | Observe target audience with ordinary materials. Note new vs. returning, visibility, and any help. Use for discovery, comprehension, and experience. |

Automated wins prove only what that policy achieved under those conditions; human reactions remain unknown without human evidence ([Holmgård et al.](https://arxiv.org/abs/1802.06881)). If decisive inputs are missing, deliver feasible checks plus a protocol for the open question.

## Observe a human session

Use an authorized session or shared record; disclose observation and allow stopping or declining recording.

1. Give a neutral prompt (e.g., standard first-run state or rulebook setup).
2. Log turn/timestamp, visible cue, action, and resulting state. Record any hint or rule ruling so assisted play stays identifiable ([Valve](https://www.gamedeveloper.com/design/the-cabal-valve-s-design-process-for-creating-i-half-life-i-)).
3. At a natural pause, ask intent and expectation; keep actions, player accounts, and your explanation distinct ([Bromley](https://www.stevebromley.com/blog/2015/01/06/some-things-ive-learned-about-moderating-playtesting-sessions/)).

## Decide and retest

Return: question, setup, prediction, evidence, and keep/change/investigate decision. Count only opportunities where the event could occur; separate player counts from attempts/runs. Report small-session failures with conditions (population rates require a suitable sample).

When revising, change one rule/cue/value where practical, log old vs. new, replay intended and shortcut cases, and check no viable choice vanished. Use fresh players for discovery and returning players for mastery. See [worked rules test](references/worked-rules-test.md) for a pencil-and-paper counterexample.
