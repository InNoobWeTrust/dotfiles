---
description: "Shell routing, secret protection, bounded processes and owned-resource cleanup."
globs: "*"
alwaysApply: true
trigger: always_on
---

# Execution Safety

- Load before the session's first shell command; classify every command's writes,
  network and host-context needs. Prefer native read/search/edit tools. Otherwise
  choose the compatible sandbox that exposes the least host access and permits
  only the authorized effects: offline and no host writes by default. Use a host
  process sandbox for bounded commands with known runtime and access needs. Prefer
  a suitable container directly when a build or test needs a coherent runtime,
  dependencies, writable scratch or process limits that the host sandbox cannot
  provide cleanly. A host-sandbox attempt is not a prerequisite.
- Explicit approval of a bounded operation (for example, "commit and push") also
  covers scoped native shell execution when the sandbox is unsuitable, unless
  higher-priority restrictions or mandatory isolation forbid it. Tool choice is
  not a separate approval gate: when an operation genuinely needs host context,
  use the permitted native route directly instead of a predictably failing
  sandbox attempt or duplicate approval.
- After a sandbox failure, distinguish an environment/tool mismatch from a real
  authorization or safety denial. For a mismatch, use another compatible sandbox
  if it can preserve the approved scope and required isolation. Check whether
  the first attempt already had side effects before repeating the command; do
  not repeat a route known not to fit. For an approved operation that genuinely needs
  host context, briefly explain and retry through the native shell with the same
  scope and a timeout when permitted. Ask only if permission is missing or effects
  would expand. A failure never authorizes new effects, higher budgets, or bypassing
  mandatory isolation; do not disable checks or modify host configuration to force success.
- **Approved Git push routing:** Host SSH configuration, agent sockets and
  credentials may not work inside a sandbox. A known mismatch means use the
  native shell directly, not another predictably failing sandbox attempt.
  An SSH "Bad owner or permissions" error inside a sandbox is not by itself
  evidence of a host permission defect or missing user authorization. For an
  approved push, retry the same remote/ref once through the native shell with
  an explicit workdir and timeout, unless higher-priority policy forbids it.
  Do not request duplicate approval, change SSH settings, disable checks, force
  push or touch user processes. If native execution also fails, report that
  actual failure; do not loop.
- **Before reporting an approved operation blocked:** Check for a compatible
  authorized sandbox or, for genuine host-context needs, the scoped native retry
  above. If a route fits, use it; otherwise report the missing capability or
  permission. A sandbox error alone is not the operation's final result.
- MCP-managed container lifecycle and engine side effects are tool operations,
  not host commands to wrap in another sandbox. Check provisioning separately from
  workload permissions: offline execution does not authorize an image pull, and
  dependency resolution or installation still needs the applicable authority.
- Never read real `.env` values, dump environment/export state, expand secret
  values into output or log credentials. Placeholder templates, variable names
  and existence checks without values are allowed. Arrange secret entry outside
  model context; do not discover values yourself.
- For disposable project files, prefer the available project scratchpad resolver
  with the same stable repository ID used for memory. Use its returned cache
  directory within the active filesystem permissions. Keep resumable plans,
  Kanban boards and checkpoints in their assigned durable scopes.
- Run custom scripts from approved scratch with declared ephemeral dependencies
  (`uv run --with`, `bun run`); inline custom scripts only when file tools are
  unavailable. Registry runners (`uvx`, `npx`, `bunx`) are for published packages.
  No global/system installs without explicit instruction or undeclared global
  dependencies. Package resolution never overrides network/install permission.
- Ordinary bounded commands/workers need scope, actions, concurrency, timeout
  and cleanup, sized per [Limit sizing](references/limit-sizing.md) (generous, not minimal). Recursive-agent/process-tree, parallel fan-out or stress workloads
  additionally need verified CPU, RAM/swap, PID, storage and network bounds.
  Recursive/process-tree or stress workloads run only in constrained containers/VMs,
  not on the host. Stop on exhaustion, proliferation or lost containment.
- Bound jobs with timeouts/watchdogs even when the overall task has no total cap.
  Limits are **ceilings against runaway growth, not targets**: size them generously
  from expected workload (roughly 3–10×), never so low that a normal run fails; a
  healthy progressing job hitting a limit is extended, not retried at the same value.
  See [Limit sizing](references/limit-sizing.md).
  Diagnose failures before retrying. Never touch user processes or existing
  zellij/tmux/screen sessions; manage only agent-created `agent-*` resources.
- Persistent services/watchers use tmux, then screen; otherwise run bounded
  synchronously or ask. No unmonitored `&`/`nohup`. Use `agent-*` names and
  inspectable `/tmp/agent-<name>.log` output; stop gracefully and clean owned
  resources. Simple bounded waits/checks prefer native background notifications,
  not subagents. See [Multiplexer management](references/multiplexer-management.md).
