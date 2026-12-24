# Multiplexer Process Management (tmux & GNU screen)

Manage persistent background processes, daemons, and watchers using `tmux` (primary) or GNU `screen` (fallback) instead of ad-hoc `&`/`nohup` so sessions survive disconnects, keep full logs, stay human-inspectable, and shut down cleanly. If neither is installed, run bounded commands synchronously with a timeout; for persistent services, ask the user before spawning detached processes.

## Safety Rules

1. Prefix agent-created sessions with `agent-` (e.g., `agent-devserver`).
2. Never attach to, modify, send keys to, or kill pre-existing user sessions (`zellij`, `tmux`, `screen`).
3. Always tee stdout/stderr to `/tmp/agent-<name>.log`.
4. Send `SIGINT` (`C-c`) and wait 2–5 s before force-killing; delete `/tmp/agent-<name>.log` on teardown.

## Command Reference

| Action | `tmux` | GNU `screen` (fallback) |
|---|---|---|
| Detect | `command -v tmux` | `command -v screen` |
| Spawn detached | `tmux new-session -d -s agent-<n> -c "<dir>" "<cmd> 2>&1 \| tee /tmp/agent-<n>.log"` | `screen -dmS agent-<n> bash -c "cd '<dir>' && <cmd> 2>&1 \| tee /tmp/agent-<n>.log"` |
| Liveness | `tmux has-session -t agent-<n> 2>/dev/null` | `screen -ls \| grep -q "agent-<n>"` |
| Read log | `tail -n 50 /tmp/agent-<n>.log` | `tail -n 50 /tmp/agent-<n>.log` |
| Capture pane | `tmux capture-pane -pt agent-<n> -S -100` | `screen -S agent-<n> -X hardcopy /tmp/screen-buffer.log && tail -n 100 /tmp/screen-buffer.log` |
| Send input / Ctrl+C | `tmux send-keys -t agent-<n> "cmd" C-m` / `C-c` / `C-d` | `screen -S agent-<n> -X stuff "cmd^M"` / `"^C"` / `"^D"` |
| Teardown | `tmux send-keys -t agent-<n> C-c; sleep 2; tmux kill-session -t agent-<n> 2>/dev/null \|\| true; rm -f /tmp/agent-<n>.log` | `screen -S agent-<n> -X stuff "^C"; sleep 2; screen -S agent-<n> -X quit 2>/dev/null \|\| true; rm -f /tmp/agent-<n>.log` |

## Checklist

- Checked `tmux` then `screen`; session prefixed `agent-`; log piped to `/tmp/agent-<n>.log`.
- Verified running; left all user sessions untouched; cleaned session + log on completion.
