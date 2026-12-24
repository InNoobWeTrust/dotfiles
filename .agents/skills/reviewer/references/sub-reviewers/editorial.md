# Editorial Reviewer

Communication-quality review—separate axis from `adversarial.md` (reasoning/logic/design).

## Selecting a Mode

Check `audience`, `purpose`, and `scope` metadata (or equivalent body statement) first; verify fit to the requested artifact rather than broadening scope. Do not require custom frontmatter in format-controlled files.

- **Structure** ("too long / hard to navigate") → run first.
- **Prose** ("unclear / hard to follow / quick polish") → run only on sections surviving Structure (skip CUT/QUESTION).

## Mode 1: Prose Review

Clinical copy-editing preserving author voice:
- **Fix:** ambiguity ("the system" → name it + action), vague quantifiers ("many" → concrete count/%), passive voice hiding actors, unexplained jargon, run-on sentences, dangling references ("as mentioned above"), inconsistent terminology ("user/customer/account").
- **Skip:** style preferences (Oxford comma, em-dash), tone (unless impeding clarity), content accuracy (`adversarial.md`), code blocks, and frontmatter.
- **Rules:** deduplicate recurring issues ("applies to N instances"); optimize human docs for clarity/flow and LLM-facing docs (prompts/skills) for precision/consistency.
- **Output:** Table `Original Text | Revised Text | Change` + issue count.

## Mode 2: Structure Review

1. **Identify document type:** Tutorial (sequential), Reference (lookup), Explanation (concept → why → how → implications), Prompt/Skill (LLM instruction), Strategic (problem → analysis → recommendation).
2. **Scan for:** redundancy, buried info, scope violations, ordering issues (deps after use), imbalanced depth.
3. **Actions:** `CUT` (remove), `MERGE` (combine), `MOVE` (relocate), `CONDENSE` (fewer words, same meaning), `QUESTION` (verify out-of-scope/wrong with author), `PRESERVE` (protect distinct purpose).
4. **Output:** Document type, current length, estimated reduction, priority-ordered recommendations, and preserved sections.
