# MCP Configuration Management (`mcp-sync`)

**No shared canonical `.agents/mcp.json` exists (intentional).** Edit each harness's native config file directly. Use **absolute paths or commands on `$PATH`** (harnesses run from arbitrary cwd). Check symlink targets with `ls -la <live-path>` before assuming edits are live.

## Harness paths & schemas

*(Example tracked paths for one installation; verify actual consumer/launch adapter, `XDG_CONFIG_HOME`, `CODEX_HOME`.)*

| Harness | Example Path | Key / Disable Control |
|---|---|---|
| **OpenCode** | `~/.config/opencode/opencode.jsonc` | `mcp.servers.<name>` with `"type": "local"`, combined `"command": ["bin", "arg"]`, `"disabled": true/false` (preserve `codemode`, `timeout`) |
| **Claude Code** | `~/.claude/mcp.json` (via launcher wrapper) | `mcpServers.<name>` (`command`, `args`); preserve wrapper disable metadata if present |
| **Gemini CLI** | `~/.gemini/config/mcp_config.json` | `mcpServers.<name>` (`command`, `args`, `"disabled": true/false`) |
| **Codex** | `~/.codex/config.toml` | `[mcp_servers.<name>]` (`command`, `args`, `enabled = false`) |

## Browser policy & edit protocol

- Default browser = `terminal-browser` (not an always-on MCP). Never add browser/Chrome MCPs as a sync side effect; preserve existing disabled Chrome entries.
- **Protocol:** (1) Target active harness only unless asked for all; (2) read current file; (3) merge in native schema preserving unrelated settings, env refs, disabled flags, and harness-specific options; (4) save (verify symlink if applicable); (5) report changes per file; (6) **remind user to restart/reload harness** (never auto-restart processes).
- Never create `.agents/mcp.json` or derive one harness's config from another.

Schema ref: [Codex config schema](https://github.com/openai/codex/blob/main/codex-rs/core/config.schema.json) (`RawMcpServerConfig`).
