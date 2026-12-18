---
metadata:
  source-inspected: "2026-12-19"
  source-inspection-note: "Inspected upstream README, ARCHITECTURE.md, core crate docs, examples index, CLI docs and headless tooling argument definitions at one dev revision. The project is pre-release; APIs and tooling flags change between revisions."
  review-after: "1–2 real uses or when the project's pinned Rune revision changes"
---

# Rune (native Rust UI framework)

[Rune](https://github.com/anomalyco/rune) is Anomaly's native, GPU-rendered UI framework written in
Rust (MIT). Apps are plain Rust view functions over retained state, and Rune supplies its own
renderer, text stack, flex/grid layout engine and spring animation.

```rust
fn view(s: &State, _: &mut Cx<State>) -> El {
    col().w_full().h_full().center().gap(16.0)
        .child(text(if s.on { "Lights on" } else { "Lights off" }).font(type_::TITLE))
        .child(el().key("switch").role("switch").label("Lights").checked(s.on))
}
```

Hosts include macOS, Windows, Linux (X11/Wayland), iOS, Android, the web (wasm canvas),
transparent overlays, embedded surfaces and custom compositors. `rune-kit` supplies themable
components and `rune-theme-opencode` is one ready theme.

## Why it fits agent-built UI

Apps started through `rune::run`, `App::run` or `rune::run_windows` include the headless CLI in
debug builds; release builds opt in with the `tooling` feature. It runs on a deterministic virtual
clock with no display server, using the real renderer and layout engine offscreen (falling back to
the CPU renderer when no GPU is available). Some hosts and flags are narrower: `--keys`/`--pointer`
overlays need the `keys-overlay` feature, several capture flags are marked experimental, and
overlay-heavy apps may have limited headless coverage.

CPU fallback can prove layout, text and ordinary painting; it cannot prove GPU-only effects such as
blur, custom shaders or native video surfaces. Check those in a GPU-backed or real-window run.

| Flag | Output |
|---|---|
| `--snap out.png` | Rendered frame for a scene and virtual time |
| `--tree tree.json` | Element tree with layout/drawn rects, styles and accessibility tree |
| `--script demo.json` | Timestamped synthetic input: `tap`, `click`, `drag`, `wheel`, `scroll`, `key`, `key-up`, `type`, `focus_key` |
| `--trace run.jsonl` | Frame-by-frame motion trace |
| `--strip strip.png --script demo.json --frames 24 --every 3` | Frame strip |
| `--video demo.mp4` | Encoded clip |
| `--html out.html` | Static HTML/CSS of the page's first paint |

Companion flags: `--scene NAME` (app-defined states), `--size WxH`, `--scale N`, `--at SECS`,
`--settle`, `--prefer reduce-motion`, `--window KEY`, `--list-scenes`, `--list-windows`.
`--video` streams frames to ffmpeg, so video capture needs ffmpeg on `PATH`; PNG, tree and HTML
outputs do not.

`App::headless_runtime` exposes the same loop to `cargo test` for clicks, keys, text input, timers
and layout/accessibility assertions. `on_ready` is skipped by default: use
`App::headless_runtime_with_on_ready` or `--realtime` when ready-time setup must run.
`App::playground` browses stories registered with `rune-register`; launch with `--playground` or
snapshot a story by ID.

This is the main reason to prefer Rune for an agent-built UI: the agent can inspect its own work as
pixels, semantics and geometry instead of guessing from source. For the same loop in other
languages, see [headless GUI loops](headless-gui-loops.md).

## Use it when

- The application is Rust and the deliverable is a native desktop, mobile or web-canvas app.
- The UI benefits from animation, GPU effects, overlays or a component kit.
- The agent must verify layout, states, interactions or accessibility without a display.
- Cross-platform native output (including iOS/Android) is wanted from one codebase.
- The project can pin a pre-release git revision and tolerate API churn.

## Do not use it when

- **An existing compatible UI stack exists:** adding a feature to an egui, iced, Slint, GPUI,
  Tauri, Dioxus or Leptos app is not a reason to adopt Rune. Migrate only on an explicit stack-change
  request with an approved pin and plan.
- **Terminal/TUI:** Rune has no terminal host or ANSI backend. Keep Ratatui (Rust), OpenTUI (TS),
  Textual (Python) or the project's existing TUI stack.
- **Web DOM product:** the web target draws into a canvas. `--html` is a static first-paint export
  for readers that never run the wasm, not a replacement for a web app framework.
- **Non-Rust application stack:** the app API is Rust. Do not assume a JS/TS/Python SDK.
- **Stable-production API:** upstream is pre-release (`0.0.0-dev.N` snapshots; consumers pin a
  `dev` rev). Without an accepted pin, API churn is a real risk.
- **Simple CLI, script, data notebook or document:** use ordinary CLI or scripting tooling.
- **No toolchain or dependency budget:** the workspace is large, pins its Rust toolchain and pulls a
  big dependency graph; the first build is heavy.

## Design-system and phase adaptations

When `ui-ux` Phases 5–7 apply to a Rune app, adapt them instead of forcing web-specific gates:

- **Phase 5a:** map `DESIGN.md` tokens onto Rune `Kit`/theme tokens. With no `DESIGN.md`, start from
  `rune-kit`'s `Kit::neutral()` or a Rune theme such as `rune-theme-opencode`; do not adopt Carbon's
  React components. Carbon may inform general spacing, contrast and type principles only.
- **Phase 6:** token compliance means no literal colors or arbitrary sizes in view code; centralize
  them in the `Kit`/theme or named constants (no CSS-variable requirement). Accessibility uses Rune
  roles, labels, focus and keyboard semantics plus the accessibility tree, not semantic HTML. Check
  `rune-kit` components before writing new ones.
- **Phase 7:** rendered inspection is `--snap` at the agreed sizes, `--tree` for semantics and
  geometry, and `--script` for interactions; a browser is not required. For the Deep track, the
  headless Rune runner replaces the browser-QA executor, with a real window reserved for GPU-only
  effects. Contrast still has to be checked from the token values.

## Adoption path

Commands from the upstream repository root use package names such as `hello`; in a downstream app
use your own package name.

```toml
[dependencies]
rune = { git = "https://github.com/anomalyco/rune", rev = "<dev rev>" }
```

`rune new` scaffolds an app and resolves upstream `dev` to a pinned revision. Otherwise pin the
current `dev` commit and keep every Rune dependency on the same URL and rev. Start from
`examples/hello`, then the examples index.

```sh
cargo install --git https://github.com/anomalyco/rune --rev <dev rev> rune-cli
rune new my-app                # scaffold
rune dev                       # hot-reload / watch loop
rune check                     # verify pins
rune bundle                    # package desktop builds
```

Headless examples from the upstream root:

```sh
cargo run -p hello -- --snap target/hello.png --scene on
cargo run -p hello -- --tree target/hello.json
cargo run -p hello -- --script <script.json> --strip target/hello-strip.png
```

## Platform notes (Linux)

Install the runtime libraries: Debian/Ubuntu `libxkbcommon0 libwayland-client0` (plus
`libxkbcommon-x11-0` and `mesa-vulkan-drivers` for X11/Xvfb or software Vulkan), Fedora
`libxkbcommon wayland-client`, Arch `libxkbcommon wayland`. Windowed musl builds need
`-C target-feature=-crt-static`. `rune doctor` checks the toolchain and platform prerequisites.
Headless snapshots need no display server.

## Distinguish from lookalikes

- `rune-headless` crate: WAI-ARIA behavioural primitives, not a headless renderer.
- OpenUI: a web generative-UI component language and draft surface; unrelated to Rune.
- OpenTUI: a terminal UI engine; Rune is not a TUI and does not replace it.
- The `rune` CLI: scaffolding/dev/bundling, not the framework API.

## Sources

- <https://github.com/anomalyco/rune>
- Upstream `README.md`, `ARCHITECTURE.md`, `crates/rune/README.md`, `examples/README.md`,
  `crates/rune-cli/README.md` and the tooling argument definitions at the inspected revision.
