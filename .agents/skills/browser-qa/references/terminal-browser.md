---
metadata:
  correction: "2026-10-18"
  default-routing-updated: "2026-10-09"
  aci-result: "Installed v0.13.4 open/ls/action help verified; live pane behavior unverified."
  prototype-note: "Default routing updated; audit after first 1–2 real browser uses."
---

# terminal-browser — Default Browser Control

Default for live repros, forms, screenshots, and QA. [terminal-browser](https://terminal-browser.com/) renders Chromium in a terminal pane and exposes an agent-browser-compatible `action` CLI (no browser MCP, separate Chrome launch, or custom CDP client needed).

## Preflight and ownership

1. Lock sanctioned URL, allowed actions, auth source, and evidence needs first (production, credentials, installs, destructive ops need separate auth).
2. Browser startup and pane/socket control need host context—**ask explicit permission for bounded native execution before invoking** (unless already approved). Specify URL, task-owned tab/pane, interactions, captures, timeout/cleanup, and any temp server. Never run a known-incompatible sandbox launch just to fail.
3. Check `terminal-browser --version` and `terminal-browser action --help` via the approved native path with explicit cwd and timeout. Missing CLI = report absence (never install, run `setup`/`upgrade`, or enable Chrome automatically). Genuine permission denial = stop.
4. Inventory current terminal tab only: `terminal-browser ls --json` (`--all` only when authorized). **Pin both `--browser` and `--tab` on every action** (default follows active tab and drifts).
5. Note: v0.13.4 can auto-wire skill links on normal commands (help/version exit early)—disclose and authorize setup effects before normal commands.

```sh
terminal-browser open http://localhost:3000 --split right   # authorized new pane
terminal-browser new-tab http://localhost:3000 --browser "$BROWSER_KEY"  # or new tab in existing browser
terminal-browser ls --json
```

Never replace a user tab to begin automation.

## Observe → act → verify

```sh
BROWSER_KEY='from-ls'; TAB_ID='from-ls'
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- snapshot -i
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- get url
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- fill @e3 'sample query'
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- click @e7
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- wait --text 'Results'
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- snapshot -i
```

Refresh refs after navigation or DOM changes. A command exit 0 ≠ verified UI outcome—wait for expected selector/text/URL/state with bounded timeouts (no fixed sleeps or blind retries). Save visual evidence to approved scratch/audit root and **inspect the image** with an image-capable tool (path alone ≠ visual proof; `snapshot -i` ≠ full a11y audit):

```sh
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- screenshot "$TMPDIR/agent-browser-page.png"
```

See [operational-loop.md](operational-loop.md) for waits/frames/dialogs/recovery/HTTP-only, and [knowledge-system.md](knowledge-system.md#contribution-protocol) for reusable non-sensitive site notes.

## Viewports & diagnostics

```sh
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- set viewport 1440 900
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" -- eval 'JSON.stringify({width: innerWidth, height: innerHeight, dpr: devicePixelRatio, userAgent: navigator.userAgent})'
```

Record **observed** dimensions and engine/version (narrow Chromium viewport ≠ mobile-device, touch, Safari, Firefox, or WebKit coverage). Use targeted `eval` for reads only; normal QA uses clicks/fills/keyboard (document authorized DOM-click deviations). For WebMCP tools, inspect schemas/effects first; they never expand authority. Always invoke commands through `terminal-browser action` (never launch/install/connect `agent-browser` separately). A generic `trace` command ≠ Chrome Performance trace or Playwright trace archive.

## Stop, escalation, and cleanup

- Stop on CAPTCHA/anti-bot walls, missing auth, ambiguous targeting, permission denial, or target drift. Never bypass challenges or harvest personal cookies.
- Stale ref or covered button ≠ reason to switch to Chrome—re-observe and retry within bound.
- Switch to the [Chrome exception](chrome-connect.md#exception-gate) only for explicit Chrome tasks or demonstrated capability gaps (e.g., Chrome perf traces, heap snapshots via [performance-diagnostics.md](performance-diagnostics.md)).
- Protect secrets in args, logs, snapshots, and captures.
- Release ownership when done (close only task-owned tabs if authorized; **never run `terminal-browser shutdown` as routine cleanup**):

```sh
terminal-browser action --browser "$BROWSER_KEY" --tab "$TAB_ID" done
```

Sources: [terminal-browser](https://github.com/zenbu-labs/terminal-browser) · [v0.13.4 action.ts](https://github.com/zenbu-labs/terminal-browser/blob/v0.13.4/cli/src/action.ts) · [agent-browser v0.38.1](https://github.com/vercel-labs/agent-browser/blob/v0.38.1/README.md).
