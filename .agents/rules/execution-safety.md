---
description: "Sandbox-first execution, push routing, secret handling, scratchpad runs, and process/limit safety."
globs: "*"
alwaysApply: false
trigger: model_decision
---

# Execution Safety

- **Least-access first:** Harness-native read/edit tools and approved read-only `lsp` MCP navigation first. For shell, use minimal sandbox (offline, no host writes); use a container directly when builds/tests need runtime/deps/scratch/limits.
- **Mismatch vs. denial:** Approved bounded ops cover scoped native execution when sandbox is unsuitable. On failure, distinguish env mismatch from safety/auth denial; inspect side effects, retry once natively (same scope/timeout) only if host context is required. Never loop, widen effects, disable checks, or edit host config.
- **Approved Git push:** On sandbox SSH error, retry exact approved remote/ref once natively with workdir/timeout—never force push, alter SSH, or touch user processes.
- **MCP containers:** Tool ops, not host commands to double-sandbox; offline forbids unapproved pulls/installs.
- **Secrets:** Never read `.env` values, dump `env`/`export`, expand secrets, or log credentials (templates/key names/existence checks allowed).
- **Scratch & ephemerals:** Use scratchpad resolver (`repo_id`). Ephemeral deps only (`uv run --with`, `bun run`); `uvx`/`npx`/`bunx` for published packages. No global installs without approval; package resolution never overrides network/install permissions.
- **Bounds & processes:** Size timeouts 3–10× expected workload ([Limit sizing](references/limit-sizing.md)); extend healthy jobs instead of retrying same limit. Recursive/stress ops need containers/VMs with verified CPU/RAM/swap/PID/storage/network bounds. Never touch user processes; use `agent-*` tmux/screen + `/tmp/agent-<name>.log` ([Multiplexers](references/multiplexer-management.md)), or native waits.
