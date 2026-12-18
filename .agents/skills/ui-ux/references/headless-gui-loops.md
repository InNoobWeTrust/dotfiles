---
metadata:
  source-inspected: "2026-12-19"
  source-inspection-note: "Verified from upstream source and documentation for Fyne, Gio, LVGL, Avalonia, Dear ImGui Test Engine, Flutter and JavaFX/Swing. Frameworks were not installed or executed; disk statements are order-of-magnitude and need local measurement."
  review-after: "when a shortlisted framework's headless API or a toolchain's disk profile changes"
---

# Headless GUI loops in other languages

Use when a GUI must be agent-verifiable but the project should avoid Rust's build
footprint. This reference selects a stack; it does not replace the parent skill's
design phases or the fit rules in [rune.md](rune.md).

If the project already has a GUI stack, keep it and use this reference only to find
its headless testing loop. It is for greenfield selection or an explicitly requested
stack change, not for migrating a working app.

The Rune-style loop has three pillars. Score a candidate on all three, not just screenshots:

1. **Image** — render a frame to an image without a display server.
2. **Tree** — dump the widget/element/accessibility hierarchy with geometry or state.
3. **Input** — inject pointer, keyboard and text events. Clock control varies by stack;
   only some harnesses offer deterministic virtual time.

## Shortlist

| Stack | Framework | Image | Tree | Input | Disk cost | Best for |
|---|---|---|---|---|---|---|
| **Go** | **Fyne** (`fyne.io/fyne/v2/test`) | `Canvas.Capture()` | `test.RenderToMarkup` (Fyne ≥ 2.6) | `Tap`, `Type`, `Drag`, `Scroll`, `MoveMouse` | Light: Go toolchain + small module cache | Full loop, fastest iteration |
| **C** | **LVGL** + its test harness | Snapshot buffer (encode PNG yourself) | Widget object tree | Input-device injection in tests | Lightest: C compiler + small libraries | Embedded/device panels, dashboards |
| **C#** | **Avalonia.Headless** | `CaptureRenderedFrame()` bitmap | Full control tree (manual walk) | Keyboard, mouse, wheel, drag-drop helpers | Moderate: shared .NET SDK | Closest 1:1 to Rune's model |
| **C++** | **Dear ImGui + Test Engine** | ~ needs an offscreen backend and capture callback | Item/ID queries | Mouse, keyboard, gamepad injection | Light: C++ + ImGui | Tool-style and debug UIs (check license) |
| **Go** | **Gio** (`gioui.org/gpu/headless`) | Renders an op list to an image | None (immediate mode) | Manual event injection | Light | Custom-drawn UI where only pixels matter |
| **Python** | **PySide6** offscreen | `QWidget.grab()` | QObject tree | `QTest` events | Moderate-heavy wheel | Native widgets with a real tree |
| **Python** | **pygame-ce + pygame_gui** | Surface save | Manual UI element traversal | Posted events | Very light | Canvas UI, not native widgets |
| **Dart** | **Flutter** widget and golden tests | Golden files | Widget, element and render trees | `WidgetTester` | Heavy: Flutter SDK | Best loop when disk is not the constraint |
| **Java** | Swing offscreen / JavaFX Monocle | Paint to `BufferedImage` / `Node.snapshot` | Component/scene graph | `dispatchEvent` / partial | Moderate: JDK (+ OpenJFX) | Only when a JVM is already present |
| **TS/JS** | Playwright + a web UI | Screenshot | DOM snapshot | CDP input | Heavy: browser + `node_modules` | No disk win over Rust |

## Details

**Go + Fyne** has all three pillars in its test package. `test.NewApp()` installs the test driver;
`test.NewWindow()` creates a virtual window whose canvas uses the software painter.
`Canvas.Capture()` returns an image, `RenderToMarkup` (Fyne ≥ 2.6) dumps the element tree, and
`Tap`, `Type`, `Drag`, `Scroll` and `MoveMouse` inject input. `test.NewCanvas()` alone has no painter
and captures a blank image. Animations are ticked once to their end state, not driven by a
controllable clock.

**C + LVGL** is the lightest complete loop. LVGL has an object tree, snapshot rendering (the
snapshot API returns a draw buffer; encode it to PNG yourself), and an image-comparison test
harness with input events and reference PNGs (`tests/main.py`). It targets embedded UI, so expect to
build more desktop chrome yourself.

**C# + Avalonia.Headless** is the closest match to Rune's model: a windowless platform with the
full control tree, layout, styling and binding, simulated keyboard/mouse/wheel/drag-drop, and
`CaptureRenderedFrame()`. That returns a `WriteableBitmap?`, which you save as PNG; set
`UseHeadlessDrawing = false` with `UseSkia()` for real pixels (the default fake backend draws
nothing). The control tree is traversed manually; there is no built-in dumper. xUnit and NUnit
packages exist. Its headless render timer is real-time with a force-tick helper, not a virtual
clock.

**C++ + Dear ImGui + Test Engine**: Dear ImGui is MIT, but the Test Engine folder has its own
license: free for individuals, education, open source and small businesses, paid for larger ones.
The engine injects end-user input, finds items by path and exports screenshots or video, but pixel
capture needs a rendered frame plus a backend-provided `ImGuiScreenCaptureFunc`; headless no-render
runs cover input and item queries, not images. It is immediate mode, so the "tree" is the item/ID
hierarchy rather than retained widgets.

**Go + Gio** exposes `gpu/headless.NewWindow(width, height)` to render an operation list to an
image. It still needs an available GPU backend (EGL/Vulkan on Linux, D3D11 on Windows, Metal on
macOS) and provides no widget tree or input harness; the app owns both.

**Python**: PySide6 with `QT_QPA_PLATFORM=offscreen` gives native widgets, a QObject tree, QTest
input and `grab()` rendering, at the cost of a large wheel; verify the offscreen plugin on the
installed Qt version. `pygame-ce` + `pygame_gui` under `SDL_VIDEODRIVER=dummy` is tiny, but it is a
canvas UI with no dump helper (traverse the element tree yourself), and upstream tests do not
enable the dummy driver, so offscreen behavior is yours to verify.

**Dart + Flutter** has excellent widget tests (fake environment, golden images, input simulation,
tree dumps) but the SDK is the heaviest item on this list. Choose it for loop quality only if disk
is not the reason for leaving Rust.

**Java**: Swing needs a JDK and can paint components to a `BufferedImage` and dispatch events with
no display, but it cannot create `JFrame`/`JDialog` headless and key/focus dispatch is limited.
JavaFX needs OpenJFX beyond the JDK, plus Monocle (Linux/embedded) and a software prism for
`Node.snapshot`; input support is partial.

## Explicit non-fits

- **Terminal UI libraries** (OpenTUI, Ratatui, Textual, Bubble Tea) are not GUI canvases.
- **Godot `--headless`** disables rendering, so there is no image to inspect.
- **SwiftUI** has no cross-platform headless harness; testing normally needs the simulator and
  Xcode, and even a macOS-only `ImageRenderer` path requires the Apple SDK.
- **Electron / Playwright** has a great loop but the browser download plus `node_modules` can
  exceed a Rust `target/`.
- **Tauri** is Rust-backed. **Slint** also has a Rust core. Both defeat the disk goal.
- **Wails (Go)** is a webview app; its frontend loop is a browser test (for example Playwright),
  so the disk profile is closer to Node.

## Phase adaptations for native non-Rust stacks

When `ui-ux` Phases 5–7 apply, adapt the web-specific gates:

- **Phase 5a:** use the toolkit's native design system and token layer, or its stock theme plus a
  documented `DESIGN.md`. Do not adopt Carbon's React components for a native toolkit.
- **Phase 6:** token compliance means centralized theme constants, not CSS variables. Accessibility
  uses the toolkit's roles, labels, focus and keyboard semantics and its accessibility tree, not
  semantic HTML. Canvas and immediate-mode UIs without semantic widgets need an explicit accessible
  layer or a flagged gap.
- **Phase 7:** rendered inspection uses the headless loop (image + tree + script). Browser QA applies
  only to webview/HTML frontends. Contrast still has to be checked from token values.
- **Deep track:** use the framework's headless runner; when its loop is partial, supplement with a
  real display/CI runner or mark the missing evidence unverified.

## Disk check

Framework source is rarely the cost; toolchains, SDKs and package caches dominate. Order of
magnitude: a Go toolchain is a few hundred MB, a C toolchain is often already present, Python
wheels range from tiny (pygame) to hundreds of MB (PySide6), and the .NET and Flutter SDKs are larger
still. Rust's real problem is per-project `target/` growth, which a large workspace amplifies.
Measure the actual install for the target project before committing; do not treat these
descriptions as measurements.

## Decision order

1. Need the full loop with the least disk: **Go + Fyne**.
2. Embedded/device UI: **C + LVGL**.
3. Want Rune's exact model and can afford the SDK: **C# + Avalonia Headless**.
4. Tool/debug UI in C++, with a compatible license: **Dear ImGui + Test Engine**.
5. Custom-drawn Go UI where only the image matters: **Gio**.
6. Python quick UI: **pygame_gui** for lightness, **PySide6** for native widgets.
7. Disk is the reason for leaving Rust: do not pick Flutter, Electron or Tauri.

Evidence limit: these loops are source/documentation verified, not executed in this reference's
authoring run. Clock determinism, offscreen behavior and input APIs differ by stack and version;
confirm them against the installed framework before relying on them.
