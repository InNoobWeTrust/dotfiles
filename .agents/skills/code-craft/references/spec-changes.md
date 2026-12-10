# Spec-driven changes

Use this route to propose, revise, implement, verify or close a change to specified behavior. Start at the action the user requested. A retry-limit change can fit in the existing retry policy. An internal refactor that preserves the policy needs no spec delta.

## Locate the agreement

Identify the affected capability, its authoritative document or section, and the intended audience. If several changes are open, identify the one the request refers to. Reuse its name, requirement identifiers and format. Follow the project's stated convention or the user's chosen destination. If several copies disagree or there is no placement decision for a new spec, show the delta inline and resolve ownership before saving.

| Project choice | How to reach the spec |
| --- | --- |
| Project docs | Open the owning README or the spec it designates. Edit the relevant section when a canonical update is authorized. |
| Tracked project memory | Follow the project's memory entry to the approved, non-sensitive knowledge note. Preserve its frontmatter and existing index convention. |
| External project memory | Resolve the designated repository scope with its stable project ID, without creating a store. Use ordinary file tools at the returned path on the same filesystem or an authorized mount. Direct access to the same known store also works. |

If the selected store is inaccessible, the identity mismatches, or the reader lacks write access, report which action is blocked. Keep private contents and locators within their authorized audience. Keep internal work plans and checkpoints in their task scope. The templates below stay in the skill. No initializer, config file or top-level framework directory is required. Create a project artifact only when the request and its audience need it.

If conversational requirements change a domain rule, draft the corresponding formal delta under the same requirement ID. Link the affected RDFS axiom in Turtle, SHACL shape or SPARQL query and its inputs from the proposed scenario. Give the owner the revision, a command to rerun and the expected and observed outcomes, including the nearest case that should fail. Check model conformance and implemented behavior separately. A correction reopens the affected checks and owner decision. At authorized sync, compare both text and model to their reviewed baselines before updating either.

## Choose the action

- **Explore or check status.** Read the current requirement, any pending change and available evidence. Identify the open question or next unfinished action. Exploration and status checks are read-only.
- **Propose or update.** Explain why the current behavior needs to change. For each affected capability, compare the proposal with the current requirement. Keep enough of that baseline to detect a competing edit later. Describe the difference in the change note. While a change is pending, revise it in place and revisit only the scenarios, decisions and tasks it affects. A spec-only request ends with the proposed behavior, open questions and how to check it.
- **Design and plan.** Once the intent is clear, the behavioral delta and technical decisions can be developed independently. Link an existing design decision or add one when there is a consequential choice. Derive implementation tasks from the settled requirements and applicable decisions. Reuse the existing task plan.
- **Apply and verify.** With implementation authority, carry out the scoped tasks. Check off each completed task against observed work. Verify the changed scenarios against the implementation and relevant design decisions. Report what passed, failed or remains unverified. Acceptance stays with the owner.
- **Sync the accepted change.** When authorized to update the canonical spec, re-read each affected requirement and compare it with the proposal's baseline and intended result. If it already matches the result, leave it alone. For an addition, the expected baseline is an absent requirement. For a removal, the intended result is absence. Check both names for a rename. If the affected text and names still match the baseline, apply only the agreed delta and preserve unrelated edits. Surface a competing edit, unexpected absence or name collision before writing. Re-read the result and check every retained scenario.
- **Close or archive.** Report implementation evidence, whether the spec was synced, and outstanding work separately. If an archive was requested and authorized, use the project's chosen history location and retention convention for the change record. Closing a change grants no permission to move, delete or consolidate memory.

## Templates

Copy only the sections that serve the requested change, in the destination's existing format. A section in an existing document, an inline proposal or a link to an existing decision can replace a separate file.

### Proposal

```markdown
## Change — <short title>
<Who needs a different outcome, and why?>
- Affected capabilities and current requirements: <source and baseline>
- Proposed behavior and impact: <what changes for whom>
- Out of scope or unresolved: <only what affects the decision>
```

### Capability and requirement delta

Identify each existing requirement by its exact name or stable ID. Give a new capability a short purpose. Use **ADDED** for a new requirement. For **MODIFIED**, give the complete resulting requirement and retain its applicable scenarios. Represent each modeled clause by its formal identifier and proposed revision. Keep any additional user-visible obligations in the requirement. For **RENAMED**, record the old and new names and preserve the content. For **REMOVED**, record the reason and any replacement or migration. Use only the operations the change needs.

```markdown
## <ADDED or MODIFIED> Requirements
### Requirement: <requirement ID or name>
<Required outcome. For each modeled clause, link its identifier, revision and check.>

#### Scenario: <observable boundary>
- WHEN <trigger and relevant preconditions>
- THEN <observable outcome>

## RENAMED Requirements
- FROM: <existing requirement name>
- TO: <new name>

## REMOVED Requirements
### Requirement: <existing requirement ID or name>
<Reason for removal and where affected users go, if applicable.>
```

For example, changing an invitation's lifetime from seven days to three modifies the expiry requirement. At exactly 72 hours, redeeming an unused invitation must report expiry. If the existing requirement also prevents reuse of a redeemed invitation, carry that scenario through the edit. When syncing, keep the resulting behavior and scenarios in the canonical spec. The operation labels belong to the change record.

### Design decision

```markdown
## Decision — <technical question>
- Constraints and affected interfaces: <what shapes the choice?>
- Choice and rationale: <option chosen, alternative considered, deciding trade-off>
- Rollout, recovery or remaining risk: <when applicable>
```

### Implementation tasks

```markdown
## <Outcome or dependency group>
- [ ] 1.1 <Scoped implementation step> — <requirement or decision>
- [ ] 1.2 <Observable check> — <scenario and expected result>
```

Workflow and artifact roles adapted from Fission AI's OpenSpec v2.2.0. These templates use project-selected locations and work with native file tools. [Spec-driven schema and templates](https://github.com/Fission-AI/OpenSpec/tree/v2.2.0/schemas/spec-driven) · [Workflow guide](https://github.com/Fission-AI/OpenSpec/blob/v2.2.0/docs/workflows.md)
