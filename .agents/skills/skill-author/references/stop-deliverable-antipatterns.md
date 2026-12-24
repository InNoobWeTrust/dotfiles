# Stop Conditions, Deliverables & Anti-Patterns

## Stop Conditions

- **Workflow A, A1 fails:** Skill not needed—extend an existing skill or handle directly.
- **Workflow A, A2 unclear:** Scope undefined—clarify before writing.
- **Post-edit context-budget breach or unmeasured addition:** An edit adding text to skills/rules pushes a file past its byte/token ceiling ([ceilings](instruction-bloat-and-mcp-caution.md#context-budget-ceilings)) or lacks a before/after file + scenario token receipt → extract/compress in the same edit or mark the check `UNVERIFIED`.
- **Hidden deployment/sibling prerequisite or missing reference:** Repair the capability/reader contract or report unavailable before claiming ready.
- **Workflow B, insufficient data:** Produce a qualitative audit from available artifacts (git history, handoffs, inspection); document missing data and never fabricate metrics.

## Deliverable

**Workflow A (Create/Revise):**
- [ ] Need validated (A1) & scope defined (A2)
- [ ] Reader/capability contract, portable references, and unavailable-capability behavior verified
- [ ] Standalone closure and sibling-rename check passed; removed links retain required contracts
- [ ] Workflow outline (A3) & concise `SKILL.md` (A4) within byte/token ceiling
- [ ] Post-edit context-budget receipt reported (before/after file + matching scenario token deltas)
- [ ] `INDEX` / `WIRING` updated if scope/composition changed (A5); prototype audit queued (A6)

**Workflow B (Maintain):** Use the [maintenance report](workflow-b-audit.md#phase-b4--produce-maintenance-report) (full or compact targeted report).

## Design Decision Anti-Patterns

| Temptation | Why It's Wrong | Correct Path |
|---|---|---|
| Write `SKILL.md` immediately | Skips structural checks before prose | Complete A1–A3 first |
| Append-only governance creep ("add now, refactor later") | Stacks duplicate prose and bloats every matching scenario | Run Post-Edit Context-Budget Gate in the same edit |
| Check line counts only | Dense mega-paragraphs bypass line limits | Measure bytes and `~chars/4` tokens + scenario totals |
| Propose rules for hypothetical risks | Noise crowds out real safeguards | Add rules only for evidenced failures |
| Zero uses = delete | Specialized rare skills preserve critical knowledge | Deprecate only when the task type disappears |
| No documented failures = done | Silent failures hide in reverts/patches | Check git history for reverts and fixes |
| Put adapter docs in `references/` to claim portability | Disclosure depth does not remove deployment coupling | Separate deployment docs; discover capabilities |
| Replace sibling link with vague "use a capability" | Drops concrete gates and stop conditions | Preserve input/output, evidence, authority, absence stops |
| Pack-wide format churn during a small edit | Creates conflicts and breaks links | Propose reorganization as a separate task |
