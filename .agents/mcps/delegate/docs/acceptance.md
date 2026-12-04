---
audience: The maintainer accepting this package
purpose: Record the evidence that the delegation server works, and the steps to confirm it yourself
scope: Verification of this MCP package only; usage lives in ../README.md
---
# Acceptance

## Run checks

From `.agents/mcps/delegate`:

```sh
bun run check                # lint, formatting, import organization
bun run test                 # registry, readiness, detection, process, lifecycle
bun run test:e2e             # real MCP server against stub harness CLIs
```

`test:e2e` is opt-in in `package.json` because the end-to-end run spawns servers
and processes. Add `DELEGATE_E2E_REAL=1` for one paid turn against the real
`claude` CLI; that leg is the only one that costs model time.

## Gates

| Gate | Evidence |
|---|---|
| The interface stays simple | E2E must assert exactly `delegate_status`, `delegate_models` and `delegate_run`, including an empty harness PATH; discovery uses stable tool names |
| Presence is not readiness | Critical tests distinguish missing, unconfigured and unknown executables; unsupported inspectors spawn no model/login probes and are not selectable |
| Signed-in AGY becomes selectable without a model probe | Critical tests accept `/usage` percentages from 0% to 100% despite label/layout changes and reject missing/invalid percentages, auth prompts and failed/timed-out probes; E2E covers sign-out refresh, refused dispatch, default model and native model passthrough |
| Pi readiness and dispatch | Verify the offline, extension/MCP-disabled `--list-models` probe requires a populated native table; no-models prose and failed or incomplete probes remain `unknown`; a successful populated listing remains usable despite stderr warnings. Extension-only providers are invisible and migrations may run. Confirm native model passthrough, Pi `@` prompt refusal, and normal runs retaining native extensions, MCP, network and permissions; Pi listing via `delegate_models` is unsupported. |
| Pi session storage | Verify an absolute NUL-free `piSessionDir`, rejection for other harnesses and invalid paths, XDG/HOME defaults, private creation without chmod of existing directories, and effective `--session-dir` in argv. Sessions persist until manual removal. |
| Claude and Codex manual history | Verify that worker launches request ephemeral sessions with the existing sign-in, both with the default model and an explicit model. Delegate retains its captured streams. |
| AGY worker history | Verify that readiness, model discovery and dispatch select `antigravity-delegate`. With distinct manual and worker records, each profile should list only its own history. |
| OpenCode worker history | With the default or an explicit model, dispatch must request an archived standalone session in the existing database. The interactive picker and inbox omit archived sessions. The CLI can still list the worker session and open it by ID. |
| Inspection is bounded and non-recursive | Tests assert exact non-model CLI argv, aggregate inspection budgets, at most two concurrent inspections, fixed safe reasons and no probes under `DELEGATE_INSPECTION=1` |
| Status recovers without catalog churn | E2E refreshes after configuration changes and verifies unknown/unconfigured harnesses cannot launch a turn |
| A prompt reaches the CLI as one literal argument | E2E stub logs every argv element and the prompt appears verbatim as the last element; unit tests pass a prompt containing shell syntax and an argument that looks like one to every `buildArgs` and to `runProcess`, and neither is ever re-parsed |
| An option-shaped value cannot reach a CLI | E2E calls with `prompt: "--version"` and with `model: "--yolo"`, both refused by the schema with `must not start with '-'`, and no stub is launched. `registry.test.ts` asserts that a harness with a `promptFlag` emits it at `argv.length - 2` and nowhere earlier, so nothing sits between a value-taking flag and its value; `assertRegistryInvariants()`, which the server runs at startup, additionally refuses a registry that declares the flag twice |
| A malformed registry entry stops the server | `registry.test.ts` must reject malformed argv entries: a prompt that is not last, a model option wedged between a prompt flag and its value, and a dropped or duplicated prompt flag, with a message naming the problem. `server.ts` runs the entry-level check while loading, so a broken entry fails at startup rather than during a real turn. Because that startup probe supplies no model, `server.ts` also runs `assertArgv()` against the arguments of every call it is about to execute, and a separate test feeds `assertArgv()` a builder whose defect only appears once a model is supplied |
| No caller permission selector remains | Run schema keys exclude `permissionMode`; status entries exclude `permissionModes`. E2E sends every former mode value to every configured stub harness and requires a strict input error before launch. Registry tests assert fixed native argv, including Codex read-only and AGY's unchanged profile with independent sandbox selection |
| A failed turn is reported, not thrown away | Non-zero exit, spawn failure, wall-clock expiry, and cache IO failure return failed data with explicit `stop` and captured output. Failed cleanup also prevents a clean result even when the harness exited 0 |
| Long output completes without loss | Unit and E2E fixtures emit finite oversized streams with final markers, exit successfully, and compare full cached files byte-for-byte; inline previews stay bounded even with legacy large allowances |
| Limits end the work | E2E reads the stub's PID from its log and waits until the process is really gone after the wall-clock limit |
| Client cancellation tears down the run | Critical `execute.test.ts` cases cover pre-abort without spawn, graceful SIGINT exit, SIGKILL escalation for an unresponsive group, and abort after settlement without another signal; cancellation is reported as failed with partial output retained |
| Work does not outlive a successful parent | `execute.test.ts` backgrounds a descendant that ignores `SIGTERM`, confirms the run still exits 0 with `stop: "exited"` and no `error`, and asserts the descendant's pid is gone by the time the run resolves — which fails if teardown is made fire-and-forget. E2E does the same through the MCP server with a stub and confirms the turn still returns `ok: true`, then polls for up to 5 s after the response for the descendant to disappear |
| A nested server stops | A server started with `DELEGATE_DEPTH=2` refuses every delegation and launches nothing |
| Shutdown runs once | `lifecycle.test.ts` drives the re-entrant close path and asserts the transport closes exactly once; it fails (`Expected: 1 / Received: 11`) against the naive guard. E2E additionally confirms the server exits 0 with empty stderr on stdin hang-up |
| Protocol shape holds | Every response the server produces is parsed twice: once as structured content and once from the JSON text fallback, and both must be equal. A call the input schema rejects is answered by the MCP SDK before the delegate handler runs, so it arrives as a text-only error and is not covered here. |

## Worker session history — 2026-12-05

The owner accepted [DEL-01](product/changes/worker-session-history.md) on 2026-12-05 after the installed OpenCode 2.4.4 retest. Revision 1 covers Claude, Codex and AGY. Revision 2 adds OpenCode. The full stub suite’s shutdown failure also occurred on the `ecc2e00` baseline and remains recorded below.

| Check | Result |
| --- | --- |
| Claude and Codex launch arguments | Passed with and without an explicit model. The registry and stub MCP checks observed `claude -p --no-session-persistence` and `codex exec --ephemeral`. The installed Codex 0.173.0 advertised the flag. Claude was absent from the MCP’s PATH. Live model turns and resulting resume histories were not exercised for either CLI. |
| AGY conversation and settings isolation | AGY 1.5.24 listed only the matching conversation when each disposable profile contained a distinct test record. The worker check also passed with the sandbox option. A file-open check observed each invocation reading its own profile’s `settings.json`. |
| AGY sign-in and discovery | The updated readiness path returned `configured` with the existing sign-in on Linux. Model discovery returned 20 selectors. Registry and stub MCP checks observed the same profile flag on worker launches. No paid AGY model turn was run. |
| OpenCode dispatch | Registry tests passed for both default and explicit models. The stub MCP test observed `run --standalone --archived --model stub_provider/stub_model` followed by the prompt before the suite reached its shutdown failure. |
| OpenCode archive state | In fresh offline databases, the same prompt with an unavailable model left the worker unarchived on 2.4.3 and archived on 2.4.4. On 2.4.4 the active-session API returned only the manual control, the archive filter returned only the worker, and fetching the worker by ID succeeded. `opencode session list` included both sessions in both versions. The check exercised prompt admission without a paid completion or an interactive UI. The [OpenCode CLI reference](https://github.com/anomalyco/opencode/blob/v2.4.4/services/site/src/docs/content/cli/commands.mdx) describes picker and inbox visibility. |
| Installed OpenCode retest | After the Bun upgrade from 2.4.3 to 2.4.4, the shell’s `opencode --version` reported 2.4.4. The archive checks above passed again using that binary and the actual Delegate argument builder in a network-disabled container with disposable storage. All 13 registry tests passed. |
| Package checks | All 80 unit tests passed (1,009 assertions). Biome checked 28 files. `git diff --check` passed. The unit and stub suites used cached SDK and Zod dependencies in an offline container. |
| Full stub MCP end-to-end suite | **Failed.** The session-related assertions passed. Later, the Claude stub exited when the client disconnected, and the check for a surviving process returned `ESRCH`. The unmodified `ecc2e00` checkout reproduced the same failure. Assertions after that failure did not run. |

## Permission-control removal — partial verification

Executed checks (not a green full suite or user acceptance):

- `bun run test`: 53 tests passed, with 742 assertions; `models.test.ts` failed
  to load `@modelcontextprotocol/sdk@1/client/index.js`, so catalog tests did not run.
- Registry tests: 12 passed, including exact configured default argv for all
  twelve harnesses, model positions, and independent AGY sandbox selection.
- Direct schema checks: ordinary requests accepted; removed permission fields
  absent from input/status and rejected when supplied; startup invariants passed.
  An earlier implementation check rejected all three former values across twelve IDs.
- Source compilation: `bun build src/server.ts --target=bun --packages=external
  --outfile=/dev/null` passed.
- `bun run check` and `git diff --check` passed.
- `DELEGATE_E2E=1 bun run tests/e2e.ts`: passed schema/status checks, obsolete-option
  rejection before launch for every configured stub harness, and fixed native argv.
  The run later failed at the survivor-shutdown assertion (`ESRCH` checking the
  supposedly surviving child). A clean HEAD baseline stopped earlier at a stale
  description assertion, so the later failure's baseline status is **UNVERIFIED**.
- No live harness turn was run for this permission-control removal.

The reported pre-change baseline was 61 passing tests plus a separate
`models.test.ts` SDK@1/client loader error, not a green full suite.

The Pi gates above describe acceptance criteria, not executed Pi verification. The
pre-change baseline recorded an SDK import failure in `bun run test` and an E2E
survivor-lifecycle failure; do not infer a full-suite pass from these criteria.

The dated verification sections below are preserved historical evidence.
Their mode-selection claims are obsolete, not current acceptance guarantees.

## Prior verification — 2026-10-15

AGY unattended approval is now independent of sandbox selection. All three
permission modes include `--mode accept-edits --dangerously-skip-permissions`;
`--print` immediately precedes the final prompt. The latter fixes the observed
pre-execution CLI error where `--print` consumed `--sandbox` as its prompt.

| Check | Result |
|---|---|
| Registry tests | PASS: 20 tests, 291 assertions in the offline read-only sandbox, including all permission modes with sandbox true, false and omitted, and prompt adjacency |
| Source compilation | PASS: Bun bundles both Delegate and decision MCP servers with external packages, without workspace writes |
| Decision output regressions | PASS: 21 existing tests, 76 assertions with mocked fetch, including error capture and truncated results |
| Formatting and lint | UNVERIFIED: no cached Biome binary; `--no-install` refused to download one |
| Stub MCP E2E and full process suite | UNVERIFIED: container image provisioning failed before allocation; no host process-tree substitute |
| Live AGY read success | UNVERIFIED: running MCP still has the old code; reconnect before an authorized bounded turn. No service restarted |

Earlier verification below records the superseded sandbox/approval coupling,
not the current permission mapping.

## Prior verification — 2026-10-13

Headless permission recovery and explicitly approved sandbox/autoapproval profile:

| Check | Result |
|---|---|
| Formatting and lint | PASS: Biome checked 18 files with no diagnostics; scoped native execution authorized after the sandbox could not access Bun scratch/cache |
| Registry tests | PASS: 20 tests, 285 assertions in the offline read-only sandbox, including exact sandbox/autoapproval argv for all permission modes and unchanged false/omitted behavior |
| Targeted retained-stream checks | PASS: scanner recognizes the previously captured real AGY denial, empty stdout and a successful answer; no model/network calls |
| AGY sandbox argument checks | PASS: true adds `--sandbox` and automatically selects all-tool approval; false/omitted preserve `permissionMode`. The user explicitly authorized this coupling |
| Source compilation | PASS: Bun bundles the server with external packages without writing workspace files |
| Independent source review | Corrected truncated-preview denial detection, blank-output detection and early refusal of unsupported sandbox controls; subsequent review confirmed the approved autoapproval coupling, unchanged defaults and matching schema/documentation warnings |
| Stub MCP E2E and full process suite | UNVERIFIED: container creation failed; no host process-tree substitute |
| Live narrowly allowed web retrieval | UNVERIFIED: bounded AGY attempt timed out without an answer; no confirmed permission success or new denial |

Four documentation-host read grants were initially added to host AGY settings,
then removed at the user's request to avoid persistent permission changes.
Unrelated preferences were preserved. The approved per-invocation profile uses
AGY's existing `--sandbox --mode accept-edits --dangerously-skip-permissions`
flags, not a settings-file override or temporary HOME. It autoapproves every
tool and is not hard read-only isolation. Shared skills were not changed.
Reconnect the Delegate MCP to load the new schema and recovery instructions.
No running service was restarted.

## Prior verification — 2026-10-12

Lossless output redesign:

| Check | Result |
|---|---|
| Repository `bun run check` | PASS: 18 files, no diagnostics |
| Readiness, detection, registry and lifecycle tests | PASS: 38 tests, 710 assertions |
| Safe cache integrity/failure tests (`execute.test.ts -t "cache"`) | PASS: 4 tests, 22 assertions; byte-exact multi-chunk files, private permissions, small/empty retention, bounded JSON escaping, creation failure and synchronous spawn exception |
| Independent source verification | Lossy UTF-8 and constructor cleanup corrected; fixed-size preview and always-retained paths verified in the revised contract |
| Public input schema | PASS: former `maxOutputBytes` input absent and rejected; preview size is server-controlled |
| Full process suite and stub MCP E2E | UNVERIFIED: container creation failed; process-tree checks were not run on the host instead |
| Strict TypeScript and paid model turns | NOT RUN |

Safe tests used the offline read-only sandbox with temporary cache files removed
afterward; formatting/lint used the sandbox with dependency cache in scratch.
Reconnect the MCP to load changed code; no running server was restarted by this work.

## Prior verification — 2026-10-11

AGY readiness fix:

| Check | Result |
|---|---|
| Repository `bun run check` | PASS: 17 files, no diagnostics |
| Readiness, detection, registry and lifecycle tests | PASS: 38 tests, 710 assertions across 4 files |
| Signed-in AGY 1.3.3 `/usage` | PASS: exit 0 with a recognized account quota report; no model turn |
| AGY without account/keyring access | No quota report; authentication wait hit the sandbox watchdog. Critical tests keep timed-out probes unavailable |
| Live MCP status after reconnection | PASS: `agy` listed as `configured` |
| Process tests and updated stub E2E | UNVERIFIED: container acquisition failed; process/resource tests were not run on the host instead |
| Strict TypeScript and paid model turns | NOT RUN for this fix |

Unit checks ran in the read-only offline host sandbox; formatting/lint checks
used the read-only network sandbox with dependency downloads confined to scratch.
Permission modes and delegation limits are unchanged.

## Prior reported readiness baseline — 2026-10-11

The following evidence predates the AGY inspector and is preserved for provenance,
not proof of the updated process/E2E checks.

| Check | Result |
|---|---|
| Repository `bun run check` | PASS: 17 files, no diagnostics |
| Repository `bun run test` | PASS: 47 tests, 497 assertions across 5 files |
| Strict TypeScript | PASS with temporary import aliases for Bun's version-qualified SDK/Zod imports |
| Actual launcher, stub CLI E2E | PASS: two-tool catalog, readiness/refusal, literal arguments, model/mode validation, failed-run output, time/output limits, process cleanup, depth/concurrency and quiet shutdown |
| Refresh and project isolation | PASS: sign-out removal and recovery, concurrent refresh shares five inspection calls, runs wait for refresh, disabled project refuses without changing the launch snapshot |
| Live account/backend/model calls | NOT RUN; `configured` remains configuration evidence, not live access or billing proof |

Checks ran offline after dependency setup in temporary Linux containers with a
read-only checkout, isolated HOME, no host credentials, one CPU, 1 GiB RAM with
no swap, 128 processes and 256 MiB scratch. These are verification limits, not
new production defaults; the real launcher used a fixture installation in HOME.

## Prior reported baseline — 2026-10-10

The following report accompanied the earlier per-harness interface. It is
preserved for provenance, not proof of the current readiness implementation;
the paid leg has not been repeated during this revision.

| Check | Result |
|---|---|
| `bun run check` | 15 files, no diagnostics |
| `bun run test` | 35 pass, 0 fail, 320 assertions across 4 files |
| `bun run test:e2e` | PASS: startup detection advertises only installed harnesses, literal prompt argv, model passthrough, refused authority modes, option-lookalike rejection, pre-launch validation, exit/wall-time/output failures, orphan reaping, concurrency refusal, nested depth refusal, surviving close, quiet shutdown, structured content with JSON fallback |
| `DELEGATE_E2E_REAL=1 bun run test:e2e` | PASS: live `claude` turn, 10694 ms, stdout contained the requested token |

That report states it ran in a sandbox with a writable temporary directory,
without staging or committing. The later readiness baseline above reports
resource-bounded Linux containers; the AGY fix records its separate checks and
container blocker under current verification.

Three known limits of the prior report: the twelve-harness registry was validated
against `claude`, `agy`, and `opencode` on this machine — the other nine are
registered from their published command lines and have not been run here because
they are not installed — the end-to-end run drives stubs for the timeout,
overflow, and shutdown paths, not real CLIs, and the quiet-shutdown check
confirms the server exits cleanly but does not distinguish the re-entrancy guard
that `tests/lifecycle.test.ts` covers directly.

## Final user acceptance

**Startup:** Ensure the existing dotfiles install links
`~/.agents/mcps/delegate/bin/mcp-delegate`, and the MCP process can find Bun on its inherited
PATH. See [Start](../README.md#start); the normal bootstrap installs more than
this package and need not be repeated when those links already exist.

Then, from a main agent that has the `delegate` MCP server connected:

1. **Inspect:** Call `delegate_status`. Expect configured entries without
   `permissionModes`, with name-matched Zen hints and listing support, and separate missing, unconfigured or unknown entries with
   reasons; neither an alias nor a catalog is enough to become selectable.
2. **Refresh:** After an intentional account/configuration change, call status
   with `refresh: true`. Expect the same three tools and updated readiness; a
   changed server code or environment still requires reconnection.
3. **List models:** Call `delegate_models` with `harness: "opencode"` or `"agy"`
   and an optional literal `text` filter. Expect counts and `nextOffset`; an empty
   match succeeds, while inspection failures are errors. Pass the returned selector
   unchanged as `model`; listing does not prove readiness or remaining quota.
4. **Authorize one turn:** If desired, approve the model spend and use
   `delegate_run` with a configured ID and an explicit absolute workdir to list
   exported harnesses from `src/harnesses/catalog/registry.ts`, read-only with no commands, edits,
   network or further delegation. Expect `ok: true` and `stop: "exited"`, or a
   clearly failed run retaining its output; configuration is not a live guarantee.
5. **Check refusal:** An unknown/unconfigured ID or a prompt of `"--version"`
   must fail without launching a turn. The obsolete `permissionMode` option,
   including `"default"`, must be rejected rather than ignored for every harness.
   Each harness uses its preconfigured native profile; state read-only or edit
   scope in the prompt. Prompt scope is not hard enforcement and grants no new
   authority. AGY retains its fixed headless profile; Codex retains read-only sandbox argv.
6. **Check limits with stubs:** Use `test:e2e` to verify timeout/lossless-output/cleanup
   behavior without paying for a deliberately interrupted model session.
## Cancellation process verification — 2026-10-31

The current `tests/execute.test.ts` passed in a network-disabled, resource-bounded Bun container:
**20 tests, 92 assertions**. This includes pre-cancellation without spawning, graceful SIGINT exit,
SIGKILL escalation, cancellation during descendant cleanup, and harmless cancellation after settlement.
The container was released after testing.

Host workspace mounting still failed, so the four required source/test files were copied into the
container's scratch space. This closes the cancellation-process verification gap; it does not establish
live harness cancellation or full MCP end-to-end behavior.
