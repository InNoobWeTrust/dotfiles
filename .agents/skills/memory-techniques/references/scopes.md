---
metadata:
  prototype: "2026-10-16"
  review-task: "Revisit after 1–2 cross-harness uses."
---

# Memory scopes and identity

Choose the narrowest correct audience **before** resolving a path or searching. Ordinary project knowledge stays in the project; raw requests, task evidence, and scratchpads stay out of Git.

| Scope | Use | Identity | Root resolution |
|---|---|---|---|
| Project formal sources | Glossary, ontology, facts, guardrails | Owning project/subproject | Dedicated `docs/` |
| Project working knowledge | Non-sensitive reusable conventions (Git) | Current Git root | `<git-root>/.agents/memories/` |
| Shared global | Learnings shared across harnesses/projects | Explicit shared audience | `shared/global/` in external store |
| Harness global | Cross-project learnings for one harness | Stable `harness` ID | `harnesses/<harness>/global/` |
| Repository private | Sensitive repo context / external specs | Stable `repo_id` | `repos/<repo_id>/private/` |
| Repository task | Task requests/plans/roles/phases/consensus | `repo_id` + immutable `task_id` | `repos/<repo_id>/tasks/<task_id>/` |
| Harness session | Request history, Kanban, links, quorum | Originating `harness` + `session_id` | `harnesses/<harness>/sessions/<session_id>/` |

## Resolve, then manage files directly

Never use `~/.agents/memories/` as a global fallback (may overlap a dotfiles repo). Keep shared-global distinct from harness-specific notes.

1. Establish scope + required IDs from authorized context. Never guess session IDs, invent replacement tasks, or use a branch as `task_id`.
2. Prefer an available external-memory capability for short-lived/sensitive context; otherwise use a documented external directory or explicitly selected user-local data dir outside Git (`MEMORY_BACKEND=resolved-files`; project knowledge = `project-files`). No MCP/provider is required.
3. Edit directly with ordinary file tools beneath `MEMORY_DIR`. Missing integration ≠ blocker when direct files are accessible. Missing ID, unmounted/unwritable root, or conflicting identity metadata stops only affected persistence; retain unsaved context in conversation. **Never silently relocate stores or put private notes in Git.**
4. Resolve separately when crossing scopes. Search only the selected scope (BM25 = relevance, not truth/authority; verify files). Never sweep all namespaces on startup.

Absolute paths are host-local; scope names provide no automatic sync, auth, or confidentiality. Read-only custom text directories (e.g., CSV catalogs) may be searched by absolute path without treating them as memory stores.

## Identity and metadata

- Use stable non-secret IDs (no credentialed URLs, machine paths, emails, or task prose). Confirm existing `repo_id` mappings; opaque IDs are fine for sensitive project names.
- Quorums share the **originating** harness-session pair (supplied in handoffs).
- Verify any existing store identity metadata (e.g., `.scope.md` if provider uses it); mismatch stops access. Record `memory_scope` + relevant `repo_id`, `task_id`, `harness`, `session_id` in new notes' YAML frontmatter.

## Hierarchy beneath the resolved root

- **Project knowledge:** `core.md`/`README.md` → `knowledge/<topic>.md` and approved `long-term/INDEX.md` → topics. No private inventories/raw task names in project index.
- **Task root (`TASK_DIR=MEMORY_DIR`):** `task.md`, immutable `request.md`, `plan.md`, `roles/<role_id>.md`, optional `phases/`, `consensus/`. Never nest a second `tasks/<task-id>/`.
- **Harness / repo-private:** `core.md`, `short-term/`, `long-term/`, `plans/`, `consensus/` as needed.
- **Session (`SESSION_DIR`):** `board.md`, optional `scratchpad.md`, `roles/`, `consensus/` ([Session request continuity](hierarchy-and-storage.md#session-request-continuity)). Optional team dirs (`SESSION_DIR/teams/<team-id>/`) are not new scopes.

## Migration and Git safety

Classify before moving; keep mixed sensitive records private unless cleanly split. Preserve original bytes in an external recovery copy, record source→destination + SHA256, compare file counts/hashes before removing originals, and repair live discovery links. Migration does not promote or consolidate notes. Inspect both working tree and Git index (`git status`, staged copies)—moving a tracked file does not remove staged copies or history; never stage/commit/rewrite history without approval.

**Background refs:** LangGraph stores (namespace tuples), LangSmith store auth (path ≠ ACL), Claude Code memory (audience separation), Git worktrees (per-worktree paths), XDG Base Directory (durable data in data home, disposable indexes in cache).
