> Favor precision over recall: report only demonstrable runtime defects in scope/context. Do not infer retain cycles, nullability, threading, or availability from names alone; do not restate compiler/analyzer diagnostics without a concrete runtime consequence.

#### ARC and Object Ownership
- Strong ownership edge completing a retain cycle (verify both directions).
- Object-valued `assign`/`unsafe_unretained` dereferenced after deallocation (don't recommend `weak` unless target/build supports zeroing weak).
- `weak` reference is the only owner of an object that must stay alive to finish work.
- MRC files only (never ARC): `alloc`/`new`/`copy`/`mutableCopy`/`retain` leak on any exit path, autoreleased stored without retain/copy, or over-release.
- Custom accessor/ivar assignment violating `strong`/`weak`/`copy`/MRC `retain` contract (attributes don't enforce semantics in manual setters).
- `dealloc` leaves non-ObjC resources, observations, timers, or callbacks active (never request `[super dealloc]` or manual ObjC releases under ARC).

#### Blocks, Callbacks, and Timers
- Escaping block stored by an object strongly captures that object (directly or transitively) → retain cycle. (Skip when object does not own the block.)
- `__block` assumed non-retaining under ARC (ARC retains object-valued `__block` unless explicitly weak).
- Weak ref converted to strong *outside* the escaping block (captures and retains it).
- Multiple reads of weak capture requiring identity stability without promoting to one strong local first.
- Escaping block stored by raw assignment in MRC or custom setter ignoring `copy` contract (stack block outlives scope).
- `NSTimer`/`CADisplayLink`/block observer/operation/subscription retains target/block while owner retains token, with no invalidation on exit.
- Async completion applies stale state after cancellation, replacement, or teardown.

#### Properties and Encapsulation
- Delegate, data source, child-to-parent link, or callback owner declared `strong` when other side owns it.
- Immutable value property (`NSString`, `NSArray`, `NSDictionary`) retained instead of `copy` when mutable subclasses could mutate snapshot.
- Custom setter releases old MRC value before retaining/copying aliased new value, or fires callbacks/KVO on partial state.
- `atomic` treated as protecting compound invariants, mutable pointees, or read-modify-write sequences.
- Direct ivar mutation bypassing custom setter validation, cache invalidation, observation, or ownership side effects.
- Readonly API returning internal mutable collection directly.
- Do not report `nonatomic` alone without concurrent unsynchronized access evidence.

#### Initialization and Object Construction
- Initializer uses original `self` after `[super init...]` instead of assigning/checking returned value.
- Designated initializer skips superclass designated initializer, or convenience bypasses class designated initializer.
- Any construction path (`init*`, `initWithCoder:`, factory) misses invariants established by peer paths.
- Initializer calls overridable method before full initialization when subclass override can observe partial state.
- Init failure returns partially usable object instead of `nil` (or factory silently substitutes invalid fallback).
- Subclass inherits initializer incapable of setting mandatory state without overriding or marking unavailable. (Don't require `init` override if superclass suffices.)

#### Nil, NSNull, and Object Semantics
- Messaging `nil` yields `nil`/0/`NO` interpreted as success/valid, masking missing required object. (Skip intentional optional nil messaging.)
- `NSNumber *` tested as boolean pointer (`@NO` is truthy); use `boolValue`.
- `NSNull` from JSON/collections/KVO treated as `nil` or sent domain selector → unrecognized-selector crash.
- `==`/`!=` used where value equality (`isEqual:`/`isEqualToString:`) is required.
- `NSNotFound` narrowed, used in arithmetic, or passed to range/index ops before checking.
- Nullable value passed to nonnull Foundation initializer/collection/attributed-string API → exception.

#### Foundation Collections, Strings, and Ranges
- Possibly-nil object/key inserted into array/set/dictionary/literal → `NSInvalidArgumentException`.
- Mutable collection mutated during fast enumeration (including via alias/callback).
- Immutable collection cast to mutable and mutated instead of mutable copy.
- Index/`NSRange` can exceed bounds after filtering, async mutation, failed search, or external input.
- `NSString.length`/raw `NSRange` splits surrogate pairs or grapheme clusters in user-visible text.
- `UTF8String` C pointer escapes temporary buffer/autorelease pool lifetime (copy bytes before escaping; retaining `NSString` is insufficient).
- Borrowed buffer pointer (`bytes`) stored/used asynchronously past owner lifetime or mutable resize.
- Runtime/user string passed as format argument to `NSLog`/`stringWithFormat:` (use literal `%@`).
- Format string/argument width mismatch (fixed-width specifiers for `NSInteger`/`NSUInteger`/`size_t`) → UB varargs reads.

#### Protocols, Delegates, and Selectors
- `@optional` protocol method sent without `respondsToSelector:` (don't flag verified wrappers/forwarders).
- Weak/replaceable delegate read twice (`respondsToSelector:` then call) without capturing one strong local.
- Conforming class leaves required method stubbed/broken.
- Target-action/notification/timer/callback/`performSelector:` selector has wrong arity or ABI.
- Method declaration and implementation have incompatible parameter/return types for same selector.
- Post-deployment-target framework class/selector/constant/enum used without availability guard/fallback (name exact version).
- `conformsToProtocol:` used instead of `respondsToSelector:` for optional method.

#### Categories and Runtime Modification
- Category on repo class collides with original/superclass/other category selector (verify via `code_search`).
- Category on framework class overrides existing framework selector (UB; empty `code_search` ≠ safe since SDK is invisible).
- Category declares property without accessors or associated storage.
- Associated-object key collision or wrong association policy (ownership/threading).
- Method swizzling lacks one-time guard (repeated exchange toggles behavior) or swaps inherited superclass method instead of isolating subclass.
- `+load` waits on post-load work, takes re-entrant init lock, or relies on load order.
- `IMP`/`objc_msgSend` cast mismatches calling convention, params, or return type.

#### Core Foundation and C Interoperability
- CF Create Rule result (`Create`/`Copy` in name) not released/transferred on every exit path.
- CF Get Rule result released/transferred as owned, or used past owner lifetime.
- `__bridge_retained`/`CFBridgingRetain` missing release, or `__bridge_transfer`/`CFBridgingRelease` double-released.
- Plain `__bridge` escapes ObjC object lifetime.
- C callback signature/calling convention mismatch or wrong `void *` bridge/retain convention (dangle/leak).
- Stack address/temp buffer/borrowed Foundation bytes passed to async C API.
- Buffer length/count/struct layout computed in wrong unit or narrowed across C boundary → OOB.

#### Error Handling and Exceptions
- `NSError *` read without checking primary `BOOL`/object/sentinel return first.
- Writing through `NSError **` without checking `!= NULL`.
- Failure return ignored; continues with nil/partial/stale output.
- Contradictory success+error or failure-without-error return/completion.
- `@catch` swallows exception and continues with corrupted state, or catches programmer exceptions as recoverable.
- Recoverable I/O/validation failures thrown as exceptions across `NSError`-based API.
- Wrapped error discards domain/code/underlying error used by callers.

#### Concurrency, Queues, and Main-Thread UI Access
- Mutable state/collection accessed from concurrent queues without one proven sync strategy (verify actual call sites, don't infer from async names).
- UIKit/AppKit read/mutated off main thread.
- `dispatch_sync` to current serial queue (incl. main from main) → deadlock.
- Main thread waits on semaphore/op/condition completed on main queue.
- `@synchronized(nil)` (no synchronization) or replaceable lock object.
- Lock held across external ObjC message/callback that can re-enter same non-recursive lock.
- Unbalanced `dispatch_group_enter`/`dispatch_group_leave` on return/error/cancel paths.
- Core Data managed object/context crosses confinement queue (use context queue + object IDs).
- Long background loop creates autoreleased objects without scoped `@autoreleasepool`.

#### KVC, KVO, and Notifications
- Non-KVC-compliant or stale renamed string key/key path.
- `setValue:nil forKey:` reaches scalar property without `setNilValueForKey:`.
- Direct ivar mutation skips automatic KVO when observers exist.
- Double KVO (setter/KVC + manual `willChange`/`didChange`) or unbalanced manual calls.
- Derived observable property missing dependent keys registration.
- Mismatched observer add/remove object, key path, context, or lifetime.
- `observeValueForKeyPath:...` swallows unknown contexts instead of forwarding to `super`.
- KVO change dict nil represented as `NSNull` treated as domain object.
- Block observer token discarded or creating retain cycle with owner.
- Notification callback does thread-confined work without matching posting thread. (Skip manual removal when API guarantees auto-teardown.)

#### Archiving and External Dynamic Input
- Untrusted data decoded with unrestricted `NSKeyedUnarchiver` (require `NSSecureCoding` + explicit class allowlist).
- `NSSecureCoding` class calls untyped `decodeObjectForKey:` instead of `decodeObjectOfClass:`/`decodeObjectOfClasses:`.
- `initWithCoder:` skips invariants enforced by normal initializers.
- External strings passed to `NSSelectorFromString`/`NSClassFromString`/`performSelector:` without allowlist.
- Deserialization failure returns partial object indistinguishable from valid state.

#### Objective-C Test Correctness
- `XCTAssertEqual`/`XCTAssertNotEqual` used on ObjC objects for value equality (use `XCTAssertEqualObjects`/`XCTAssertNotEqualObjects`).
- Async test exits before completion assertions or fulfills expectation early.
- Retain-cycle/deallocation test holds extra strong local ref, masking leak.
- Test expects exception for API returning `NSError`/`BOOL`/`nil`/sentinel.
