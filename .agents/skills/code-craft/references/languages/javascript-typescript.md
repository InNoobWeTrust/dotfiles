# JavaScript and TypeScript Default Stack

Greenfield defaults for JS/TS services, libraries, and tooling. Retain existing compatible repo choices.

## Code style — `web-oxfmt`

Project-pinned Vite+/Oxfmt for compatible new browser apps; else Biome if sufficient; else ESLint + Prettier. Resolve once, keep established tools, send the same [style contract](../style-policy.md) to producers/reviewers; never run competing formatters.

Follow applicable naming/API advice from the [Google TS guide](https://google.github.io/styleguide/tsguide.html) (JS guide points there). Layout belongs to the formatter (Google TS single quotes ≠ Oxfmt/Prettier double-quote defaults). Verify actual command, cwd/workspace, and effective config (`vp fmt --check` resolves from cwd; `vp check` uses workspace root). Check [Oxfmt defaults](https://oxc.rs/docs/guide/usage/formatter/config-file-reference.html) vs [Prettier](https://prettier.io/docs/en/options) and ensure framework parsers/plugins are installed.

## Baseline

- Strict TypeScript; **Bun** default for packages/scripts/apps (Node.js only when deps/targets/existing project require it).
- Vite+ toolchain (bundled Vitest, Oxlint, Oxfmt) for compatible new browser apps; Playwright for E2E. Note: Vite+ currently documents Node.js as its tooling runtime even when using Bun as package manager.
- Always keep `tsc --noEmit` (or equivalent) as a type-check gate (`vp check` requires `lint.options.typeAware: true` and `typeCheck: true`).
- Use platform `fetch`/Web APIs. Validate external boundaries with **Zod** (not purely static internal values).
- Prefer `using` / `await using` for scope-owned disposables ([TS Handbook](https://www.typescriptlang.org/docs/handbook/variable-declarations.html#using-declarations)).

## Standalone Bun Dependencies

Inspect deps from the script directory and retain resolved majors. Use Bun [versioned imports](https://bun.sh/docs/runtime/auto-install#version-specifiers) (e.g. `"zod@4"`, `"@modelcontextprotocol/sdk@1/server/mcp.js"`); do not version Node built-ins. Prefer repo manifest/lockfile when available; never downgrade to hide code bugs.

## CLI & TUI

Commander (or citty/cac) for parsing; Zod/Valibot for validation; Chalk/picocolors + cli-table3/boxen for output; `@clack/prompts` for inline wizards; OpenTUI (verify [runtime/platform support](https://github.com/anomalyco/opentui/tree/main/packages/core#runtime-and-platform-support)) or Ink (Node LTS) for full-screen TUIs. See [CLI & TUI Stacks](cli-tui-stacks.md).
