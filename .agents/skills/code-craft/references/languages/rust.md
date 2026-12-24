# Rust Default Stack

Greenfield defaults for Rust services and CLIs. Retain existing compatible repo choices.

## Code style — `rust-rustfmt`

Follow the [Rust Style Guide](https://doc.rust-lang.org/style-guide/) and `cargo fmt --check` in the approved package/workspace context (resolve toolchain, crate edition, and style edition). The [Google Rust guide](https://google.github.io/styleguide/rustguide.html) adds optional company-scoped guidance; `cargo fmt` checks layout only. Carry the resolved [style contract](../style-policy.md) to reviewers.

## Baseline

- Cargo workspaces, `cargo fmt`, `cargo clippy`, `cargo test`; `cargo-audit` (advisories) and `cargo-deny` (licenses/sources) when required.
- `serde` (`serde_json`/`toml`), `thiserror` (library errors), `anyhow` (app boundaries).
- `tokio` (async I/O), `axum` + `tower`/`tower-http`, `tracing` + `tracing-subscriber`.
- `clap` derive (CLI), `inquire` (prompts), `Ratatui` (full-screen TUI), `owo-colors`, `comfy-table`, `indicatif`, `miette`, `validator`. See [CLI & TUI Stacks](cli-tui-stacks.md).
- Native desktop/mobile/web-canvas UI: prefer **Rune** on greenfield work when pinning a pre-release `dev` revision is acceptable (headless render/tree/script loop); retain existing UI stacks (egui, iced, Slint, GPUI, Tauri, Dioxus). Rune is **not** a TUI and does not replace Ratatui.

## Persistence & Embedded Analytics Lookup

Choose engine and access mode (local/sync/remote) before adapter: native **Turso** for embedded/local-first relational DB; **libSQL** for direct SQLite-file access (distinct engines/drivers, not interchangeable). Query [code-reasoning.csv](../../assets/code-reasoning.csv) via [catalog querying](../pattern-catalog.md#querying-the-catalog) for `reason-rust-toasty`, `reason-rust-sqlx`, `reason-rust-diesel`, `reason-rust-libsql`, `reason-rust-turso`.

For Rust/Arrow-native analytical SQL needing custom providers/functions/planners, query `reason-datafusion-embedded-analytics` (in-process engine; not distributed/OLTP/orchestrator; DuckDB remains general default). Results are candidates — verify versions, modes, ops, security, and resource limits before adoption.
