---
metadata:
  source-inspected: "2026-12-19"
  source-inspection-note: "Source/docs verified for Fyne, Gio, LVGL, Avalonia, Dear ImGui Test Engine, Flutter, JavaFX/Swing; not executed locally; disk sizes are order-of-magnitude."
---

# Headless GUI loops in other languages

Selects an agent-verifiable GUI stack without Rust's build footprint (keep an existing GUI stack; use this only for its headless loop or greenfield selection). Score candidates on 3 pillars: **Image** (offscreen render), **Tree** (widget/a11y dump), **Input** (pointer/key/text injection).

## Shortlist

| Stack | Framework | Image | Tree | Input | Disk | Best for |
|---|---|---|---|---|---|---|
| **Go** | **Fyne** (`fyne/v2/test`) | `Canvas.Capture()` | `RenderToMarkup` (≥2.6) | `Tap/Type/Drag/Scroll/MoveMouse` | Light | Full loop, fastest iteration |
| **C** | **LVGL** + harness | Snapshot buffer (encode PNG) | Widget tree | Input injection (`tests/main.py`) | Lightest | Embedded/device panels |
| **C#** | **Avalonia.Headless** | `CaptureRenderedFrame()` (`UseSkia()`, `UseHeadlessDrawing=false`) | Manual control walk | Key/mouse/wheel/drag-drop | Moderate (.NET) | Closest 1:1 to Rune |
| **C++** | **Dear ImGui + Test Engine** | Offscreen + `ImGuiScreenCaptureFunc` | Item/ID hierarchy | Mouse/key/gamepad | Light (check Test Engine license) | Tool/debug UIs |
| **Go** | **Gio** (`gpu/headless`) | Op list → image (needs GPU backend) | None | Manual | Light | Custom-drawn pixels only |
| **Python** | **PySide6** (`QT_QPA_PLATFORM=offscreen`) | `QWidget.grab()` | QObject tree | `QTest` | Mod-heavy | Native widgets + tree |
| **Python** | **pygame-ce + pygame_gui** (`SDL_VIDEODRIVER=dummy`) | Surface save | Manual traversal | Posted events | Very light | Canvas UI |
| **Dart** | **Flutter** | Golden files | Widget/element/render trees | `WidgetTester` | Heavy | Best loop if disk is free |
| **Java** | Swing / JavaFX Monocle | `BufferedImage` / `Node.snapshot` | Scene graph | Partial | Moderate | Only if JVM already present |

*Caveats:* Fyne `test.NewCanvas()` alone has no painter (use `test.NewApp()` + `test.NewWindow()`). LVGL/Avalonia/Fyne lack true virtual clocks (Avalonia uses real-time + force-tick). Dear ImGui Test Engine is free only for individuals/OSS/edu/small business.

## Non-fits & decision order

- **Non-fits:** TUIs (OpenTUI/Ratatui/Textual/Bubble Tea) · Godot `--headless` (no render) · SwiftUI (needs Xcode/Apple SDK) · Electron/Playwright (heavier than Rust) · Tauri/Slint (Rust-backed) · Wails (webview → browser loop).
- **Order:** least disk + full loop → **Fyne** · embedded → **LVGL** · Rune-equivalent → **Avalonia.Headless** · C++ tool UI → **ImGui + Test Engine** · Python → **pygame_gui** / **PySide6** · disk matters → skip Flutter/Electron/Tauri.

## Phase adaptations (5–7)

- **5a:** toolkit's native design system/tokens + `DESIGN.md` (no Carbon React).
- **6:** centralized theme constants (not CSS vars); toolkit roles/labels/focus/a11y tree (flag gaps on canvas/immediate-mode UIs).
- **7:** headless loop (image + tree + script) + contrast check from tokens; browser QA only for webview/HTML. Deep track supplements partial loops with display/CI runner or marks `UNVERIFIED`.
