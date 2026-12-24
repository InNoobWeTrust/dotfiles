# Spec-driven changes

Propose, revise, implement, verify, or close a change to specified behavior. Start at the requested action; internal refactors preserving existing policy need no spec delta.

## Locate the agreement

Identify the capability, authoritative doc/section, and audience. Reuse existing names, requirement IDs, and format. If copies disagree or placement is undecided, show the delta inline and resolve ownership before saving.

| Project choice | How to reach |
|---|---|
| Project docs | Owning README or designated spec (edit only when canonical update is authorized) |
| Tracked project memory | Approved non-sensitive knowledge note (preserve frontmatter and index) |
| External project memory | Designated repo scope by stable project ID (no store creation; ordinary file tools) |

Inaccessible store, identity mismatch, or missing write access → report blocked action. Keep private contents/locators within authorized audience. No initializer, config file, or framework dir required.

For conversational changes to a domain rule, draft a formal delta under the same requirement ID linking any affected RDFS axiom (Turtle), SHACL shape, or SPARQL query, plus a rerun command and expected/observed outcomes (including nearest failing case). Check model conformance and implemented behavior separately.

## Actions

- **Explore / status (read-only):** Read current requirement, pending change, and evidence; identify open question or next action.
- **Propose / update:** Explain why behavior changes, compare with current baseline (keep enough to detect competing edits), revise pending change in place. Spec-only ends with proposed behavior, open questions, and how to check it.
- **Design & plan:** Develop behavioral delta and technical decisions; link consequential decisions; derive scoped tasks in existing task plan.
- **Apply & verify:** Execute authorized tasks, check off against observed work, verify scenarios, report `PASS`/`FAIL`/`UNVERIFIED`. Acceptance stays with owner.
- **Sync accepted change:** Re-read affected requirement and compare with proposal baseline. Apply only agreed delta if baseline matches (addition = absent; removal = absent; rename = check both names). Surface competing edits/collisions before writing. Re-read and check retained scenarios.
- **Close / archive:** Report implementation evidence, spec sync status, and remaining work separately. Archive only if requested/authorized in project's chosen location.

## Templates

Copy only needed sections in destination's format.

```markdown
## Change — <short title>
<Who needs a different outcome, and why?>
- Affected capabilities & baseline: <source and baseline>
- Proposed behavior & impact: <what changes for whom>
- Out of scope / unresolved: <only decision-affecting items>
```

```markdown
## <ADDED or MODIFIED> Requirements
### Requirement: <ID or name>
<Required outcome; link formal clause ID, revision, and check if modeled.>

#### Scenario: <observable boundary>
- WHEN <trigger and preconditions>
- THEN <observable outcome>

## RENAMED Requirements
- FROM: <old>  /  TO: <new>

## REMOVED Requirements
### Requirement: <ID or name>
<Reason and migration/replacement if applicable.>
```

```markdown
## Decision — <technical question>
- Constraints & affected interfaces: <what shapes the choice>
- Choice & rationale: <chosen, alternative, deciding trade-off>
- Rollout, recovery, risk: <when applicable>
```

```markdown
## <Outcome or dependency group>
- [ ] 1.1 <Scoped step> — <requirement or decision>
- [ ] 1.2 <Observable check> — <scenario and expected result>
```

Adapted from Fission AI's [OpenSpec v2.2.0](https://github.com/Fission-AI/OpenSpec/tree/v2.2.0/schemas/spec-driven) ([workflow guide](https://github.com/Fission-AI/OpenSpec/blob/v2.2.0/docs/workflows.md)).
