# Browser Operational Loop

Applies to [terminal-browser.md](terminal-browser.md) and authorized Chrome exceptions.

## Observe → act → verify → recover

1. **Orient:** Confirm pinned browser/tab + URL; take `snapshot -i` (and inspect screenshot when layout/overlays/canvas/visuals matter).
2. **Act:** Use CLI click/fill/keyboard/navigation on the intended control. Tool availability ≠ action authority.
3. **Verify:** Wait for expected visible state and inspect it (command exit 0 ≠ verified behavior).
4. **Recover:** Re-observe and classify failure. Retry understood transient failures within a bound; check if non-idempotent actions already committed first.

## Decision table

| Situation | Approach |
|---|---|
| Unknown state / standard HTML | Pinned `snapshot -i`; CLI `click`/`fill` with fresh refs; verify |
| Canvas / unreachable target | Fresh screenshot; coordinate input only if needed; verify |
| Read content / static or API | Targeted `eval` (no full DOM dump); existing HTTP tool for non-UI tasks |
| Auth wall | Stop unless sanctioned test auth/bootstrap exists; never harvest sessions |
| Missing CLI capability | Check help; report exact gap (no new default CDP class) |
| Chrome perf/CWV/leak | Exception gate → [performance-diagnostics.md](performance-diagnostics.md) |

## Tabs, DOM & waits

- **Tabs:** Inventory with `terminal-browser ls --json`; pin `--browser` and `--tab`. `action -- open URL` creates a tab in v0.13.4 (don't assume in-place navigation). Never close/overwrite user tabs or run `terminal-browser shutdown` as routine cleanup. Raw-CDP tabs: [cdp-snippets.md](cdp-snippets.md).
- **Iframes / Shadow DOM / Dialogs:** Check CLI frame targeting before coordinates; use semantic targeting or scoped open shadow-root reads (document any authorized DOM-click bypass); never blindly accept destructive confirmations.
- **Waits:** Bounded waits on visible selector/text/URL/state (not `readyState` or network-idle alone for SPAs, and never fixed sleeps as proof).

## Failure responses

- **Outcome absent after click:** Re-observe before continuing.
- **Stale ref / layout moved:** Fresh snapshot / fresh screenshot (never persist coordinates).
- **Wrong tab / missing terminal context / genuine permission denial / CAPTCHA:** Stop and report (no solving/bypassing, no installs, no silent Chrome fallback).
- **Host pane/socket needed:** Request bounded native-execution permission before startup unless approved.
- **Secrets in captures:** Restrict/redact; remove ephemeral captures after use.
- **Approved Chrome disconnect:** Confirm endpoint/profile, reconnect, verify if in-flight action committed before retry.

Use `$TMPDIR` for internal scratch captures, declared artifact root for QA evidence, and non-sensitive reusable facts for [knowledge-system.md](knowledge-system.md). For static content/known APIs without rendered interaction, use an existing HTTP tool within rate/auth limits.
