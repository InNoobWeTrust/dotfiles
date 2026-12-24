# Reusable Browser Knowledge

Crystallize non-obvious site or UI mechanics so future runs solve them in 1–3 calls instead of rediscovering them.

## Two-tier taxonomy

- **Tier 1 — Universal mechanics:** Cross-site patterns under `references/` (never site-specific selectors/URLs/domains). Examples: iframe targeting, shadow DOM, downloads, dialogs, overflow scrolling, drag-and-drop, auth-wall detection.
- **Tier 2 — Domain knowledge:** Site-specific facts at `references/domains/<site>.md` (URL patterns/required params, API shapes, stable `[data-testid]`/`aria-label` selectors, framework quirks, required waits beyond `readyState`, consent/anti-bot traps, deep-link/API shortcuts).

Never create new directories outside `references/` or `assets/`.

## Contribution protocol

Extend an existing `references/` file when it fits; create a new file only when needed (if read-only, return the observation to its owner). Enforce the **three gates**:
1. **No raw pixel coordinates** — describe how to locate (selector, text, aria-label), never `(342, 891)`.
2. **No run narration** — declarative conditional facts only (*"When modal is open, click `[role=dialog] button[aria-label=Close]`"*).
3. **No secrets or PII** — no emails, tokens, cookies, or user IDs.

## Domain template

Sections for `references/domains/<site>.md`: `## URL Patterns` (entry + required params, API body/auth note) · `## Stable Selectors` (semantic/`data-testid`, avoid hashed classes) · `## Framework Quirks` (combobox/custom submit behavior) · `## Required Waits` (selector beyond `readyState`) · `## Traps` (overlays, cursor expiry, deprecated IDs) · `## Changelog`.

## Lifecycle

Update with a `## Changelog` entry when behavior changes; mark stale items with the **reason**; retire/delete consistently wrong files; merge overlapping domain files into one source of truth.
