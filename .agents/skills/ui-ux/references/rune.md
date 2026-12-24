---
metadata:
  source-inspected: "2026-12-19"
  source-inspection-note: "Pre-release APIs/flags change between dev revisions; pin exact rev."
---

# Rune (native Rust UI framework)

[Rune](https://github.com/anomalyco/rune) is Anomaly's native GPU-rendered Rust UI framework (MIT) for macOS, Windows, Linux (X11/Wayland), iOS, Android, web canvas (wasm), and overlays. `rune-kit` provides themable components; `rune-theme-opencode` is a starter theme.

## Headless verification loop

Apps via `rune::run` / `App::run` / `rune::run_windows` expose the headless CLI in debug builds (opt-in `tooling` feature for release) on a deterministic virtual clock with no display server (CPU fallback proves layout/text/painting—**not** GPU-only blur/shaders/video).

| Flag | Output |
|---|---|
| `--snap out.png` | Rendered frame (scene + virtual time) |
| `--tree tree.json` | Element, layout/drawn, style, and accessibility tree |
| `--script demo.json` | Synthetic input (`tap/click/drag/wheel/scroll/key/type/focus_key`) |
| `--trace run.jsonl` / `--strip strip.png` / `--video demo.mp4` | Motion trace / frame strip / clip (needs `ffmpeg` on `PATH`) |
| `--html out.html` | Static first-paint HTML/CSS |

Companions: `--scene NAME`, `--size WxH`, `--scale N`, `--at SECS`, `--settle`, `--prefer reduce-motion`, `--window KEY`, `--list-scenes`, `--list-windows`. `App::headless_runtime` (and `_with_on_ready`) runs the same loop inside `cargo test`. Non-Rust loops: [headless-gui-loops.md](headless-gui-loops.md).

## Fit rules

- **Use when:** Rust native desktop/mobile/web-canvas app needing animation/GPU/overlays, headless agent verification, cross-platform native output, and can pin a pre-release `dev` rev.
- **Do not use when:** existing compatible UI stack exists (egui/iced/Slint/GPUI/Tauri/Dioxus/Leptos) · **Terminal/TUI** (keep Ratatui/OpenTUI/Textual) · **Web DOM product** (canvas only) · non-Rust stack · stable-API requirement · simple CLI/notebook · tight toolchain/disk budget.

## Phase adaptations (5–7)

- **5a:** map `DESIGN.md` to `Kit`/theme tokens (else `Kit::neutral()` or `rune-theme-opencode`). No Carbon React components.
- **6:** zero literal colors/sizes in view code (`Kit`/theme constants); Rune roles/labels/focus/keyboard + a11y tree (not semantic HTML); check `rune-kit` before building custom.
- **7:** `--snap` + `--tree` + `--script` replace browser QA (reserve real window for GPU-only effects); verify contrast from tokens.

## Adoption & Linux notes

```toml
rune = { git = "https://github.com/anomalyco/rune", rev = "<dev rev>" }
```
CLI: `cargo install --git https://github.com/anomalyco/rune --rev <dev rev> rune-cli` → `rune new`, `rune dev`, `rune check`, `rune bundle`, `rune doctor`. Linux runtime libs: `libxkbcommon`, `wayland-client` (+ `libxkbcommon-x11-0`, `mesa-vulkan-drivers` for X11/software Vulkan); windowed musl needs `-C target-feature=-crt-static`. Lookalikes: `rune-headless` (WAI-ARIA primitives), OpenUI (web generative UI), OpenTUI (TUI).
