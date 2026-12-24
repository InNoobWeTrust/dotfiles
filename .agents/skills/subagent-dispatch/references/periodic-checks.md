# Periodic Progress Checks

Use for "check periodically," "monitor this job," or "remind me to check" (multiplexers, Slurm, etc.). Monitoring observes—it never authorizes cancelling, resubmitting, or changing the workload.

**Prefer native wait or notifying background interface;** bounded `sleep` only when it is the supported fallback. No custom scheduler or LLM timer worker. For owned-worker retry/doom-loop stops, use [Worker Health Supervision](worker-health.md).

## 1. Establish the monitoring contract

- Exact target (session/pane or job ID, host/cluster, absolute log paths), read-only status commands, and completion evidence.
- Interval and endpoint (completion/failure, deadline, or agreed window).
- One owner responsible for consuming results and rearming (record owner, target, interval, endpoint, last observation, timer ID, and next check due in the existing task checkpoint).
- Check once immediately; if finished, report without arming a timer.

## 2. Choose a wake-up mechanism and arm it

| Situation | Mechanism |
|---|---|
| No other work, or async notify unavailable | Bounded sandboxed `sleep`, inspect status, repeat within contract. |
| Other work + native background completion notifies parent | One bounded native background command (sleep + optional read-only check, preserve output/exit status). Arm **before** returning to other work. |
| No native bg cmd, but authorized one-shot notify integration exists | Use its documented delay/check interface; verify parent notification. |
| Parent cannot stay active and no verified resume exists | Report autonomous monitoring unavailable; checkpoint next action. |

Never spawn a subagent solely to sleep, run supplied shell commands, or relay output. Keep every check inside compatible sandbox/approved execution; protect secrets and user processes.

**Bounds:** ≤1 outstanding timer per target; explicit timeout covering sleep + query + launch overhead (no unlimited default). No recursion or indefinite loops.

## 3. Consume, report, and rearm

1. Confirm target + observation time; ignore superseded receipts; never duplicate timers.
2. Inspect state and progress evidence; report meaningful progress, completion, failure, or access/check error.
3. If still active and in scope, arm exactly one next timer **before** continuing other work.
4. On completion, failure, cancellation, endpoint, or lost access, stop rearming and report last observation + reason. Cancel only owned timers (never cancel the workload).

Checkpoints aid recovery, not wake-up. On restoration, verify target and active timer before rearming.

## Evidence and failure semantics

- **Multiplexers:** live session ≠ progress; missing session ≠ success. Inspect bounded log tail + recorded exit status; never attach/send input to user-owned sessions.
- **Slurm:** query exact job with `squeue`; check terminal state/exit with `sacct` when absent. Disappearance from `squeue` ≠ success; missing accounting/credentials = `UNKNOWN`.
- Receipt: target, observation time, state (`ACTIVE | SUCCEEDED | FAILED | UNKNOWN`), progress evidence, query errors, and whether another check is needed.

## Example

Owner: primary. Target: Slurm job `12345`. Start `sleep 60` via supported notifying background tool (timeout `75s`). On wake-up, run `squeue -j 12345 -h -o '%i %T %M %R'` (if absent, `sacct -j 12345 --format=JobID,State,ExitCode --noheader`). Report and rearm only if needed.
