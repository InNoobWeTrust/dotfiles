# Lock Implementation Patterns & Decision Framework

Choose the simplest, most compatible locking strategy. Follow Git's proven lockfile pattern (`lockfile.h`) for local state instead of inventing distributed locking schemes.

## 1. Quick Decision Framework

```mermaid
flowchart TD
    Start["Mutual Exclusion Needed"] --> Scope{"Shared resource?"}
    Scope -->|"Local file / CLI / single-host"| GitLock["Git Atomic Lockfile\n(O_CREAT|O_EXCL + rename + cleanup)"]
    Scope -->|"Relational DB"| DBType{"Contention?"}
    DBType -->|"Low / web request"| DBOpt["Optimistic Lock (version col)"]
    DBType -->|"High / short tx"| DBPess["Pessimistic Row Lock (FOR UPDATE)"]
    DBType -->|"Cross-worker task"| DBAdv["DB Advisory Lock"]
    Scope -->|"Multi-node, NO shared DB/disk"| Dist["Lease + TTL + Fencing Token\n(Redis/etcd/Consul)"]
```

| Strategy | Scope | Deps | Readers Block? | Crash Recovery | Best For |
|---|---|---|---|---|---|
| **Git Atomic Lockfile** | Single host/file/CLI | None (OS FS) | No (atomic swap) | `atexit` + signals + stale PID | CLI, local state, config/index |
| **Optimistic Lock** | RDBMS row | Existing DB | No (MVCC) | Stateless version check | Web APIs, low contention |
| **Pessimistic Row Lock** | RDBMS row | Existing DB | Isolation-dependent | Rollback / disconnect | Balances, inventory inside tx |
| **DB Advisory Lock** | Cross-process task | Existing DB | No (app-level) | Connection close | Cron, queues, leader election |
| **Distributed Lease** | Multi-node cluster | Redis/etcd/Consul | App-defined | Lease TTL expiry | Microservices with **no** shared DB/disk |

If a shared DB or disk exists, **STOP** — do not invent a distributed lock; use a DB advisory lock or Git lockfile.

## 2. Git Atomic Lockfile Pattern (`lockfile.h`)

Reference: Git's [`lockfile.h`](https://github.com/git/git/blob/master/lockfile.h).

1. **Atomic acquire (`O_CREAT | O_EXCL`):** Create `<target>.lock` exclusively (`'wx'` Node, `O_CREAT|O_EXCL` POSIX/Go, `create_new(true)` Rust). `EEXIST` fails immediately with no TOCTOU race.
2. **Write to temp lockfile:** Keep target untouched until write + `fsync` finish.
3. **Atomic swap (`rename(2)`):** Same-filesystem rename guarantees readers see complete old or complete new content — never partial writes.
4. **Non-blocking readers:** Readers never lock or block.
5. **Cleanup traps:** Register `atexit` and `SIGINT`/`SIGTERM`/`SIGHUP`/`SIGQUIT` handlers to unlink uncommitted `.lock` files.

```mermaid
stateDiagram-v2
    [*] --> Unlocked
    Unlocked --> LockHeld: O_CREAT | O_EXCL
    Unlocked --> AcquisitionFailed: EEXIST
    LockHeld --> Writing: Write & fsync
    Writing --> Committed: rename(lock, target)
    Writing --> RolledBack: Error / unlink
    LockHeld --> RolledBack: Signal / atexit
    Committed --> [*]
    RolledBack --> [*]
    AcquisitionFailed --> [*]
```

## 3. Stale Lock Detection & Recovery

After `SIGKILL` or power loss, signal handlers cannot run. Write ownership metadata on acquire: `{"pid": 42105, "created_at": 1727960000, "hostname": "worker-1"}`.

On `EEXIST`:
1. Parse `pid` and `created_at` from `<file>.lock`.
2. Check liveness: POSIX `kill(pid, 0)` (`ESRCH` = dead); Windows `OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION)`.
3. Confirm age: `now - created_at > max_stale_seconds` (e.g., 60s) **and** process confirmed dead.
4. Unlink stale lock and retry `O_CREAT | O_EXCL`.

## 4. Implementation Blueprints

### Python
```python
import os, signal, sys, time
from pathlib import Path

class GitLockFile:
    def __init__(self, target_path, timeout=0.0, stale_timeout=60.0):
        self.target_path = Path(target_path).resolve()
        self.lock_path = self.target_path.with_name(f"{self.target_path.name}.lock")
        self.timeout, self.stale_timeout = timeout, stale_timeout
        self.fd, self._committed = None, False

    def __enter__(self): self.acquire(); return self
    def __exit__(self, exc_type, *_):
        if exc_type or not self._committed: self.rollback()

    def acquire(self):
        start = time.monotonic()
        while True:
            try:
                self.fd = os.open(self.lock_path, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o644)
                os.write(self.fd, f"{os.getpid()}:{int(time.time())}\n".encode())
                for sig in (signal.SIGINT, signal.SIGTERM):
                    try: signal.signal(sig, lambda s, *_: (self.rollback(), sys.exit(128 + s)))
                    except (ValueError, AttributeError): pass
                return
            except FileExistsError:
                if self._break_stale(): continue
                if time.monotonic() - start >= self.timeout:
                    raise TimeoutError(f"Lock busy: {self.target_path}")
                time.sleep(0.05)

    def _break_stale(self):
        try:
            pid_s, ts_s = self.lock_path.read_text().strip().split(":", 1)
            alive = True
            try: os.kill(int(pid_s), 0)
            except OSError: alive = False
            if not alive and (time.time() - int(ts_s) > self.stale_timeout):
                self.lock_path.unlink(missing_ok=True); return True
        except Exception: pass
        return False

    def commit(self):
        if self.fd is None: raise RuntimeError("Lock not held")
        os.fsync(self.fd); os.close(self.fd); self.fd = None
        os.replace(self.lock_path, self.target_path); self._committed = True

    def rollback(self):
        if self.fd is not None: os.close(self.fd); self.fd = None
        self.lock_path.unlink(missing_ok=True)
```

### TypeScript / Node.js
```ts
import * as fs from "node:fs";
import * as path from "node:path";

export class GitLockFile {
  private readonly targetPath: string;
  private readonly lockPath: string;
  private fd: number | null = null;
  private committed = false;

  constructor(targetPath: string) {
    this.targetPath = path.resolve(targetPath);
    this.lockPath = `${this.targetPath}.lock`;
  }
  acquire(): void {
    this.fd = fs.openSync(this.lockPath, "wx", 0o644);
    fs.writeSync(this.fd, `${process.pid}:${Math.floor(Date.now() / 1000)}\n`);
    const cleanup = () => { this.rollback(); process.exit(1); };
    process.once("SIGINT", cleanup); process.once("SIGTERM", cleanup);
    process.once("exit", () => { if (!this.committed) this.rollback(); });
  }
  commit(): void {
    if (this.fd === null) throw new Error("Lock not held");
    fs.fsyncSync(this.fd); fs.closeSync(this.fd); this.fd = null;
    fs.renameSync(this.lockPath, this.targetPath); this.committed = true;
  }
  rollback(): void {
    if (this.fd !== null) { try { fs.closeSync(this.fd); } catch {} this.fd = null; }
    try { fs.unlinkSync(this.lockPath); } catch {}
  }
}
```

### Go
```go
package lockfile
import ("fmt"; "os"; "os/signal"; "syscall")

type GitLockFile struct { targetPath, lockPath string; file *os.File; committed bool }
func New(target string) *GitLockFile { return &GitLockFile{targetPath: target, lockPath: target + ".lock"} }

func (l *GitLockFile) HoldForUpdate() error {
    f, err := os.OpenFile(l.lockPath, os.O_CREATE|os.O_EXCL|os.O_RDWR, 0644)
    if err != nil { return fmt.Errorf("lock %s: %w", l.targetPath, err) }
    l.file = f; fmt.Fprintf(f, "%d\n", os.Getpid())
    c := make(chan os.Signal, 1); signal.Notify(c, syscall.SIGINT, syscall.SIGTERM)
    go func() { <-c; l.Rollback(); os.Exit(1) }()
    return nil
}
func (l *GitLockFile) Commit() error {
    if l.file == nil { return fmt.Errorf("lock not held") }
    if err := l.file.Sync(); err != nil { l.Rollback(); return err }
    _ = l.file.Close(); l.file = nil
    if err := os.Rename(l.lockPath, l.targetPath); err != nil { l.Rollback(); return err }
    l.committed = true; return nil
}
func (l *GitLockFile) Rollback() {
    if l.file != nil { _ = l.file.Close(); l.file = nil }
    if !l.committed { _ = os.Remove(l.lockPath) }
}
```

### Rust (RAII Drop Safety)
```rust
use std::{fs::{self, File, OpenOptions}, io::{self, Write}, path::{Path, PathBuf}};

pub struct GitLockFile { target: PathBuf, lock: PathBuf, file: Option<File>, committed: bool }
impl GitLockFile {
    pub fn new<P: AsRef<Path>>(target: P) -> Self {
        let target = target.as_ref().to_path_buf();
        let mut name = target.file_name().unwrap().to_os_string(); name.push(".lock");
        let lock = target.with_file_name(name);
        Self { target, lock, file: None, committed: false }
    }
    pub fn hold_for_update(&mut self) -> io::Result<&mut File> {
        let mut f = OpenOptions::new().read(true).write(true).create_new(true).open(&self.lock)?;
        writeln!(f, "{}", std::process::id())?;
        self.file = Some(f); Ok(self.file.as_mut().unwrap())
    }
    pub fn commit(mut self) -> io::Result<()> {
        if let Some(f) = self.file.take() { f.sync_all()?; }
        fs::rename(&self.lock, &self.target)?; self.committed = true; Ok(())
    }
    pub fn rollback(&mut self) {
        self.file.take();
        if !self.committed { let _ = fs::remove_file(&self.lock); }
    }
}
impl Drop for GitLockFile { fn drop(&mut self) { self.rollback(); } }
```

## 5. Prohibited Shortcuts

| Shortcut | Risk | Correct Path |
|---|---|---|
| Check-then-create (TOCTOU) | Two writers race and overwrite | Atomic `O_CREAT \| O_EXCL` (`'wx'` / `create_new(true)`) |
| In-place mutation | Crash leaves truncated/corrupt file | Write `<file>.lock`, `fsync`, atomic `rename` |
| Premature Redis/ZK distributed lock | Latency, ops overhead, clock drift | Git lockfile locally; DB advisory lock with RDBMS |
| Forgotten signal/exit cleanup | Orphan lock permanently blocks writes | Register `atexit` + `SIGINT`/`SIGTERM` + stale PID check |
| Cross-filesystem rename (`/tmp` → `/var`) | Fails with `EXDEV` | Keep `.lock` in the **same directory** as target |
| Blocking readers with shared locks | Reader starvation | Only block writers; readers see atomic swap |
