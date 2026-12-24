> Favor precision over recall: report likely real defects in changed code and reachable context. Blocking: correctness/security; non-blocking: style. Verify call sites, ownership, synchronization, and input boundaries before non-local claims. Do not duplicate `go vet`, Staticcheck, `go test -race`, compiler, or `gofmt` findings without concrete user-visible consequences.

#### Errors, Panics, and API Contracts
- Ignored, overwritten, or default-masked errors (unless safe, best-effort, and evident/documented).
- Error wrapping losing cause (`%v` when callers need `errors.Is`/`errors.As`; prefer `%w`), wrapping nil, misleading sentinel, or leaking internals.
- `panic`/`log.Fatal`/`os.Exit`/must-helpers in request/worker/library/cleanup paths where recoverable errors apply.
- Deferred cleanup overwriting primary error, dropping `Close`/`Commit`/`Rollback` errors, or returning success on failed cleanup.

#### Nil, Interfaces, and Value Semantics
- Typed nil pointer/map/slice/func/chan/error inside non-nil interface treated as absent.
- Writes to nil maps, unintentional nil channels (block forever), reachable nil pointer derefs.
- Copying `sync.Mutex`/`RWMutex`/`Once`/`Pool`/`atomic` state after first use (value receivers, assignment, return, append, map values, serialization).
- Value receivers mutating only a copy when callers expect shared state (structs with maps/slices/pointers/locks/atomics).
- `sync.Once` used for retryable work (`Once.Do` never retries after panic or captured error).

#### Context, Goroutines, and Cancellation
- Request-scoped work using `context.Background()`/`TODO()` instead of caller context.
- `context.Context` stored in a struct or replaced by custom interface (unless fixed by external interface).
- Derived `WithCancel`/`WithTimeout`/`WithDeadline` missing `cancel()` call.
- Blocking I/O/waits/retries/selects/loops on request/worker paths lacking cancellation or deadline.
- Leaked goroutines (wait forever, no shutdown, unobservable completion/errors); fire-and-forget goroutines capturing request-local mutable data, writing after handler return, panicking unrecovered, or racing cleanup.
- Loop-variable capture in goroutines/closures (verify module `go` directive: Go 1.22+ creates per-iteration vars; older modules share).

#### Channels, Locks, and Shared State
Report races/deadlocks only with concurrent-reachability evidence:
- Unsynchronized concurrent reads/writes of maps/slices/pointers/counters/caches or check-then-act races.
- Holding mutex/`RWMutex` across blocking I/O, channel ops, callbacks, network/DB calls, or long CPU work (verify lock order before claiming deadlock).
- `RLock` during mutation, unprotected peer field access, or mixed atomic/non-atomic access.
- Channel send/recv blocking forever (stopped peer, full buffer, no cancellation); multiple closers / send-on-closed / double-close.
- Busy-spinning `select default` or dropping required work; unbounded retries without backoff/cancel.
- `WaitGroup`: `Add` racing `Wait`, missing `Done`, copied after first use, unreachable completion.

#### Timers, Tickers, and Resource Lifecycle
- Retained timer/ticker left running after work ends. (On Go 1.23+, unreferenced unstopped timers/tickers are GC-recoverable; don't call missing `Stop` or `time.After` in loops a leak by itself without pre-1.23, `GODEBUG=asynctimerchan=1`, high-frequency alloc, or retained-owner evidence.)
- Timer `Reset`/`Stop` assuming one version's semantics (Go 1.23+ drops stale channel values; older needs stop-and-drain; `AfterFunc` does not wait for running callbacks).
- Unclosed `http.Response.Body`, `sql.Rows`, files, sockets, compression streams, transactions, locks on any exit path (unless ownership transferred).
- `defer` inside unbounded/large loops (delaying closes until return).
- `sql.Rows` loop missing `rows.Err()` or early-exit close; outbound HTTP missing body close/ctx/timeout; transactions missing rollback/commit on error paths.

#### Collections, Slices, Bytes, and Numeric Boundaries
- Returning/caching/passing slice/map/byte buffer whose backing storage is later mutated (verify ownership).
- `append` aliasing caller/shared backing storage; tiny subslice pinning huge buffer.
- Reachable out-of-bounds indexing/slicing/len/cap assumptions on empty/boundary input.
- Integer conversion, narrowing, signed/unsigned compare, alloc/size/offset overflow/wrap/negative-to-huge (note architecture `int` width).
- Reusing mutable buffers/encoders/decoders/scanners/globals concurrently or past output lifetime.

#### Security-Sensitive Boundaries (confirm attacker control / trust boundary)
- SQL/shell/URL/path/header/template/regex/serialization built from untrusted input without parameterization/escaping/allowlist (`os/exec` arg arrays still need arg validation).
- Path traversal, symlink following, unsafe archive extraction, insecure temp files, bad perms.
- `html/template` replaced with `text/template` for HTML; trusted template types from untrusted input.
- SSRF/credential leak via outbound URLs (missing allowlist, internal redirects, forwarded auth headers).
- Secrets/creds/tokens/auth headers/keys/PII logged, returned in errors, or committed.
- `math/rand` (`v1`/`v2`) for keys/tokens/session IDs/reset codes/nonces/salts (require `crypto/rand`).
- `reflect`/`unsafe`/cgo/manual layout/custom crypto without narrow documented invariants and bounds/lifetime checks.

#### Tests and Review Scope
- Suggest tests only for concrete changed correctness/concurrency/error/boundary failures (deterministic, not flaky timing race tests).
- `*_test.go` excluded by OCR default filter unless explicitly enabled. Do not block on style enforced by `gofmt`/`go vet`/Staticcheck.
