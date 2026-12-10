# Project Onboarding: First 30 Minutes

### What a New Team Member Needs Immediately

Every new team member — human or AI — needs these things in the first 30 minutes:

1. **Understanding of the product** — What does it do? Who uses it? Why?
2. **A working dev environment** — Can they build and run the project?
3. **The rules of engagement** — What must they never do? How do they verify work?
4. **A map of the codebase** — Where does each kind of code live?
5. **The quality bar** — What commands prove their work is correct?

### First Commands a Newcomer Runs

```
# 1. Verify required tools are installed
python --version     # Or whatever language runtime the project uses
node --version       # If applicable
docker --version     # If the project uses containers
git --version

# 2. Start the dev environment (commands will vary by project)
make dev-up          # Start infrastructure services (databases, message queues)
make dev             # Start the application

# 3. Verify everything works
curl http://127.0.0.1:{backend-port}/healthz    # Backend health check
curl http://127.0.0.1:{frontend-port}            # Frontend
curl http://127.0.0.1:{backend-port}/docs        # API documentation (if auto-generated)

# 4. Load test/seed data (if applicable)

# 5. Run the quality gates to see current project state
make fix       # Auto-fix formatting and safe corrections
make quality   # Full quality gate
```

### What AGENTS.md Must Contain

Your project's `AGENTS.md` should have these sections, adapted to your stack and domain:

| Section | Purpose | What to Include |
|---|---|---|
| **Governing files** | Find the approved behavior for this change | Scoped requirement ID and revision, formal rule and acceptance check |
| **Project Rules** | Hard constraints that must never be violated | Business logic location, data integrity rules, system-critical constraints |
| **Tooling Rules** | How to run things, what tools NOT to use | Package managers, build systems, environment isolation |
| **Data Access Contract** | What the data layer supports and how it must be used | Read this section in AGENTS.md first; if it links a dedicated document (e.g. `docs/data-access.md`), read that second. Covers: facade type (ORM / Active Record / raw SQL / ODM), transaction guarantees, unit-of-work ownership, entity/DTO boundary, retry and idempotency policy, and any declared optional extensions (tenancy, soft-delete, replicas). If no contract exists, ask before risky writes. See the discovery template in the `.agents` pack at [`../../skills/database-engineering/references/capability-contract.md`](../../skills/database-engineering/references/capability-contract.md). |
| **Agent Operating Rules** | How the AI agent should behave | Default skill, when to load/not load skills, verification protocol |
| **Code Quality Rules** | Minimum engineering bar | Naming conventions, nesting limits, function length, prohibited patterns |
| **Routing & Memory Rules** | Context management | When to save/restore short-term entries, when to consolidate, file locations |
| **Server Management Rules** | What the AI can/cannot do to infrastructure | Explicit prohibitions against starting/stopping servers |
| **Source Code Organization** | File/folder map | Where each type of code lives (routers, services, components, DTOs) |
| **Debugging Protocol** | Structured investigation approach | Steps to follow when diagnosing a bug |
| **Verification Commands** | Test/build/lint commands | Every `make` target the AI should run before declaring work done |

### Find the project’s domain context

Open the owning project or subproject’s `docs/GLOSSARY.md` and formal `docs/ontology.ttl`, or their established names under `docs/`. These documents are required for a small scientific study as well as a production service. The agent drafts and maintains them from conversations and sources. The domain owner audits interpretations and verifies the proposed revision.

| Start with | Example question |
|---|---|
| Taxonomy and glossary | Does “vendor” mean the same thing as “supplier” here? Which identifier represents it? |
| Ontology | What relationship makes a supplier the counterparty to an order? |
| Knowledge graph | Which supplier is actually named on this order and where was that recorded? |
| Guardrails | What evidence must the order carry, and what happens if it is missing? |

A subproject records its local definitions under its own `docs/` and links the shared parent terms it uses. On a first research request, the glossary can link a short study note recording that no observations have been collected. An agent can prepare a synthetic counterexample for a rule while the empirical outcome stays open. [Project context workflow](../../skills/project-foundation/references/domain-ontology.md#project-context-on-every-request)

---
