---
description: "Approval gates for git add/commit/push/destructive ops, portability, and pre-commit checks."
globs: "*"
alwaysApply: true
trigger: always_on
---

# Git Safety

- **Explicit approval required** (separately) for staging, committing, pushing, and destructive commands. Never auto-stage or auto-commit.
- **Staging (`git add`):** Present file list + diff summary first unless explicitly requested. Explicit paths only—never `git add .`, `-A`, or `--all`.
- **Committing (`git commit`):** Present message + staged diff summary for approval first. Before drafting, run `git diff --staged` and `git log -n 20 --oneline` (match repo prefix, casing, style).
- **Pushing (`git push`):** Separate explicit approval; follow [execution-safety.md](execution-safety.md) for approved native push routing.
- **Destructive ops:** Never run `git reset` (any form), `git restore`, `git clean`, `git stash` (`drop`/`pop`), `git push --force`/`--force-with-lease`, `git rebase`, or `git branch -D` without explicit current-session approval.
- **Pre-staging hygiene:** Inspect `git status` and `git diff` first. Never stage secrets or ignored files (`.env`, `*.pem`, `*.key`, `auth.json`, `credentials.json`). Never commit host-specific paths (`/Users/...`, `/home/...`, `/var/home/...`, `file:///`) in tracked files; use relative or repo-root-relative paths.
