> Favor precision over recall; stay silent when runtime context is unclear. Blocking: correctness, data integrity, unsafe dynamic code. Non-blocking: naming, comments, idioms. Review changed lines only; MATLAB resolves most names at runtime.

#### Typos & File/Function Structure
- Typos in declarations (function/var/struct field/`arguments` names) or `error`/`warning`/`assert`/`fprintf`/`disp`/header text. (Never flag reference sites.)
- New file or renamed leading function: leading function name ≠ file name.
- Functions >~200 lines decomposable into local functions (non-blocking unless hiding a defect).
- Nested functions where local functions suffice (reserve nested for shared parent workspace).
- Single-caller helper in its own file instead of local function.
- New/rewritten long functions missing descriptive `%%` section markers.

#### Argument Validation and Input Contracts
- New function missing `arguments (Input)` or `(Output)` when surrounding file uses both (skip incidental edits to existing functions).
- `arguments` block placed after executable code instead of right after header.
- Empty declarations (no size, class, or validator); missing known size (`(:,1)`, `(1,1)`, `(:,:)`) or class (`double`, `logical`, `string`, `struct`).
- Class coercion traps: `double` silently coerces `logical`, int, and `char` (`'a'` → `97`); add `mustBeA` when strict rejection is needed.
- `nargin`/`exist("var","var")`/`isempty` optional branching replaceable by `arguments` default values.
- Default value assigned in `arguments (Output)` (unsupported).

#### Naming Conventions
- `i`/`j` used as variables (shadows imaginary unit).
- Built-in shadowed (`length`, `size`, `sum`, `max`, `min`, `error`, `table`, `str`, `time`, `power`, `line`) — blocking if called later in scope.
- Non-`lowerCamelCase` functions/vars; cryptic single-letter/non-domain abbreviations; logical vars lacking `is` prefix.
- Variable reused for a second purpose or changed class/shape mid-function.

#### Comments, Dead Code, and Diff Hygiene
- New/rewritten functions missing description header (what it does, returns, caller guarantees); undocumented inputs/outputs; uncommented index/sign/unit/matrix math; comments contradicting code (correctness signal!).
- Lines >120 chars or unsplit long expressions (use `...`).
- Unreachable code after `return`/`error`/`break`/`continue`, constant branches, `if false`, unused vars/outputs/params (unless fixed callback signature), unexplained large commented blocks.
- Whitespace/reindent-only edits on untouched lines; styleguide-only legacy rewrites mixed into functional hunks.
- `%#ok<...>` suppressions lacking adjacent rationale comment.

#### Indexing, Shapes, and Implicit Expansion
- `for k = v` on column vector runs 1 iteration with entire vector bound to `k`; use `for k = 1:numel(v)` or explicit transpose.
- Reductions without explicit dimension (`sum(A)`, `max(A)`, `any(A)`, `mean(A)`) switch behavior on row vectors; pass dim (e.g. `sum(A,1)`).
- Mismatched operands silently broadcast via implicit expansion (`A + b`).
- `&`/`|` with array operands in `if` (requires all true); use `&&`/`||` for scalar conditions.
- `==` on arrays of possibly different sizes in conditions; use `isequal`.
- Indexing/`max`/`min`/`x(1)`/`x(end)` on potentially empty upstream containers.
- Repeated `find` calls replaceable by logical indexing.

#### Numeric Correctness
- Float `==`/`~=` (convergence/tolerance) → use explicit tolerance or `ismembertol`.
- `NaN` assumptions: `NaN == NaN` is false; `sum` propagates `NaN`, `max`/`min` skip by default; test with `isnan`.
- Integer arithmetic: MATLAB divides *round-to-nearest* (`int32(5)/int32(2) == 3`) and *saturates* overflow; use `idivide` for truncation.
- Mixed `single` + `double` silently degrades to `single`.
- `'` (conjugate transpose) instead of `.'` (plain transpose) on complex data (invisible on real tests).
- Matrix vs element-wise operator mix-up (`*`/`.*`, `/`/`./`, `^`/`.^`).
- `inv(A)*b` instead of `A\b` (slower, less accurate, destroys sparsity).
- Unchecked division by zero (out-of-service branch, zero base, empty aggregate).

#### Error Handling, Assertions, and Logging
- Unchecked inevitably-failing assumptions; `assert` missing error ID or not `function_name:ErrorCondition`.
- Empty `catch`, rethrow without context, or missing `disp(getReport(ME))`; overly broad `try` blocks; `catch` returning partial/plausible wrong result.
- Non-actionable logs or missing context (timestamp, function name) in long-running functions. (Skip small pure helpers.)

#### State, Scope, and Lifetime
- `global` (except questioned debug flag); `persistent` without reset path (stale cache).
- `clear all`, `clear classes`, `close all`, `clc` inside functions.
- `warning("off", ...)` without capturing/restoring prior state.
- `assignin`, `evalin`, `inputname`, runtime `cd`/`addpath`/`rmpath`, hot-path introspection (`exist`, `which`, `whos`, `dbstack`).

#### Data Types and Containers
- `char` instead of `string` (breaks ragged concat, lacks `+`); `cell` for homogeneous/tabular data (use `table`/matrix/struct array; ~120 B/cell overhead).
- `cell2mat` instead of `vertcat(c{:,1})`/`horzcat`.
- `struct("field", someCell)` creates a *struct array*, not a cell-valued field.
- Dynamic field names (`s.(name)`) where `table`/`dictionary`/`containers.Map` fits.
- `unique`/`sort`/`setdiff` missing `"stable"` when row order matters.

#### Performance and Preallocation (hot paths / scale only)
- Loop-growing arrays (`x(end+1) = ...`, `x = [x; new]`) when size is boundable; mismatched oversized preallocation leaving trailing zeros.
- Loop-invariant lookups (`ismember`, struct/table indexing, file I/O); small vectorizable element-wise loops; mid-function class/shape changes.
- `parfor` before serial profiling, without `numThreads`, with loop-carried deps/shared mutable state/order dependence, or unseeded RNG when reproducibility matters.

#### File/Data I/O, Unsafe Dynamic Code & Compatibility
- `load`/`save` without explicit variable list; `load` without capturing output struct inside functions.
- `exist("name","file"/"dir")` instead of `isfile`/`isfolder`; `xlsread`/`xlswrite` instead of `readtable`/`writetable`/`readmatrix`/`readcell`.
- `fopen` without guaranteed `fclose` on all exit paths (prefer `onCleanup`); hard-coded separators/absolute paths instead of `fullfile`.
- `eval`/`evalc`/`feval` on dynamic strings; `str2num` on external input (use `str2double`); `system`/`dos`/`unix` with unvalidated input; path traversal; hard-coded/logged secrets.
- Unlicensed toolbox calls; remaining Code Analyzer warnings in changed lines. (Never claim release compatibility without naming the introducing release.)
