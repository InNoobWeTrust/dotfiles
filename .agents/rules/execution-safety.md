---
description: "Load before the first shell command and throughout sandbox, container, Git push routing, secret handling, or background process execution."
globs: "*"
alwaysApply: false
trigger: model_decision
---

# Execution Safety

- **Least-access environment first:** Prefer native read/search/edit tools. For shell commands, choose the compatible sandbox exposing minimal host access (offline, no host writes by default). Prefer a suitable container directly when builds/tests need a coherent runtime, dependencies, writable scratch, or process limits cleanly.
- **Mismatch vs. denial routing:** Explicit approval of a bounded operation (e.g., "commit and push") covers scoped native execution when the sandbox is unsuitable, unless higher-priority isolation forbids it. On sandbox failure, distinguish environment mismatch from safety/auth denial; inspect prior side effects first, use a compatible sandbox if suitable, or briefly explain and retry once via native shell with the same scope and timeout when host context is genuinely required. Never loop, widen effects/budgets, disable checks, or edit host config. Check all permitted routes before reporting blocked.
- **Approved Git push routing:** When host SSH config/sockets fail inside a sandbox (e.g., SSH "Bad owner or permissions" inside sandbox), retry the exact approved remote/ref once via native shell with explicit workdir and timeout—never force push, alter SSH settings, or touch user processes.
- **MCP container lifecycle:** Container/engine provisioning operations are tool operations, not host shell commands to double-sandbox; offline execution still forbids unapproved image pulls or dependency installs.
- **Secrets:** Never read real `.env` values, dump `env`/`export` state, expand secrets, or log credentials (templates, key names, and value-free existence checks are allowed).
- **Scratch & ephemeral runs:** Use the project scratchpad resolver (with the stable `repo_id`) within filesystem permissions; keep durable plans/boards in assigned scopes. Run custom scripts from approved scratch with ephemeral deps (`uv run --with`, `bun run`); use `uvx`/`npx`/`bunx` only for published packages. No global/system installs without explicit instruction. Package resolution never overrides network/install permissions.
- **Bounds & process safety:** Size timeouts/watchdogs generously (3–10× expected workload per [Limit sizing](references/limit-sizing.md)); extend healthy progressing jobs rather than retrying at the same limit. Run recursive/process-tree or stress workloads only in constrained containers/VMs with verified CPU/RAM/swap/PID/storage/network bounds. Never touch user processes or existing multiplexers; use `agent-*` tmux/screen sessions and `/tmp/agent-<name>.log` for persistent watchers ([Multiplexer management](references/multiplexer-management.md)), or prefer native background notifications for simple waits.
