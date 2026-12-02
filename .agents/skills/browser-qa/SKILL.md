---
name: browser-qa
description: "Operate a live browser for navigation, forms, downloads, screenshots or reproduction. Plan and run browser QA, including spot checks, release audits, E2E or accessibility scenarios and stakeholder reports."
metadata:
  lifecycle: "Prototype"
  revised: "2026-12-02"
  review-after: "First 1–2 uses of the merged routes or next quarterly skill audit."
---

# Browser interaction and QA

## Interaction

For a live repro, page inspection, form, download or screenshot, use the [browser controls](references/terminal-browser.md) directly. Verify the requested result in the intended tab. Static content or a known API can use an authorized HTTP reader when rendered behavior is immaterial.

## QA orchestration

For a QA spot check, release audit, scenario plan, durable test handoff or stakeholder report, choose the [QA workflow for the requested outcome](references/qa-orchestration.md#load-paths-by-intent). Before **browser execution**, use a sanctioned target and a QA-owner-approved audit request, run card or scenario file. Groom missing or ambiguous input first. A heuristic review can end with the risk or evidence gap.

## Browser execution

Both tracks use terminal-browser side by side. Its [preflight and ownership checks](references/terminal-browser.md#preflight-and-ownership) cover host permission, target, access and cleanup. Observe, act, then verify each expected visible state. Protect credentials and captures, and stop on CAPTCHA or an ambiguous target. Use the [Chrome exception](references/chrome-connect.md#exception-gate) only for an explicit Chrome task or a demonstrated capability gap. For Lighthouse, Core Web Vitals, performance traces or heap snapshots under that exception, use [performance diagnostics](references/performance-diagnostics.md). Mark any required engine, viewport, accessibility evidence or trace that cannot be produced as blocked or unverified.
