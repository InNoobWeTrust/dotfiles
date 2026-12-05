---
description: "Applies to all git operations. Mandates explicit human-in-the-loop review and approval before staging (git add), committing (git commit), pushing, or running destructive git actions."
globs: "*"
alwaysApply: true
trigger: always_on
---

# Git Safety

Applies to all staging, committing, pushing, and destructive Git operations. Remote pushes are irreversible.

## Explicit Approval Gates

- **Never auto-stage or auto-commit.** Obtain separate, explicit user approval for staging, committing, pushing, and destructive commands.
- **Staging (`git add`):** Present the proposed file list and diff summary first unless the user explicitly requested staging. Stage explicit paths only—never `git add .`, `git add -A`, or `git add --all`.
- **Committing (`git commit`):** Present the commit message and staged diff summary for approval before committing.
- **Pushing (`git push`):** Requires separate explicit approval. Follow [execution-safety.md](execution-safety.md) for approved native push routing.
- **Destructive commands:** Never run `git reset` (any form), `git restore`, `git clean`, `git stash` (`drop`/`pop`), `git push --force` / `--force-with-lease`, `git rebase`, or `git branch -D` without explicit current-session approval.

## Pre-Staging & Portability

- Inspect `git status` and `git diff` first.
- Never stage secret-bearing or ignored files (`.env`, `*.pem`, `*.key`, `auth.json`, `credentials.json`, `.gitignore` patterns).
- **No host-specific paths in tracked files:** Never commit `/Users/...`, `/home/...`, `/var/home/...`, or `file:///` links. Use relative (`./`, `../`) or repo-root-relative paths. *(Interactive chat links for IDE navigation are exempt; verbatim archived external correspondence may keep quoted paths only with explicit approval, never for config/code/docs or secrets.)*

## Committing Checks

- Run `git diff --staged` before drafting a message—never infer from chat history or filenames alone.
- Run `git log -n 5 --oneline` first and match the repo's prefix, casing, and style with a concise, meaningful summary.
