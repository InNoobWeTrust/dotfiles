## Stop Conditions

- **Workflow A, Phase A1 fails**: Skill not needed. Propose extending existing skill or simpler approach.
- **Workflow A, Phase A2 unclear**: Scope can't be defined — ask for clarification.
- **Hidden deployment/sibling prerequisite or missing reference**: Repair the capability/reader contract or report the unavailable resource before calling a reusable skill ready. Missing tooling does not authorize setup; generic wording cannot waive the original method's safety stops.
- **Workflow B, insufficient data**: If audit data sources (metrics, logs, usage tracking) are not accessible, produce a qualitative audit using available artifacts (git history, handoff files, manual inspection). Document what data was missing and recommend what the org should start tracking. Never fabricate statistics.

---

## Deliverable

**For Workflow A (Create)**:
- [ ] Skill need validated (A1)
- [ ] Skill scope defined (A2)
- [ ] Reader/capability contract, portable references and unavailable-capability behavior checked
- [ ] Whole-directory standalone closure and sibling-rename check; removed dependencies retain concrete method/evidence/authority contracts
- [ ] Workflow outline designed (A3)
- [ ] SKILL.md states the trigger, procedure, observable outcome and applicable stops (A4)
- [ ] INDEX updated (A5)
- [ ] WIRING updated if composition exists (A5)
- [ ] Queued for prototype audit (A6)

**For Workflow B (Maintain)**: use the [maintenance report](workflow-b-audit.md#phase-b4--produce-maintenance-report). For a full audit include the rule and skill tables, monthly failure review, data gaps, tracking recommendations and next review date. For a targeted audit use the compact scope-bounded report in the same section.

---

## Design Decision Anti-Patterns

| Temptation | Why It's Wrong | Correct Path |
|---|---|---|
| "I'll start writing the SKILL.md immediately" | Designing the workflow skeleton first catches structural problems before prose | Complete Phases A1-A3 first |
| "I'll propose 10 new rules based on hypothetical risks" | Rules should come from real failures, not imagination | Only propose rules for failures that actually occurred |
| "This skill has zero uses — it must be bad" | Some skills are specialized and used rarely but correctly | Check if the task type occurs rarely. Zero task occurrences = skill wasn't needed, that's fine |
| "No failures found — the audit is done" | Absence of documented failures ≠ absence of failures | Check git history for revert commits and patches |
| "I'll deprecate every low-usage skill to clean up" | A lean catalog is good, but removing specialized skills loses institutional knowledge | Deprecate only when the task type no longer occurs; keep rare-but-valuable skills |
| "I'll reorganize all skill files to follow a new convention" | Format churn creates merge conflicts and breaks cross-references | Propose reorganization as a separate, dedicated task |
| "Move our server adapter under references and the generic skill is portable" | Disclosure depth does not fix deployment coupling | Keep deployment docs separate; discover the available capability |
| "Existing solution means the MCP I have installed" | Other harnesses may expose a native or different interface | Use the actual authorized capability contract, with explicit absence behavior |
| "Replace a sibling link with 'use a capability' and portability is solved" | Required methods and stops can disappear | Preserve input/output, evidence, authority and absence behavior; check the whole copied bundle |

---

## References

- Destination installation's skill catalog — Phase A5/B2 target, not a bundled prerequisite
- Destination installation's composition registry — Phase A5 target, not a bundled prerequisite
