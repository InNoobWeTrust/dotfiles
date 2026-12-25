---
description: "Load before delegating to balance tasks across native subagents, configured harnesses, free Zen quotas, and Go/Copilot pools."
globs: "*"
alwaysApply: false
trigger: model_decision
---

# Routing & Cross-Harness Quota Balance

Optimize **cost per passing task** across configured harnesses (`agy`, `opencode`, `pi`).

- **Native subagent first; delegate MCP cross-harness only:** For work belonging to the current harness, call that harness's native `subagent` tool directly. Never invoke the `delegate` MCP (`delegate_run`) with `harness` set to the harness you are already running in — spawning your own CLI through MCP is less efficient and worse UX (extra process/round trips, detached turn, no in-harness context or notifications). Use `delegate` MCP only to reach a **different** harness, or when the current harness lacks a capable non-GPT route ([direction eligibility](../docs/skills-and-rules/agent-routing-evidence.md)).
- **Selectors are routes, not transports:** Model selectors in the table below stay valid; choose them via the current harness's native `subagent` when they belong to that harness, and via `delegate_run` only when targeting another harness.
- **Discover first:** Check `delegate_status` (and `delegate_models`) for cross-harness readiness alongside native subagents; fan independent slices across ready harnesses, assigning current-harness slices to native subagents and cross-harness slices to `delegate_run`.
- **Zen free twins first:** Prefer `opencode/*-free` over `opencode-go/*` until exhausted (`"OpenCode Go is active. Switch to an OpenCode Go model to keep going."`), then switch to matching `opencode-go/*` (or Copilot during DeepSeek peak); stop retrying exhausted `*-free` for the session.
- **Go pool:** Shared monthly pool (20%/5h rolling, 50%/week). Restrict `beam-contributor` and `iceman-contributor-free` to non-sensitive atomic text only.

| Task class | Primary route(s) | Fallback / notes |
|---|---|---|
| Planning, arch, ambiguous debug, cross-family review | `agy` (Gemini 4 / Claude) | `opencode/deepseek-v4.1-flash-free` → `opencode-go/deepseek-v4.1-flash` (`#max`, off-peak) |
| Read-only tracing, PDFs, docs, screenshots, discovery | `opencode/muse-ember-1.1-free` → `opencode-go/muse-ember-1.1` (`#high`) | `opencode/mimo-v2.6-flash-free` for broad discovery; no fixes |
| Fan-out, extraction, tables, frontend/SVG, small settled edits | `opencode/hy4-flash-free` → `opencode-go/hy4-flash` (`Hy4.1 flash`, `#high`) | Thinking ON (`#high`) + checks; no hard multi-file SWE |
| Peak: targeted fixes, test repairs, small UI | `github-copilot/mai-code-2-flash` (`#medium`, 0.33×) | Weekday peak: `01:00–04:00` & `06:00–10:00 UTC` (`08:00–11:00` & `13:00–17:00 UTC+7`) |
| Peak: hard multi-file fixes, deep debug, build/UI | `github-copilot/mai-code-2` (`#high`, 1×) | Fixed cost on Legacy Pro; full regression tests |
| Off-peak: multi-file code, parallel loops, review | `opencode/deepseek-v4.1-flash-free` → `opencode-go/deepseek-v4.1-flash` (`#max`) | Best Go coding workhorse outside peak |

- **Stops:** Cost-per-correct-task governs. Unidentified routes = atomic-only (`rules/authority.md`). On quota limit: stop, reconcile side effects, check `delegate_models`, switch model/pool within the harness natively or move to a different harness; never retry the same harness through `delegate_run`.

Evidence: [Subagent Dispatch](../skills/subagent-dispatch/SKILL.md) · [routing evidence](../docs/skills-and-rules/agent-routing-evidence.md) · [benchmarks](../docs/quality-tooling/fleet-benchmarks.csv).
