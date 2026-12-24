> Favor precision over recall; blocking: correctness/security, non-blocking: style. Account for PHP version (`composer.json`/CI) and framework conventions. Verify callers, input sources, template context, and ownership before non-local claims. Do not duplicate PHPStan/Psalm/PHP_CodeSniffer/formatter/compiler diagnostics without concrete consequences.

#### Type Juggling, Equality, and Null Semantics
- Loose `==`/`!=` coercion allowing distinct security/domain values to match (prefer strict `===`/`!==`).
- Truthiness/`empty()` conflating `0`, `"0"`, `false`, `null`, and empty when meanings differ.
- `isset()` when present-`null` must differ from missing key (use `array_key_exists()`).
- Nullable/union/`false`-returning APIs treated as valid object/scalar/resource.
- Numeric-string/arithmetic/comparison behavior differing across supported PHP versions.

#### Arrays, Iteration, and Value Semantics
- Missing-key reads on request data, decoded JSON, DB rows, or optional config.
- `foreach ($arr as &$v)` reused without `unset($v)` (mutates final element via dangling ref).
- Array union (`+`), `array_merge`, spread, or numeric reindexing mismatching intended overwrite/order semantics.
- Closures capturing loop variable by reference observing final/mutated value.
- Mutation during iteration skipping/duplicating elements unintentionally.

#### Errors, Exceptions, and API Contracts
- Swallowed `Throwable`/`Exception` converted to success or misleading default.
- Overly broad catch hiding programming/infra defects behind expected failures.
- Mixed exception/`false`/`null` failure contracts causing callers to miss errors.
- Cleanup/rollback/response finalization hiding primary exception or returning success.
- `@` error suppression hiding meaningful failure (skip narrowly documented compat probes).

#### Resources, Transactions, and Request Lifecycle
- Long-running processes leaking transactions, locks, cursors, or resources on any exit path.
- DB transactions left open on early return/exception; unsupported nested transaction assumptions.
- cURL/stream calls missing timeouts on request/worker paths.
- Session locks held across slow network/DB/CPU work blocking concurrent same-session requests.

#### Database and ORM Correctness
- Unparameterized SQL with untrusted values; dynamic identifiers (columns/sort) without allowlist.
- Raw ORM expressions/fragments bypassing parameterization with attacker-controlled data.
- Multi-step writes missing atomic transaction boundaries or unsafe rollback side-effect order.
- N+1 queries/remote calls at meaningful scale.
- Mass-assignment exposure where framework fillable/guarded/schema does not constrain request fields.

#### Web & Template Security Boundaries
- Unescaped untrusted output for HTML/attr/URL/JS/CSS context (verify view helper auto-escaping in `.phtml`).
- Client/template-only authz instead of server-side middleware/policy/voter/controller guard.
- Cookie-auth state-changing requests missing CSRF (skip token-auth APIs without ambient creds).
- Unvalidated redirects/headers/cookies (`Secure`, `HttpOnly`, `SameSite`).
- Uploads trusted by client filename/MIME alone (verify server-side type, generated name, storage boundary, execution prevention).
- User-controlled filesystem paths without normalization + boundary check (traversal/symlink escape).

#### Dynamic Execution, Deserialization, Outbound Requests & Scope
- `eval`, dynamic `include`/`require`, variable funcs, reflection, or shell commands from untrusted input without strict allowlist.
- `unserialize()` on attacker-controlled data (prefer non-executable format; `allowed_classes` ≠ trust).
- Shell concatenation/weak escaping (use direct process APIs + validate option-like args).
- Outbound URLs without scheme/host/port/redirect/private-network checks (SSRF/cred forwarding).
- Weak randomness/password handling (require `random_bytes`, `password_hash`, `password_verify`, `hash_equals`).
- Secrets/session IDs/auth headers/keys/PII logged, returned in errors, or committed.
- Perf findings require meaningful scale/hot-path evidence. Suggest deterministic tests for concrete changed failure modes only.
