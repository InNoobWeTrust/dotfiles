---
metadata:
  reviewed: "2026-12-19"
  review-trigger: "Explicit user direction change; revise atomic task fit after meaningful local outcomes"
---

# Agent routing evidence

| Reader contract | Scope |
|---|---|
| **Audience** | Maintainers of [OpenCode profiles](../../../.config/opencode/agents/) and [Pi profiles](../../../.pi/agent/agents/). See the [profile maintenance guide](../quality-tooling/agent-maintenance.md). |
| **Purpose** | Keep task-selection descriptions grounded in local outcomes, practitioner experience and benchmark evidence |
| **Boundary** | Routing guidance and local direction-eligibility policy, not universal rankings, model-access verification or permission enforcement |

## Selection decisions

| Profile group | Description emphasis | Basis and limit |
|---|---|---|
| GPT/Codex routes | Clear, atomic execution/materialization and factual verification against settled requirement docs and contracts; stop and return ambiguities or doc conflicts rather than inventing. Demoted from consequential decisions by operator policy | Operator policy (2026-12-06) after repeated local failures interpreting ambiguous intent, inventing requirements, and overriding requirement docs with poor choices; actual serving model governs aliases and hidden fallbacks |
| Sonnet 4.6 | Settled-interface execution; source-faithful edits for a specified reader | Local failures and execution/planning anecdote; not inability to design |
| MiMo / GLM Flash | GLM bounded screenshot-led implementation; MiMo profile retired 2026-12-26, so MiMo discovery and implementation trials are historical references only, not active routing | One practitioner account and divergent benchmarks, not unconditional endorsement |
| SubQ Savant 1.4 (both routes) | Clear, atomic execution first: planned multi-module patches, bounded fixes, test additions and scoped extraction, with the full relevant context and acceptance checks. Architecture, ambiguous diagnosis, whole-repo review and final review stay on another route | Operator direction (2026-12-19) plus one merged multi-commit PR and one practitioner thread; no coding benchmark or cost-per-correct measurement exists, so this is a priority preference, not a measured ranking. Long-context serving has reported stalls, so verify completion |
| Less-evidenced routes | Extraction, comparisons, small checked trials | Conservative allocation, not evidence of inability; no comprehensive per-model survey |
| Curated `ckey/*` family aliases | Family-level task fit; secondary bounded work under the current local preferences | Operator selects recent models within each corresponding family for price/performance; assess typical current-family behavior rather than require a fixed checkpoint. Individual-model scores are not measured alias averages |
| 2026-12-26 profile consolidation | Retire MiMo V2.6 Flash for overlap with read-only research routes and smaller context, and collapse the six-profile atomic-text cluster to Beam Contributor (primary checked text-only route) and Iceman free (bounded low-stakes tasks with undisclosed serving identity); retire Kilo Solar Mini, Kilo Glyph Cluster, OpenRouter Free (unidentified router) and the Go Iceman Contributor twin. Keep Muse Ember as one read-only cited-tracing niche with the free route preferred and paid Go as fallback; make Hy4.1 Flash the paid default for settled high-volume routine execution and narrow DeepSeek V4.1 Flash to hard scoped multi-file implementation, architecture/contract decomposition and skeptical code-quality review | Console 30-day spend was $10.6569: GLM-5.3 Flash $4.923 (46.2%, profile already removed), DeepSeek V4.1 Flash $4.561 (42.8%, $0.00286/request), Hy4 Flash $1.133 (10.6%, $0.00084/request) and Muse Ember $0.040 (0.4%, $0.00101/request); free requests were 1,625 SubQ Savant, 392 MiMo, 120 Hy4 and 81 Muse. Cost-per-request is a price proxy only; no measured cost-per-correct-task exists for Hy4.1 or Muse. models.dev metadata: Hy4 Flash $0.07/$0.281 per Mtok, 1M context/65.5K output, released 2026-11-30; Muse Ember $0.07/$0.35, 1M/270K, released 2026-12-16 with text/image/video/PDF; MiMo free 200K/32K, released 2026-09-22, Vals Terminal-Bench 4.0 24.24 |

**Documentation is a separate competence.** No located report measures technical-document audience fidelity or context leakage across these routes. Extraction, summarization and coding scores do not qualify whole-document ownership; stronger implementation routes also need an explicit reader, outline and source boundary.

Descriptions guide selection; the direction-eligibility policy separately bounds who may propose or decide consequential direction. Neither changes native permissions, model IDs, variants or primary-agent settings; existing read-only review/perception boundaries remain unchanged.

## Local direction-eligibility policy (2026-12-06)

Use the [direction gate](../../AGENTS.md) and `rules/authority.md` to assess each assignment. Under explicit operator policy, GPT/Codex and unidentified routes are demoted from consequential decisions, and non-GPT routes (including capable Chinese/open-weight models) are preferred over GPT for interpretation, design, validation, and decision roles.

| Route | Current local assessment | Basis and limit |
|---|---|---|
| GPT/Codex & unidentified routes (`openai/gpt-*`, `openrouter/~openai/gpt-*`, Codex/OpenAI harnesses without confirmed non-GPT serving model, `openrouter/auto`, `openrouter/free`, or unidentified aliases/fallbacks) | Clear, atomic execution and factual verification against settled requirement docs and contracts only; prohibited from ambiguity resolution, architecture/design proposals, independent direction validation/challenge, decisions, and approvals | Operator prohibition (2026-12-06) after repeated failures interpreting ambiguous intent, inventing unstated requirements, and overriding requirement docs; benchmarks or local successes do not restore eligibility. Only explicit user instruction changes this row |
| Current-harness non-GPT main or subagent (Gemini 4, Claude, DeepSeek, GLM, or capable Chinese/open-weight models) | Preferred first when the current harness provides a capable non-GPT route, subject to task-fit evidence and primary non-self-ratification rules | Operator preference over GPT for consequential judgment; require a usable route and evidence for the specific role |
| Cross-harness external delegation (`delegate` MCP) | Required fallback when the current harness runs on GPT or lacks a capable non-GPT route: delegate proposals, validation, or architectural decisions to a configured external harness checked via `delegate_status` / `delegate_models` exposing Gemini 4, Claude, DeepSeek, or GLM | Preserves non-GPT decision ownership across harnesses; configuration alone is not access or quota proof |
| Decision-support capability | Advisory input or applicable authority for meaningful in-scope alternatives only when the call's documented `model` field is verified non-GPT; discard for direction if GPT, GPT-resolving alias, or unidentified | Cannot replace the direction proposal or original-source validation; internal provider mix creates no agent direction role |

Require a usable route and evidence that it can perform the proposed role; profile labels and benchmarks alone are not enough. Record the serving model and any gaps in evidence, including uncertainty about aliases or fallbacks. Leave a role unfilled when the evidence does not support the assignment; when no eligible non-GPT route is usable, block affected direction as `INCOMPLETE` rather than substituting GPT.

Consequential direction requires an eligible proposal, separate validation against the original sources, and a decision by the applicable authority. The proposer cannot validate its own proposal; a deciding architect or the user may validate if they did not author it. Cross-family independence remains mandatory where the plan/design/audit challenge gate applies; for direction validation, prefer another eligible non-GPT family when available, and use a separate eligible non-GPT instance of the same family only when no other eligible family is usable (recording the limitation).

The primary records and executes the decision and cannot self-ratify. A GPT/Codex primary may coordinate, gather verified facts, and execute settled atomic slices only after eligible non-GPT routes supply the proposal, validation, and decision, passing the original request and requirement docs without preselected framing; GPT-origin recommendations are evidence at most, never a direction proposal. Neither route selection nor decision support grants permissions or replaces human approval for reserved decisions. Mechanical steps already settled by an explicit source need no direction round.

## Practitioner evidence

These anecdotes are not controlled trials; harness, effort, context and task differences limit transfer. Hacker News comment bodies were read through the public Algolia API; Reddit rows are **search snippets only** because page retrieval was blocked. Votes and aggregations are not independent confirmation.

| Source | Observed experience | Routing implication and caveat |
|---|---|---|
| [X: SubQ Savant free use, 2026-12-18](https://x.com/yuhasbeentaken/status/2133889164021993770) | One user reports a week of 8+ hour daily agentic coding without a usage hit, low context rot over long sessions, and would staff it as dispatcher, lead, engineer and scout while reserving final review for a frontier model | Supports sustained free-tier use and long-session consistency as claims only; single unpaid opinion, no tasks or checks shown, route not identified, and it says nothing about correctness |
| [HN: Laravel CRM rewrite, 2026-03-15](https://news.ycombinator.com/item?id=47392363) | Augment CLI user separates Sonnet 4.6 execution/speed from GPT planning/comprehension; API/spec-first paired work helped | Supports settled-contract execution, not equivalence to the Copilot harness |
| [HN: four-model C++ review, 2026-10-17](https://news.ycombinator.com/item?id=50129977) | DeepSeek 4.1 and Sol models found different relevant defects; DeepSeek also raised an irrelevant issue; Sol 6.1 found more relevant issues in this example | Counterevidence to a universal DeepSeek review ranking; different serving setups and one codebase |
| [HN: MiMo / GLM roles, 2026-10-08](https://news.ycombinator.com/item?id=50002919) | User settles on MiMo 2.6 Flash for discovery/research and GLM 5.3 Flash for implementation | Historical, not active routing: MiMo profile retired 2026-12-26. Task-specific signal, not proof of either configured free endpoint's reliability |
| [HN: Laguna XS 2.1, 2026-10-06](https://news.ycombinator.com/item?id=49982882) | Routine coding worked well with a local 6-bit model in pi-dev | Supports small checked coding tasks; not validation of Kilo serving or the larger S variant |
| [HN: Terra context limits, 2026-08-01](https://news.ycombinator.com/item?id=49137105) | Generally positive report, but loops and bad choices as context fills | Keep investigations focused; family-level evidence, not identification of the current `latest` alias |
| [Reddit: DeepSeek scope/validation failures, 2026-09-11](https://www.reddit.com/r/opencode/comments/1wd8rn5/is_deepseek_41_flash_not_as_good_as_glm_53_kimi/) — snippet only | User reports easy-win tests and claimed end-to-end validation without a live run; uses a separate reviewer | Model choice does not waive scope or evidence checks; page body unavailable |
| [Reddit: Sonnet Copilot thinking loop, 2026-03-06](https://www.reddit.com/r/GithubCopilot/comments/1rmqchq/claude_sonnet_46_in_copilot_keeps_thinking_for_20/) — snippet only | Reported architecture deliberation ended at a token limit without code | Caution for open-ended planning, not a general capability verdict; single reported incident |

[Anthropic's April 23 postmortem](https://www.anthropic.com/engineering/april-23-postmortem) reports effort-default and verbosity-prompt changes affecting coding quality, including Sonnet 4.6. This vendor report illustrates a harness confound, not a model comparison.

## Benchmark references

Scores are percentages from Vals pages checked on 2026-10-20, not local measurements. Compare like versions/settings only, not an overall rank. These are not results for the configured OpenCode/Copilot/free endpoints or effort variants.

| Published model | Retained description scores | Qualification |
|---|---|---|
| [DeepSeek V4.1 Flash, September checkpoint](https://www.vals.ai/models/deepseek_deepseek-v4.1-flash) | Terminal-Bench 2.1 **74.53**; Vibe Code v1.1 **84.74** | T-B value appears in the September update, across three full trials; update states high effort, temperature 1. Not the separate [1017 checkpoint](https://www.vals.ai/models/deepseek_deepseek-v4.1-flash-1017); free-route checkpoint not verified |
| [Sonnet 4.6](https://www.vals.ai/models/anthropic_claude-sonnet-4-6) | Terminal-Bench 2.1 **57.30**; Vibe Code v1.1 **51.48**; Code Migration **39.89** | [Vibe leaderboard](https://www.vals.ai/benchmarks/vibe-code) also reports **55.77** with Claude Code, versus **51.48** with OpenHands; neither is Copilot |
| [GPT-6.1 Sol](https://www.vals.ai/models/openai_gpt-6.1-sol) | Terminal-Bench 4.0 **55.05**; Code Migration **65.12**; ProofBench v1.1 **99.00** | Model-level references repeated across profiles, **not measurements of high, medium or xhigh**; exact effort/harness metadata not recovered from the fetched model page |
| [GLM 5.3 Flash](https://www.vals.ai/models/zai_glm-5.3-flash) | Terminal-Bench 4.0 **37.37**; Vibe Code v1.1 **30.76**; MMMU Pro **86.01** | Multimodal score is not evidence of technical writing or application completeness |
| [MiMo V2.6 Flash](https://www.vals.ai/models/xiaomi_mimo-v2.6-flash) | Terminal-Bench 4.0 **24.24**; Vibe Code v1.1 **78.96**; Code Migration **40.93** | Historical reference only; MiMo profile retired 2026-12-26 and is not an active route. Stronger result on one benchmark does not erase weaker performance on another |

DeepSeek's old **Terminal-Bench 2.1 85.0** and **DeepSWE v1.1 65.5** were unreconciled: replace the former with the sourced Vals value and remove the latter. Sol's old **max** qualifier was unverified; retain model-level references, not configured-effort results. Missing scores stay unknown.

## Reassess from outcomes

Revise task fit from checked deliveries, especially audience fidelity, integration consequences and review false positives. Distinguish checkpoint, harness and scope; free-tier labels measure neither quality nor uptime. Description checks cannot prove improved acceptance or future caller compliance.

[Back to Skills & Rules Engineering](INDEX.md)
