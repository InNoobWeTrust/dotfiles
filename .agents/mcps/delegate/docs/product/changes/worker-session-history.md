---
audience: Delegate product owner and maintainers
purpose: Record the scope and approval of the worker history change
---

# DEL-01 — Keep worker runs out of manual history

An operator who uses the same repository for interactive and delegated work wants to resume their own conversation without picking through worker runs or signing in again.

## Baseline and decisions

At `ecc2e00`, Delegate gave Pi its own session directory. Claude, Codex and AGY used their normal session stores. On 2026-12-05 the owner approved two changes:

| Unit | Approved behavior | Reason |
| --- | --- | --- |
| Claude and Codex | Run delegated turns with the existing account and skip saving resumable worker sessions. Keep Delegate’s captured stdout and stderr available. | The owner preferred clean manual history to keeping a resumable transcript that would require managing a separate account profile. |
| AGY | Keep resumable worker conversations in the `antigravity-delegate` profile. Use that profile for readiness and model discovery as well as dispatch. | AGY 1.5.24 listed the worker history separately and a fresh profile could access the existing sign-in on the tested Linux machine. The worker profile has its own settings. |

**Revision 1 covers Claude, Codex and AGY.** The owner approved each unit before its implementation. This record was written afterward.

**Revision 2 adds OpenCode.** On 2026-12-05 the owner approved the recommended `--archived` option for new Delegate runs, with the existing provider sign-in and database. A separate database would also separate saved logins. This revision was recorded before implementation.

## Functional requirements and acceptance scenarios

- **Claude and Codex.** A delegated turn in a repository must leave the operator’s manual resume history free of a new worker session. The operator can still retrieve the captured command output.
- **AGY.** With manual and worker conversations in the same repository, listing each profile must show only its own conversations. A ready status and listed model selectors must describe the profile that will run the task.
- **OpenCode.** In the same project, the operator can find a manual session in the interactive picker and inbox without seeing a new worker session there. The worker session is archived at creation and remains available in `opencode session list` and by ID. This applies with the default model and with an explicit model.

## Software requirements

Apply session controls only to Delegate’s CLI invocations. Claude print mode uses `--no-session-persistence`, Codex exec uses `--ephemeral`, and all three AGY call paths use `--app_data_dir=antigravity-delegate`. The scope is new runs. Existing histories, Pi’s storage policy, and the MCP input fields need no migration.

OpenCode dispatch must pass `run --standalone --archived` and use the existing provider configuration. Readiness and model discovery keep using the same database as dispatch.

**Revision 2 verification.** OpenCode 2.4.3 clears the archive marker on the first prompt. The same check on 2.4.4 retained the marker. The operator documentation records this runtime requirement.

**Accepted 2026-12-05.** After reviewing the installed OpenCode 2.4.4 retest, the owner asked to mark the MCP change finished. This closes both revisions on the [delivery board](../board.md).

[Operator commands](../../../README.md#session-storage) · [Design decisions](../../design.md) · [Verification results](../../acceptance.md#worker-session-history--2026-12-05)
