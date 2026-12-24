# Performance Diagnostics via CDP

**Chrome-specific exception only.** Routine interaction/QA uses [terminal-browser](terminal-browser.md). Pass the [exception gate](chrome-connect.md#exception-gate) before enabling Chrome MCP or launching Chrome; verify actual exposed tool names (Kilo names below are examples).

## Tool selection

| Intent | Preferred tool | Notes |
|---|---|---|
| Quick perf audit | Short load trace + insights | Prefer trace over Lighthouse audit for perf in Kilo |
| Why is LCP/INP/CLS bad? | `performance_start_trace` + `performance_analyze_insight` | Shows subparts & causal events |
| Slow during interaction | Runtime trace (`reload: false`) | Navigation audits miss interaction bottlenecks |
| Slow during load | Load trace (`reload: true`) | Cold-load diagnosis |
| Memory leak / rising RAM | `take_memory_snapshot` (+ trace) | Lighthouse cannot diagnose leaks |
| Non-perf categories (a11y/SEO/BP) | `lighthouse_audit` | Do **not** route perf debugging here in Kilo |
| Lightweight spot counter | Raw CDP `Performance.getMetrics` | Spot checks only; not root cause |

Rule of thumb: **Lighthouse tells you where to look; a trace tells you what actually happened.**

## Workflow

1. **Match environment first:** Apply CPU/network throttling, viewport, device mode, and disable cache (for first load) *before* measuring (`chrome-devtools_emulate` or CDP `Emulation`/`Network`). CPU throttling is relative to host machine.
2. **Take cheapest useful measurement:** Short load trace for perf baseline; Lighthouse for a11y/SEO/best-practices.
3. **Trace for root cause:** `reload: true` for load (LCP/CLS/render-blocking/3rd-party JS/reflow); `reload: false` + repro for interaction (INP/long tasks).
4. **Correlate evidence:** Network requests (network-bound vs. discovery/cache/3rd-party), console errors (errors invalidate clean perf runs), screenshots (layout shifts).
5. **Memory tools for "gets worse over time":** Heap snapshots (`take_memory_snapshot`), `Tracing.requestMemoryDump`, or `HeapProfiler`.
6. Re-run under identical emulation after each fix.

## Raw CDP tracing config

Use `Tracing.start` with `transferMode: "ReturnAsStream"`, `streamCompression: "gzip"`, monitor `Tracing.bufferUsage`, and treat `dataLossOccurred == true` as degraded. Attach to the exact target/session first.

```json
{
  "method": "Tracing.start",
  "params": {
    "transferMode": "ReturnAsStream",
    "streamFormat": "json",
    "streamCompression": "gzip",
    "traceConfig": {
      "recordMode": "recordAsMuchAsPossible",
      "enableSampling": true,
      "includedCategories": ["devtools.timeline", "disabled-by-default-devtools.timeline", "v8", "blink.user_timing", "loading"]
    }
  }
}
```

Add `memory-infra` for memory investigations. JSON trace format is legacy in the CDP spec (prefer `proto` only if downstream tooling consumes Perfetto).

## Pitfalls

Don't chase Lighthouse score deltas without a trace · don't trace desktop-fast when issue is mobile · don't compare runs across different machines · don't use navigation audits for interaction bugs · don't call runs "clean" when console/network errors fired · don't ignore 3rd-party costs.

## References
[DevTools Performance](https://developer.chrome.com/docs/devtools/performance/overview/) · [Reference](https://developer.chrome.com/docs/devtools/performance/reference/) · [Lighthouse](https://developer.chrome.com/docs/devtools/lighthouse/) · [Insights](https://developer.chrome.com/docs/performance/insights/) · [CDP Tracing](https://chromedevtools.github.io/devtools-protocol/tot/Tracing/) · [CDP Performance](https://chromedevtools.github.io/devtools-protocol/tot/Performance/) · [Memory](https://developer.chrome.com/docs/devtools/memory-problems/).
