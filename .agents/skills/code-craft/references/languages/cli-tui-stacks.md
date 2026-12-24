# Modern CLI and TUI Stacks

Greenfield defaults for selecting TUI, inline prompt, CLI parser, validation, and styling libraries. Existing repo standards win.

## Five Architectural Roles

1. **Full-Screen TUI:** Alternate screen buffer, cursor/drawing control, widget tree, reactive event loop, mouse support.
2. **Inline Prompts / Wizards:** Scrolling stdout with in-place menus, confirms, spinners (no alternate buffer).
3. **CLI Parser:** Subcommands, flags, positional args, `--help`, shell completion.
4. **Schema & DTO Validation:** Type coercion, structural checks, env parsing, boundary validation.
5. **Styling & Output:** ANSI colors, box drawing, tables, syntax highlighting, progress bars.

## Cross-Language Matrix

| Language | Full-Screen TUI | Inline Prompts | CLI Parser | Validation | Styling |
|---|---|---|---|---|---|
| **TS / Bun / Node** | **OpenTUI** (verify runtime) / Ink | **@clack/prompts** | **Commander** / citty | **Zod** / Valibot | **Chalk** / picocolors / cli-table3 |
| **Python (`uv`/`pixi`)** | **Textual** | InquirerPy | **Typer** | **Pydantic v2** / explicit checks | **Rich** |
| **Rust** | **Ratatui** | **inquire** | **clap** (derive) | **Serde** + **validator** | **owo-colors** + comfy-table + indicatif |
| **Go** | **Bubble Tea** | **Huh?** | **Cobra** / kong | **go-playground/validator** | **Lip Gloss** + Bubbles / pterm |
| **C# (.NET 8/9+)** | **Terminal.Gui** | **Spectre.Console** | **Spectre.Console.Cli** | **FluentValidation** | **Spectre.Console** |
| **Zig** | **Vaxis** | stdlib / vaxis | **cova** / zig-clap | `comptime` structs | Vaxis cell styling |

## Key Ecosystem Notes

- **TypeScript/JS:** OpenTUI (`@opentui/core`, `react`, `solid`) offers high-framerate Zig rendering; verify [runtime/platform support](https://github.com/anomalyco/opentui/tree/main/packages/core#runtime-and-platform-support) (Node ESM/FFI) — do not assume Node LTS compatibility. Use **Ink** for Node LTS. `@clack/prompts` for wizards; Commander (or citty/cac) for parsing; Zod (or Valibot) for validation; Chalk/picocolors + cli-table3/boxen for output.
- **Python:** Textual (async TUI), InquirerPy (prompts), Typer (Click + Rich help), Pydantic v2 / `pydantic-settings` (boundary validation — stdlib `dataclass`/`TypedDict` do **not** enforce or coerce external input), Rich (output).
- **Rust:** Ratatui (TUI — **do not substitute Rune**, which is a native GPU UI framework with no terminal/ANSI backend), `inquire` (prompts), `clap` derive (CLI), Serde + `validator`, `owo-colors` / `comfy-table` / `indicatif` / `miette`.
- **Go:** Bubble Tea (Elm TUI), Huh? (forms), Cobra (enterprise) / kong (small), `go-playground/validator` + `caarlos0/env`, Lip Gloss + Bubbles / pterm.
- **C# (.NET 8/9+):** `Spectre.Console` + `Spectre.Console.Cli` (unified styling/prompts/CLI), `Terminal.Gui` (TUI), `FluentValidation`.
- **Zig:** Vaxis (Kitty keyboard/truecolor TUI), `cova`/`zig-clap`, `comptime` + `std.json`.

## UX Guide

- **Simple script/filter:** CLI parser + basic styling; disable ANSI when `!stdout.isTTY`.
- **Setup wizard/generator:** Inline prompts in scrollback; avoid alternate screen takeover.
- **Monitor/dashboard/editor:** Full-screen TUI; handle `SIGWINCH` and restore terminal state on exit.
