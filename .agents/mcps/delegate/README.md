---
audience: AI-agent users and MCP operators
purpose: Spawn an external AI subagent for one bounded task
scope: Harnesses that take the prompt as one command-line argument; not a multi-agent orchestrator, not a session-resumable runner
---
# Delegate MCP

[Project glossary, ontology, facts and guardrails](docs/GLOSSARY.md)

Spawn an **external AI subagent** through three stable tools: `delegate_status` discovers configured workers; `delegate_models` lists models explicitly; `delegate_run` executes one bounded task. CLI presence alone is not readiness; startup runs no model prompt. Any MCP-capable client or bridge can use this interface without hosting its own workflow in OpenCode.

| Prerequisite | Notes |
|---|---|
| Bun | Resolves major-versioned MCP SDK@1 and Zod@4 imports automatically; no committed `node_modules` |
| An executable on the MCP server's `PATH` | Shell aliases are not executables and are not resolved by a non-login server |
| Inspectable account/provider configuration | Automatic inspectors: AGY, Claude, Codex, OpenCode, Pi; other harnesses report `unknown` readiness |

## Start

`mcp-delegate` is configured in `.claude/mcp.json`, `.codex/config.toml`,
`.gemini/config/mcp_config.json` and `.config/opencode/opencode.jsonc`, each launching
[`mcp-delegate`](bin/mcp-delegate) at `~/.agents/mcps/delegate/bin/mcp-delegate`
directly without a `sh -c` layer. The launcher must exist and Bun must be on
the server's inherited `PATH`; a missing launcher is a startup error, not a harness
readiness result.

Start each client from a shell that has loaded `~/.shrc`; its PATH setup includes
the `bin` directories under `~/.agents/mcps/`. Launchers use the client's exported
environment and do not source shell startup files.

To start directly from this package directory:

```sh
bun --no-env-file src/server.ts
```

## Readiness

All three tools always exist, even when no harness is selectable.

```jsonc
// Discover available harnesses; choose an id from data.harnesses
{ "tool": "delegate_status", "input": {} }
```

| State | Meaning | Selectable |
|---|---|---|
| `configured` | Supported CLI inspection found account/provider configuration | Yes; not a model-access guarantee |
| `not_configured` | Inspection found a missing login or no eligible configured models | No |
| `unknown` | No supported inspection, malformed output, or inspection failed/timed out | No |
| `missing` | No supported executable on the server's `PATH` | No |

AGY checks its worker profile with `agy --app_data_dir=antigravity-delegate --print /usage`,
which requests the CLI's account report.
Claude uses `auth status`; Codex uses `login status`; OpenCode inspects integrations
and providers through its service, then enabled models through a private API process.
The service may start automatically; delegated model turns still use a private server.
Pi uses `--list-models --offline --no-extensions --no-mcp`: a populated native
model table is configuration evidence, not proof of model access. Warnings do not
block a successful populated listing. No models is ambiguous and reports `unknown`;
extension-only providers are invisible to this probe.
The Pi CLI may perform idempotent native migrations during inspection.
Each harness gets an
aggregate eight-second inspection budget, with at most two inspections in flight;
process cleanup can extend that deadline briefly.

**No model-access guarantee:** `configured` does not test a model request or
guarantee billing, quota or access to a chosen model. AGY's `/usage` report can
refresh account data from its backend; OpenCode's catalog alone is insufficient.
Anonymous or inline-key OpenCode providers without inspectable connections stay `unknown`.

**Unknown harnesses:** `cursor`, `amp`, `droid`, `crush`, `hermes`,
`gemini`, `qwen` and `kilo` remain listed with reasons but cannot run until a
reliable inspection strategy is supported. Sign-in commands and model turns are
never used as startup probes.

**After fixing login/configuration or installing an executable:** call
`delegate_status({refresh: true})`; no tool-catalog restart is needed. Reconnect
the MCP after server code changes or changes to its inherited environment or `PATH`.

### Using AGY

Run `agy --app_data_dir=antigravity-delegate --print /usage` in the MCP's account
environment to check whether the worker profile can use your existing sign-in.
If AGY requests authentication, run `agy --app_data_dir=antigravity-delegate` to
sign in to that profile. A report containing a percentage from 0% to 100%
enables `agy`. Login prompts, failed probes and timeouts leave it unavailable.

Select `"harness": "agy"`. Omit `model` to use AGY's default, or choose a native
slug with `delegate_models({harness: "agy"})`, which lists models in the worker profile.
AGY's status hints are always empty; its explicit catalog is not login proof.

### Choosing a model

Status `models` contains **only OpenCode Zen base-model hints whose display name or
native ID contains “free”**, never a complete catalog. `modelHintsState` distinguishes `available`, `empty`, `unknown` and
`not_applicable`; `modelListing` says whether explicit discovery is supported.
This is a case-insensitive name filter, not price verification; it does not guarantee free use, access, remaining quota or future billing.

```jsonc
// Explicit discovery, filtered by literal text in the selector or display label
{ "tool": "delegate_models", "input": { "harness": "opencode", "text": "opencode/", "limit": 25 } }
{ "tool": "delegate_models", "input": { "harness": "agy", "text": "gemini" } }
```

Pass a returned `selector` unchanged as `delegate_run.model`; OpenCode selectors use
`provider/model[#variant]`. Explicit paid models and variants remain selectable:
run validation uses the full internal catalog, independently of status hints.

Listing supports OpenCode and AGY only, even if another harness supports model selection.
For Pi, pass its native model selector unchanged; Delegate does not verify it against a
catalog, and `delegate_models` does not support Pi. An installed harness may provide a
catalog without being ready to run; check status before dispatch.
Commandcode is not registered.

| Listing field | Meaning |
|---|---|
| `harness` | Required CLI ID |
| `workdir` | Existing MCP-root/server-directory default; use the intended project's directory |
| `text` | Optional literal case-insensitive substring of selector or label, at most 256 UTF-8 bytes; no regex |
| `offset`, `limit` | Default 0 and 25; maximum 100 rows per page |

Results contain `models` (`selector`, `label`), `total`, `matched`, `offset` and
`nextOffset`. Continue with `nextOffset` until null; each call inspects a fresh
snapshot, so catalog changes can shift pages.
Responses stay within 64 KiB by shortening pages; a single oversized row fails explicitly.

An empty catalog or no filter matches is a successful empty result. Unsupported
listing, malformed inspection, timeouts and exhausted inspection slots return errors;
`DISCOVERY_BUSY` means both shared inspection slots are occupied.

### Image generation (AGY / Codex)

`agy` and `codex` can generate images when available for the installed CLI and
account. Readiness inspection does not verify image access or headless
image-generation support. See Google's
[image-generation tool](https://antigravity.google/docs/sdk/tools/) and OpenAI's
[Codex image-generation guide](https://developers.openai.com/codex/image-generation.md).

**Before delegating:** obtain an explicit absolute output file path from the
caller and include it in the worker's prompt. Require the worker to save the
image there and return its actual absolute path, or report a capability/save
failure. `delegate_run` returns text and retained streams, not image attachments.
Existing permission, quota, billing and service-terms constraints still apply;
image capability is not authorization. Check
[Antigravity terms §6](https://antigravity.google/terms) before using a third-party
wrapper.

## Running a task

### Cross-harness routing

Use the current harness's native subagent facility for work that belongs to that
harness. Use `delegate_run` only to reach a **different** harness, or when the
current harness lacks a capable non-GPT route. Never delegate back to the harness
already running the caller: that duplicates process and round trips, detaches the
turn and loses in-harness context and notifications. `delegate_status` and
`delegate_models` inform cross-harness readiness and selector choice; choose by
task suitability, capabilities, interface needs and observed availability rather
than a fixed provider priority. Keep tightly coupled work with the main agent.

### Dispatch

`delegate_run` executes one detached, non-interactive task and returns its final
message plus retained streams; no parent chat, follow-up or resumable session is
shared between turns. Each harness uses its preconfigured native permission profile,
with no caller-selectable permission mode. State read-only or edit scope in the
prompt; this guides the worker, not hard enforcement, and cannot be treated as a
sandbox. AGY uses its fixed headless profile; the child cannot be supervised once
it starts.
A selected model's quota failure is not a harness outage. Use `delegate_models`
to inspect selectors and `agy --app_data_dir=antigravity-delegate --print /usage`
to check current quota pools. Choose
a suitable model from an independently available pool within existing authority.
For example, Gemini 4 Argon, general Gemini (including Gemini 3.8), and the
reported Claude/GPT group have separate pools; use the current usage report,
not model-name guesses. Effort variants are not separate pools. Check outcome
and retained stderr before replacement; do not automatically replay work that
may have side effects.

Set `workdir` unless you want the task to run in the connected agent's MCP root.

```jsonc
// Run only after status lists this harness as configured
{ "tool": "delegate_run", "input": { "harness": "agy", "prompt": "Read src/harnesses/catalog/registry.ts and list every harness id it declares, one per line. Read only; no commands, edits, network or further delegation.", "workdir": "/abs/path/to/this/package" } }
// → { "ok": true, "data": { "exitCode": 0, "stdout": "amp\nagy\n…", "stop": "exited", … } }
```

```jsonc
// Pi: choose a session directory distinct from your normal Pi sessions
{ "tool": "delegate_run", "input": { "harness": "pi", "prompt": "Summarize the README. Read only; no edits or commands.", "workdir": "/abs/path/to/project", "piSessionDir": "/abs/path/to/delegate-pi-sessions" } }
```

Pi runs retain its native extensions, MCP servers, network and permissions; the
restricted flags above apply only to readiness inspection. Pi refuses prompts
starting with `@`, which its CLI treats as file includes.

The external subagent receives no parent conversation or resumable session and
cannot ask a follow-up question. Include the goal, necessary context, allowed
actions, exact paths, acceptance criteria and return format in the prompt.

## Tool reference

| Tool | Input | Result |
|---|---|---|
| `delegate_status` | optional `refresh: true` | Readiness, name-matched Zen hints, listing support, refusal reasons, depth |
| `delegate_models` | `harness`, optional `workdir`, `text`, `offset`, `limit` | Explicit filtered catalog with counts and next-page offset |
| `delegate_run` | `harness`, `prompt`, optional controls | Exit status, both streams, duration, resolved workdir, redacted argv, depth |

### Run input fields

| Field | Default | Meaning |
|---|---|---|
| `harness` | required | CLI ID from `delegate_status().data.harnesses`; unknown or unconfigured IDs are refused |
| `prompt` | required | The whole task, as one argument. Max 64 KiB. Must not begin with `-`. |
| `workdir` | MCP root, else server directory | Absolute directory the harness runs in; supplies working directory, not filesystem isolation |
| `model` | harness default | Native selector; use explicit discovery where supported. Pi selectors pass unchanged to its native resolver without catalog verification. Empty status hints do not mean no models. Must not begin with `-`. Check `modelSupported`. |
| `wallTimeMs` | 900000 | Wall-clock limit for the whole turn (max 7200000): CLI startup, model/tool round trips, swarm coordination and synthesis. On expiry the process group is killed and partial output is returned. |
| `agySandbox` | omitted | AGY-only optional terminal profile; normally omit. Other harnesses reject this field. |
| `piSessionDir` | Pi cache directory | Pi-only absolute path without NUL bytes; other harnesses reject it. See session storage below. |

### Interpreting output

Successful responses are `{ "ok": true, "data": … }`; validation/readiness
failures are `{ "ok": false, "error": … }`. A call rejected by the input schema
arrives as a text-only error rather than this envelope. Failed turns also retain
`data` (including partial output) and set the MCP error flag.

Inside `data`:

- `ok` requires a successful execution with a nonempty answer and no recognized
  AGY headless permission denial — observable execution evidence, not proof the
  task completed correctly. Check the answer.
- `outcome`: `answered`, `blocked`, `empty`, or `failed`. `blocked` and `empty`
  set the MCP error flag even on exit 0. Denial detection matches AGY's known
  stderr diagnostic; it is not a general semantic classifier.
- `stop`: `exited`, `cancelled`, `wall_time`, `capture_failed`, `spawn_failed`. Cancellation sends Ctrl+C (SIGINT) to the owned process group, then SIGKILL after the existing grace period if needed; partial output is retained.
- `truncated: true` means only the inline preview is shortened; read
  `data.stdoutPath` and `data.stderrPath` for the full original streams.
  Preview is fixed at 64 KiB combined (counting JSON escaping); callers cannot
  change the size.

**Retained streams:** Every launched run retains both cache files at
`$XDG_CACHE_HOME/delegate/run-*/{stdout,stderr}`, falling back to
`$HOME/.cache/delegate` when XDG_CACHE_HOME is unset or relative. Directories are
private (0700), files owner-only (0600). Files remain until removed, can contain
sensitive output, and have no automatic expiry. `stdoutBytes` and `stderrBytes`
count raw saved bytes.

For project-sensitive harnesses, including Pi, a different `workdir` triggers fresh
inspection before launch; the result does not overwrite the server's startup snapshot.

### Session storage

Pi uses `piSessionDir` when supplied. Otherwise it uses
`$XDG_CACHE_HOME/delegate/pi-sessions` if `XDG_CACHE_HOME` is absolute, or
`$HOME/.cache/delegate/pi-sessions` otherwise; if neither location is available,
the run fails. Newly created directories use mode 0700 (subject to umask); existing
directories are not chmodded. Sessions remain until manually removed, and the
returned argv shows the effective `--session-dir`.

Claude and Codex use the existing sign-in and skip saving resumable conversations
for delegated turns. Delegate passes `--no-session-persistence` to `claude -p` and
`--ephemeral` to `codex exec`. The retained stdout and stderr files are still
available for each run.

AGY uses `--app_data_dir=antigravity-delegate` for worker runs, readiness checks
and model discovery. Its resumable conversations and profile settings live under
`~/.gemini/antigravity-delegate/` by default. To list worker conversations, run
`agy --app_data_dir=antigravity-delegate conversations list`. The flag was verified
on AGY 1.5.24 and is absent from that version's help.

Delegate passes `opencode run --standalone --archived` and uses your existing
sign-in and database. Use OpenCode 2.4.4 for archived workers. They stay out of
the interactive picker and inbox and remain accessible through
`opencode session list` and by ID. OpenCode 2.4.3 accepts the flag but clears
the archive marker when it receives the first prompt.

Other harnesses use their normal session stores.

## Costs and limits

Each `delegate_run` call runs a real model session on the account the harness CLI is logged
into and may make many model requests before stopping. There is no monetary cap:
the wall-clock limit can end the run, not the bill. A turn that stops midway
leaves existing edits in place. `workdir` sets the starting directory; it does
not confine the harness to that directory.

- `prompt` and `model` cannot begin with `-`; both are refused at the input
  schema before any process starts.
- The child inherits the server's environment, accounts and native permissions.
  Prompt scope does not sandbox those capabilities or grant new authority.
- `cursor` is always launched with `--trust`.
- At most 6 turns run at once per server; a seventh call is refused, not queued.
- Delegation is two hops deep. A harness started by another delegate is refused
  from starting a third.
- Closing this server does not kill turns already in flight; they finish in their
  own process group. Cancelling an in-progress `delegate_run` request is different:
  the MCP request signal sends SIGINT to its process group and escalates to SIGKILL
  after the grace period if the group remains.

See [design and limits](docs/design.md) and [verification / acceptance](docs/acceptance.md).
The [delivery board](docs/product/board.md) tracks the session-history change
against its [milestone exit criteria](docs/product/roadmap.md).

## Development checks

From this package directory:

```sh
bun run check        # lint, formatting and import organization; warnings fail
bun run check:fix    # apply safe fixes and format
bun run format       # format only
bun run test         # registry, detection, process and lifecycle regressions
bun run test:e2e     # drives the real MCP server against stub harness CLIs
```

Biome 2.5.15 resolves through `bunx`; no local installation or committed
`node_modules` is required. `lint` and `format:check` are available separately.
Source, tests and package JSON share the same settings. `test:e2e` is opt-in
because it spawns servers and processes; add `DELEGATE_E2E_REAL=1` for one paid
turn against the real `claude` CLI.
