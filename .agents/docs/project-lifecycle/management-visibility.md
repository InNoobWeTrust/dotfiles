# Management Visibility & Governance

### What Management Needs to See

The engineering process should be visible to non-technical leadership without requiring deep technical dives. Expose these dimensions:

### Audit a proposed business rule

Open the change linked from the active milestone or delivery board. The agent prepares the requirement, formal model delta and runnable examples from the conversation. The FRD or story tells you who is affected. The change shows the proposed wording beside the exact rule, its revision and the case that would behave differently.

For example, “up to 1000” includes exactly 1000. “Below 1000” excludes it. The proposal shows what happens to the same record under both revisions. You can rerun the supplied command, inspect the result, or give the agent another case to try. Accept, correct, reject or defer the interpretation for the named revision. The agent records your decision, revises the affected documents and checks, and updates the accepted baseline only with the required authority. You can see a passing model check and a pending owner audit on the same card. [Requirements handoff](../../skills/team-operating-model/references/phased-delivery.md#from-conversation-to-owner-verification)

### Quality Metrics Dashboard

Track quantifiable metrics that management can understand:

| Metric | What It Measures | Target |
|---|---|---|
| Complexity score | How hard is the code to maintain? | Below defined threshold |
| Function length | Are functions getting too large? | Max 50 statements |
| Dependency vulnerabilities | Are we shipping known-vulnerable packages? | Zero critical/high |
| Test coverage | Are we testing what we build? | Target 80%+ (adjust per project) |
| Build time | How long from commit to deployable artifact? | Under target threshold |

For a self-hosted quality-telemetry option, [MegaLinter + OpenObserve](../quality-tooling/openobserve-megalinter.md) can provide normalized run/finding streams and dashboards across polyglot CI. Treat these as trend evidence, not as proof of centralized quality gates: define the schema, metadata, retention, access controls, and failure-path behavior explicitly. The OSS components can be used without a commercial license fee, but AGPL obligations and infrastructure/operations costs remain.

### Delivery Velocity

Track per sprint or month:

- Number of changes merged
- Average time from change submission to merge
- Number of quality gate failures caught pre-merge (leading indicator — catching issues early)
- Number of production incidents (lagging indicator — issues that slipped through)

### AI Usage Transparency

If management asks "what is the AI actually doing?" — have data:

| Metric | How to Track |
|---|---|
| Tasks completed with AI assistance | Count of short-term memory entries in `.agents/memories/short-term/` |
| AI-generated vs human-written code | Git author analysis |
| Quality of AI output | Review findings per AI-assisted change |
| AI cost | Token usage across providers, cost per task or sprint |
| Velocity impact | Compare sprint velocity before and after AI adoption |

### Process Documentation for Auditors

The `.agents/` directory IS your engineering process documentation. Point auditors to:

1. **`.agents/rules/`** — What rules govern code quality, testing, and AI behavior
2. **`docs/engineering/quality-gates.md`** — How quality is measured and enforced
3. **`AGENTS.md`** — How AI agents are constrained and governed
4. The glossary and formal ontology linked from the owning scope’s `docs/` identify the terms, facts and checks used for the decision.
5. **`docs/delivery/verification/`** — Audit trails of verification runs

### Cost Tracking

Track these costs and report them to management:

- **AI provider costs:** Token usage per task, per sprint, per month
- **Infrastructure costs:** Cloud resources, databases, networking
- **Developer tooling costs:** CI/CD, code quality tools, security scanners

Management doesn't need per-token granularity. They need: "AI-assisted development costs approximately X per sprint and has reduced feature delivery time by Y%."

---
