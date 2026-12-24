# Elicitation Methods Library

Named reasoning methods for structured second passes (after generation feels shallow, at Phase 2/4 decision points, or for high-stakes rethinking).

## How to Offer

Suggest 5 relevant methods with one-line descriptions; user picks one (or skips/reshuffles). Apply the method, show delta, and stop after 2–3 passes (diminishing returns).

## Analysis Methods

| Method | What to Do | Best For |
|---|---|---|
| **Pre-mortem Analysis** | Assume failure 6 months out; trace backward to causes, missed warnings, false assumptions. | Plans, architectures, PRDs (content quality here; solution validity in Phase 4) |
| **Constraint Removal** | Drop all constraints (budget, time, stack, team); design ideal; add back one by one to see which actually change the answer. | Early ideation, challenging "we can't do X" |
| **Gap Analysis** | Check what questions the artifact leaves unanswered for someone acting on it. | Specs, runbooks, docs, handoffs |
| **Time-Travel Test** | Evaluate today, in 6 months, and in 2 years (3× team); note what ages badly. | Architecture, API contracts, data models, tech choices |

## Adversarial Methods

| Method | What to Do | Best For |
|---|---|---|
| **Inversion** | Ask "How would I guarantee failure?" List paths and verify none exist. | Risk assessment, spec validation |
| **Red Team vs Blue Team** | Attack own work, then defend; alternate until exhausted. | Security designs, irreversible decisions |
| **Socratic Questioning** | Ask "Why?", "How do you know?", "What if opposite?" down to bedrock. | Requirements validation, "obvious" truths |
| **Devil's Advocate** | Argue the strongest case *against* the current approach. | Go/no-go decisions, architecture reviews |
| **Steel-Manning** | Find the strongest version of the opposing argument. | Controversial decisions, trade-offs |

## Perspective Methods

| Method | What to Do | Best For |
|---|---|---|
| **Stakeholder Mapping** | Re-evaluate from end user, maintainer, ops, business, new hire viewpoints. | PRDs, UX specs, API design |
| **Analogical Reasoning** | Force 3+ parallels from unrelated domains (nature, other industries). | Novel problems, creative blocks |

## Rules

1. **Named methods only** — never vague "let me rethink."
2. **One method per pass** — don't combine.
3. **Show the delta** — what changed and why.
4. **Diminishing returns** — suggest moving on after 2–3 passes.
5. **Never force** — always optional.
6. **Starters:** Pre-mortem (plans/specs), Socratic (requirements), Gap Analysis (docs).
