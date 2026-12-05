= Cross-Skill Audit & Integration Candidates (Research-Phase)

#block(
  fill: rgb("#fff8e8"),
  stroke: (left: 2.5pt + rgb("#b45309"), rest: 0.4pt + luma(220)),
  inset: 7pt,
  radius: 2pt,
  width: 100%,
  breakable: false,
)[
  #text(weight: "bold", fill: rgb("#b45309"))[Research Status — No Non-Requested Skill Edits Applied]\
  Per the research-first workflow, this chapter records tool-verified gaps across existing `.agents/skills/` and candidate integration homes. Only the requested Typst filename instruction fix in `technical-communication` and `docs/README.md` was applied; no reasoning-skill edits should occur until the maintainer reviews this map.
]

== 1. Complete Technique-to-Skill Mapping Matrix

Coverage status below is grounded in repository inspection of `.agents/skills/` (`Covered` = explicit method/check exists; `Partial` = named or briefly stubbed without full operational steps; `Missing` = absent from that workflow).

#table(
  columns: (0.9fr, 1.2fr, 0.55fr, 1.15fr, 1.2fr),
  table.header([Module & Technique], [Current Repo Evidence], [Status], [Candidate Skill Owner(s)], [Agent Failure Mode Prevented]),
  [M1: System-2 Stop (4 signals) & >4-factor externalization], [`rules/reality-check.md` (tripwires); `working-principles` ref], [Partial], [`working-principles`, `subagent-dispatch`], [Acting on fluent first impulse; dropping constraints in long prompts],
  [M1: Feynman jargon-free self-test; 4-line Thinking Journal], [`working-principles/references/reality-grounded-thinking.md` (partial)], [Missing], [`technical-communication`, `memory-techniques`], [Jargon masking ignorance; hindsight rewriting failed plans],
  [M1: Kahneman–Klein 3 trust conditions], [Absent outside research note], [Missing], [`working-principles`, `investment-assessment`], [Trusting pattern-matching in noisy/low-feedback domains],
  [M2: 6 Socratic question types & ordering], [`investigation/references/elicitation-methods.md` (3 lines)], [Partial], [`working-principles` (`planning.md`), `investigation`], [Interrogating "why" prematurely or missing meta-question],
  [M2: Operational definitions + 2-sided counterexamples; Paul–Elder 4 standards], [Brief mention in `reality-grounded-thinking.md`], [Missing], [`working-principles`, `code-craft` (`spec-changes.md`), `technical-communication`], [Debating ambiguous labels ("fast", "clean") without testable criteria],
  [M3: See/Think/Wonder; Argyris 7-rung Ladder of Inference], [Brief mention in `reality-grounded-thinking.md`], [Missing], [`investigation` (`diagnosis.md`), `reviewer` (`core-review.md`)], [Treating inferences as tool facts; confirmation loop filtering logs],
  [M3: Naive realism & Rapoport 4-step steelman rule], [Brief mention in `reality-grounded-thinking.md`], [Missing], [`reviewer`, `team-operating-model` (`deliberation.md`)], [Dismissing valid codebase/user constraints as "wrong"],
  [M4: Standard form + Bridge & Inversion assumption tests], [`reality-grounded-thinking.md`], [Partial], [`reviewer` (`sub-reviewers/findings-skeptic.md`), `investigation`], [Accepting slick prose arguments with fatal unstated bridges],
  [M4: Affirming the consequent; 4-step critique], [`reality-grounded-thinking.md`], [Partial], [`investigation` (`diagnosis-principles.md`), `reviewer`], [Symptom X observed -> blindly patching cause X],
  [M5: Top 5 Fallacy Breakers; Active debiasing (3 wrongs, pre-commit pivot, blind estimates)], [`research-discovery` (`scientific-anti-sycophancy.md` partial)], [Partial], [`reviewer`, `team-operating-model` (`deliberation.md`), `research-discovery`], [Agreement bias, anchoring on first prompt suggestion, groupthink],
  [M6: 5-tier Evidence Ladder; SIFT lateral reading; AI fluency trap], [`working-principles/references/research.md` (general); `research-discovery`], [Partial], [`research-discovery` (`source-evidence.md`), `reviewer`, `technical-communication`], [Treating anecdotes, secondary summaries, or confident AI text as proof],
  [M6: 5 Number Questions + 3 Traps (rel/abs, mean/median, regression to mean)], [`reality-grounded-thinking.md` (brief)], [Partial], [`technical-communication` (`data-narrative.md`), `ml-training`, `investment-assessment`], [Misleading %, skewed averages, chasing regression noise],
  [M7: Gap vs. Symptom vs. Pre-baked solution; 5 Reframing angles], [`investigation` (5 Whys exists); `reality-grounded-thinking.md`], [Partial], [`investigation` (`define-and-debug.md`), `working-principles`, `code-craft`], [Implementing user/agent's pre-baked fix for the wrong problem],
  [M7: MECE issue tree + Hypothesis-driven branch pruning], [Absent in `investigation/references/`], [Missing], [`investigation` (`diagnosis.md`, `root-cause-frameworks.md`)], [Boiling the ocean (reading every file) instead of pruning branches],
  [M8: Diverge/Converge separation; Double Diamond; Quantity → Quality], [`research-discovery/references/ideation-phases.md` (partial)], [Missing], [`research-discovery`, `architecture-design`, `ui-ux`], [Killing novel options by critiquing during generation],
  [M8: Diehl–Stroebe silent brainwriting; full SCAMPER + cross-domain borrowing; 2×2 Impact×Effort + prototype], [1-line SCAMPER table in `ideation-phases.md`], [Partial], [`research-discovery`, `team-operating-model` (`deliberation.md`)], [Sequential anchor lock-in among workers; shallow local fixes],
  [M9: Duke Resulting; Bezos 2-way vs. 1-way doors], [1-line node in `fitness-functions.md`], [Partial], [`decision-methods`, `architecture-design`, `code-craft`], [Over-ceremony on reversible edits; reckless edits on irreversible schemas],
  [M9: Heath option widening (`>=3`); Pre-weighted matrix; EV + Ruin constraint], [Absent in `decision-methods`], [Missing], [`decision-methods` (`consultation.md`), `investment-assessment`], [Binary framing; post-hoc weight fiddling; positive-EV ruin bets],
  [M9: Zero-base sunk-cost test; 10-10-10; Epictetus; Klein Pre-mortem + stop trigger], [Pre-mortem in `solve-and-challenge.md` & `adversarial.md`], [Partial], [`code-craft`, `decision-methods`, `investigation`], [Continuing failing patches due to sunk cost ("cố đấm ăn xôi")],
  [M10: Meadows structure > actors; 4-layer Iceberg], [Iceberg in `root-cause-frameworks.md` & `report-template.md`], [Partial], [`investigation`, `architecture-design`, `code-craft`], [Patching surface incidents while leaving broken structure intact],
  [M10: Stocks & flows asymmetry; Feedback polarity (`+/-` counting) & delays; 12 Leverage points], [Absent across skills], [Missing], [`architecture-design`, `investigation` (`performance-diagnosis.md`), `distributed-systems-operations`], [Retrying/speeding up inside a reinforcing rework loop; lag over-steering],
  [M10: Second-order effects & Hanoi rat-tail proxy gaming], [`decision-methods` (`strategic-interaction.md` partial)], [Partial], [`code-craft` (`testing.md`), `reviewer`, `decision-methods`], [Optimizing tests/linters/metrics while breaking real goals],
  [M11: Numerical % calibration; Outside view vs. Inside view Planning Fallacy], [Absent across skills], [Missing], [`decision-methods`, `working-principles` (`planning.md`), `technical-communication`], [Summing optimistic step estimates; vague "likely/probably" hedging],
  [M11: Bayesian natural frequencies & base-rate neglect; Brier score; Knightian risk vs. uncertainty], [Absent across skills], [Missing], [`decision-methods`, `investment-assessment`, `ml-training`], [Treating rare-event signals as 90% certain; fake precision under uncertainty],
  [M12: Axelrod/Rapoport Tit-for-Tat (Nice, Retaliatory, Forgiving, Clear)], [Absent in `strategic-interaction.md`], [Missing], [`decision-methods` (`strategic-interaction.md`)], [Zero-sum escalation or naive one-sided cooperation],
  [M12: 3-Scenario Robustness (Favorable/Base/Adverse) + optionality + early indicators], [Absent across skills], [Missing], [`architecture-design`, `decision-methods`, `investment-assessment`], [Fragile single-future architecture locked into irreversible commitments],
  [M12: Janis Groupthink countermeasures; Microsoft/CMU 3 AI Co-Thinking rules], [`reviewer` core blinding exists; groupthink rules missing], [Missing], [`team-operating-model` (`deliberation.md`), `subagent-dispatch`], [Parallel workers echoing prompt bias; blind acceptance of fluent drafts],
  [Conclusion: 4-part `When / I will / Because / Evidence` habit rules], [`rules/reality-check.md` (compact 7 tripwires)], [Partial], [`working-principles`, `skill-author`], [Bloated non-actionable slogans instead of verifiable reflexes],
)

== 2. Skill-by-Skill Impact & Integration Recommendations

Rather than stuffing all 35+ techniques into `AGENTS.md` or a single monolithic reference, each skill should absorb only the methods belonging to its domain so they load _just-in-time_:

1. *`investigation` (Root-Cause & Problem Framing):* Already owns `5 Whys`, `Iceberg`, and `Pre-mortem`. _Add:_ MECE arithmetic issue tree with hypothesis-driven branch pruning (avoid reading entire repos), See/Think/Wonder + Ladder of Inference (stop confirmation loops in log analysis), Affirming-the-Consequent warning, and feedback-loop polarity counting (`+`/`-`) + delay awareness for performance/rework spirals.
2. *`research-discovery` (Ideation & Evidence):* Already lists `SCAMPER` in a 1-line table. _Add:_ Double Diamond + strict Diverge-before-Converge rule, Diehl–Stroebe silent parallel ideation, cross-domain structural borrowing, 5-tier Evidence Hierarchy, SIFT lateral reading (`Stop → Investigate → Find → Trace`), and the 5 Number Questions + 3 Traps.
3. *`decision-methods` (Choices & Strategic Interaction):* Currently covers consultation plumbing and basic game theory. _Add:_ Duke's _Resulting_, Bezos's two-way vs. one-way doors, Heath option widening (`>=3` options), pre-weighted scoring + ruin-constrained EV, Zero-Base sunk-cost test + 10-10-10 + Epictetus, Outside View reference classes, Gigerenzer natural frequencies, Knightian 3-Scenario Robustness with optionality/indicators, and Axelrod's Tit-for-Tat criteria.
4. *`reviewer` (Independent Critique & Debiasing):* Already enforces source-first two-way review and adversarial pre-mortem. _Add:_ Argument Standard Form + Bridge/Inversion assumption tests, Rapoport's 4-step steelman critique, the 5 Fallacy Breakers, active debiasing checks (3 failure reasons, pre-committed change condition), and the AI-fluency warning (`confident prose != tier-1 evidence`).
5. *`team-operating-model` & `subagent-dispatch` (Multi-Agent Deliberation):* _Add:_ Janis Groupthink countermeasures directly into worker orchestration—collect *blind independent worker drafts* before cross-sharing (Diehl–Stroebe brainwriting), have the orchestrator/senior voice speak _last_, assign a dedicated flaw-finder role, and encode the Microsoft/CMU 3 AI Co-Thinking discipline (independent baseline first → adversarial critique → evidence-ladder verification).
6. *`architecture-design` (System Boundaries & Long-Term Durability):* _Add:_ Meadows' Stocks/Flows asymmetry, reinforcing vs. balancing loops, 12 Leverage Points (preferring rules/information/goals over parameter tweaks), Outside View estimation for migrations, and 3-Scenario Robustness + two-way-door optionality for irreversible interfaces.
7. *`technical-communication` (Clarity & Data Integrity):* _Add:_ Feynman jargon-free test and Paul–Elder 4 intellectual standards (clear, accurate, specific, relevant), numerical `%` over vague probability adjectives, and the 5 Number Questions + 3 Traps (`relative vs. absolute`, `mean vs. median`, `regression to mean`) in `data-narrative.md`.
8. *`code-craft` (Implementation Discipline):* _Add:_ Problem-gap vs. pre-baked-solution check before accepting a requested patch, Zero-Base sunk-cost stop after failed fix attempts, recognizing reinforcing rework loops, and the Hanoi rat-tail proxy-gaming check (passing tests/linters must never defeat the real requirement).
9. *`memory-techniques` (Calibration & Learning):* _Add:_ Optional 4-line anti-hindsight *Thinking Journal / Forecast Calibration* format (`Facts | Prediction % | Basis | Actual Outcome`) supporting monthly Brier-style calibration reviews in `Capture`/`Consolidate`.
10. *`working-principles` & `investment-assessment`:* Upgrade `reality-grounded-thinking.md` from a summary into a concise *router* pointing to the exact module principles (while preserving bundle portability), and ensure `investment-assessment` cross-checks Kahneman–Klein intuition limits, base rates, ruin-constrained EV, and 3-scenario survival.

== 3. Next Decisions Needed Before Editing Skills

1. *Scope:* Should we promote changes across *all 10 domain skills* in phased batches (e.g., Batch A: `investigation`, `decision-methods`, `reviewer`, `team-operating-model`; Batch B: `research-discovery`, `architecture-design`, `code-craft`, `technical-communication`, `memory-techniques`, `investment-assessment`), or prioritize a specific subset first?
2. *Depth vs. Token Budget:* Confirm whether each skill receives compact `references/` sections (keeping `SKILL.md` routers under ~150 lines) so progressive disclosure stays intact.
3. *Rule Calibration:* After skill integration, verify whether `.agents/rules/reality-check.md` should stay at its 7 `When -> Do` reflexes or adjust its `Methods:` links to point to the promoted skill references as well.
