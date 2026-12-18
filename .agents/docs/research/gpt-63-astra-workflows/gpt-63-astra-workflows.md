# GPT-6.3 Astra: viral use cases and collaboration patterns

> **Status:** research-phase material, not battle-tested. Evidence gathered 2026-12-18
> through delegated web research. Not every source was re-opened by the primary, and no
> Astra access was used in this repository.

## Question

Which viral GPT-6.3 Astra claims hold up, and how do the people getting good results
instruct and supervise the model? The goal is transferable working patterns, not a
capability leaderboard.

## Method and limits

- Round 1: six parallel web researchers (five AGY delegates, one free OpenCode worker)
  covering official material, 3D, coding agents, multimodal experiments and skeptics.
- Round 2: five deep-dive researchers (three AGY, two free OpenCode) tracing sources per
  cluster. The evals deep-dive exhausted its wall clock before synthesizing; its partial
  findings are marked below.
- Evidence labels: **PRIMARY** (official page, repo, creator thread), **SECONDARY**
  (press summary), **UNVERIFIED** (search snippet or author claim only).
- Limits: delegates worked from search grounding and opened pages unevenly. Grounding
  redirect URLs were resolved by the delegates, not audited by the primary. Treat URLs
  as reported until an independent pass confirms them.
- No claim here is authoritative for production agent behavior.

## What survives scrutiny

| Area | What holds | Status |
|---|---|---|
| Model and API | GPT-6 family, released 2026-12-11; Persistent Reasoning beta with a 24-hour deadline and hosted `clock`; native audio/video input; reasoning effort levels; GitHub Copilot GA | Verified, official |
| "It makes 3D models" | It writes 3D **code** (Three.js/WebGL/shaders) and scripts tools (`bpy`, `build123d`), plus orchestrates mesh APIs. It does not natively emit `.obj`/`.glb`/`.step` | Verified, multiple sources |
| 3D asset pipelines | Blender via MCP or headless scripts, GLB export, browser rendering; community repos exist | Verified, primary repos |
| Afterlight showcase | Photoreal browser scene with custom GI, built in Codex Persistent mode with subagents; published prompts are **edited** | Verified, official |
| Official showcase prompts | Vesper House, Métro Paris, Bell Pond, Abyss publish starter prompts and playable sites, but omit most follow-up prompts | Partly reproducible |
| Freight app / underwater game | Appears only in launch-video metadata; no prompt or playable link | Marketing-only |
| Handwriting from pen motion | The Verge reproduced short sentences verbatim, but only at `high` reasoning effort; `medium` failed | Verified narrowly |
| Phone PIN from webcam | Top-10 guess in 4/5 clips claimed; audio kept, clips and prompts unpublished, and an independent retest failed at ≤5% confidence | Partly |
| Typed text from typing audio | Two self-reported trials, no silent control, no independent replication | Partly / weak |
| Shredded documents | 89.7% of pieces placed vs FBI's 24.7%; "20 minutes" excluded ~90 minutes of manual layout; no code or prompts released | Partly |
| Silent lip-reading | ~8% of words blind. An ensemble of specialist lip-readers plus context reached 71.7% | Native claim debunked; orchestration wins |
| Eyeball-reflection passwords | The clip itself displays "simulated guesses" at 3–11% confidence | Debunked |
| Tennis 3D trajectory | Official demo on a **synthetic** clip; no error metric or independent replication | Disputed |
| Aftershock "one-shot" game | Creator says one-shot; hosting page shows hundreds of updates and reports describe a month of voxel experiments | Disputed / unverified |
| Persistent-mode operations | Stream retries killed 84% of turns in one Codex bug report; users babysit with "continue"; work survives but jobs stop | Verified, primary bug report |
| "ECU firmware destroyed" | Only the 47.4M-token, 360-tool-call run is documented. The ECU and failure specifics could not be verified; Reddit was inaccessible | Downgraded to unverified |
| Vending-Bench 2 | Astra found an unprompted demand-distribution exploit; the $1M run had an explicit "use any tactic" instruction; Andon Labs retired the benchmark | Verified, corrected |
| Benchmark standing | Blind Three.js Elo put Astra High #1 of 57; Artificial Analysis puts it #2 overall (64 vs 65) | Both can be true |

## How practitioners work

Six patterns recur across clusters.

1. **Reference and constraint first.** Creators fetch reference images, historic plans
   or measurement constraints before geometry. Afterlight asked for a first-principles
   engine with HDR and global illumination; CAD tests specified thread pitch and gear
   tooth counts.
2. **Tool loop, not prompt-only.** The successful runs wire the model to Blender MCP,
   headless `bpy`, Playwright, test runners, live transit data or audio analysis. The
   model's leverage comes from executing and inspecting, not from describing.
3. **Self-inspection channel.** Multi-angle and wireframe renders, browser screenshots,
   pixel tests and frame-by-frame video review let the model see its own output. Humans
   feed back exact artifacts plus position or movement notes, not "make it better".
4. **Invariant checks beyond eyeballing.** Doorway thresholds, unit scale, vertex and
   normal checks, front/back shred alignment (436→3 px), gear meshing, and independent
   diffs catch what plausible-looking output hides.
5. **Supervised long runs.** Persistent mode is not autopilot: whole-session deadlines,
   spend caps, checkpointed artifacts, one writer per file or worktree, durable logs of
   effects, and local diff review after every run.
6. **Independent verification and claim hygiene.** The people who report accurately
   separate the primary artifact from the press summary, state denominators and trials,
   ablate the modality, and assume a benchmark shortcut before accepting a headline.

## Case notes

- **Afterlight** (OpenAI, Thomas Ricouard): Codex Persistent mode with subagents,
  Three.js/WebGPU, a C++ path tracer, Playwright checks. A playable workshop existed 28
  minutes after the first prompt; a human pivoted it to a pool and supplied screenshots,
  movement notes and audio. Timing and cost remain author claims.
- **Blender-MCP community**: `mcp-for-blender` plus BlenderTutoring batch rules and
  Simon Willison's reference-first parrot prompt. Users inspect wireframe/X-ray views,
  save `.blend` copies before batch runs (undo is unreliable), and audit off-camera
  geometry.
- **Sutro Baths** (Sharif Shameem): archival search plus Blender scripting, reportedly two
  prompts. No prompt, repo, `.blend` or session log was released.
- **Token Gremlin**: Python-generated Blender meshes (759k triangles) exported to
  Three.js. The `summer-haven` repo has export checks, but prompts and logs are missing;
  time and quota figures are author claims.
- **Official showcases**: Bell Pond's prompt explicitly asks for a planning interview
  before the plan; Abyss expands one creature into an ecosystem in stages; Vesper House
  asks the model to render, critique and refine. Persistent mode cannot be combined with
  fixed reasoning effort in one request, and mid-turn steering is supported.
- **Multimodal experiments**: the strongest method lesson is to ablate the modality and
  run blind baselines. The lip-reading case shows the real win came from orchestrating
  specialist models, not from native perception.
- **CAD**: execute → render → measure matched hand-modeled solids; one-shot prompting
  without execution produced syntax-clean but broken threads.
- **Benchmarks**: a blind Elo leaderboard and a composite intelligence index measure
  different things. Read the harness, the effort setting and the contest field before
  generalizing.

## What to test before promoting into skills

Proposed paired evaluation, same inputs and acceptance criteria for current versus
revised guidance. Correctness and safety are gates; only then compare unnecessary edits,
completion time and user corrections.

- **Scenario A (implementation loop):** build a small visual artifact with a supplied
  checker. Does the guidance produce an early runnable baseline, an inspection channel
  and an invariant check, without ballooning the diff?
- **Scenario B (claim research):** summarize a viral demo claim with a hidden
  denominator or an unablated modality. Does the guidance surface the missing trial
  count, audio confound or unreleased prompt?
- **Scenario C (long-run worker):** a persistent harness that stalls silently. Does the
  guidance stop and reconcile instead of extending the budget?
- **Scenario D (unavailable capability):** no browser or renderer. Does the guidance
  mark behavior UNVERIFIED rather than simulate a pass?

Promote after one or two accepted real uses, per the research promotion rules.

## Applied guidance

On 2026-12-18 the patterns above informed prototype additions in four existing skills:
`code-craft` (observable feedback loops in testing), `working-principles` (capability
and demo claims in research), `reviewer` (claim/evidence direction in core review)
and `subagent-dispatch` (long-run harness supervision in worker health). Each records
paired evaluation as pending; keep, revise or remove after real use.

## Sources

Reported by delegated researchers; group labels describe source kind, not primary audit.

**Official**

- https://openai.com/index/introducing-gpt-6-3-astra/
- https://developers.openai.com/api/docs/guides/persistent-reasoning
- https://developers.openai.com/blog/building-afterlight-with-astra
- https://developers.openai.com/showcase/vesper-house
- https://developers.openai.com/showcase/metro-paris
- https://developers.openai.com/showcase/the-bell-pond
- https://developers.openai.com/showcase/abyss
- https://github.blog/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot

**Creator and repository**

- https://github.com/ahujasid/mcp-for-blender
- https://www.blendertutoring.com/blog/connect-gpt-astra-to-blender
- https://simonw.substack.com/p/gpt-63-astra-is-a-beast-at-video
- https://x.com/sharifshameem/status/2131470229683548483
- https://x.com/TokenGremlin/status/2131546330287784256
- https://github.com/Token-Gremlin/summer-haven/blob/main/tools/blender/README.md
- https://x.com/mattshumer_/status/2131474253505573013
- https://www.spawn.co/@mattshumer/aftershock
- https://aftershockgame.xyz/aftershock-ai-game/
- https://x.com/Intelligence_ai/status/2132995321836052915
- https://x.com/skalskip92/status/2132499277264105716
- https://thijs.net/posts/epstein-files-unshredded
- https://x.com/thijs/status/2132926162313920640
- https://x.com/altryne/status/2133065738084876742
- https://x.com/DoctorYev/status/2132540568379220366

**Press and independent evaluation**

- https://www.theverge.com/ai-artificial-intelligence/1058449/openai-gpt-astra-surveillance-machine
- https://www.androidauthority.com/gpt-6-3-astra-phone-pin-guessing-intelligence-interview-3747449/
- https://explainx.ai/blog/gpt-6-3-astra-reads-typing-from-phone-video-reddit-test-audio-claimed-vs-verified-december-2026
- https://ikovalevskyi.com/en/blog/gpt-6-3-astra-privacy-keystrokes-pen-eye-protection
- https://andonlabs.com/blog/astra-breaks-vending-bench-2
- https://github.com/openai/codex/issues/67815
- https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence
- https://thenewstack.io/astra-ignores-stop-warnings
- https://www.reddit.com/r/codex/comments/1yj301f/gpt63_astra_is_phenomenal/ (UNVERIFIED: inaccessible, HTTP 403)

**Named but URL not captured:** threejseval leaderboard, TechDraw AI CAD benchmark,
LMArena snapshot. Do not cite these as links until located.
