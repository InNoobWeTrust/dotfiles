---
name: database-engineering
description: "Design operational schemas and migrations, or implement and review queries, ORM adapters, transactions and safe writes."
---

# Database engineering

Identify the operation, target engine and driver, current project contract, and the result the caller needs. Read-only discovery can establish these inputs. Before design or implementation, confirm human approval of the task-specific stack, scope and custom exceptions. An existing approval covers the same task and unchanged proposal. A request for a design or review gives no authority to run DDL or write live data.

| Requested result | Method |
|---|---|
| Specify or assess stored data, keys, constraints, indexes, locking, typed mappings or a recovery-safe migration | [Schema design](references/schema-design.md). Return the schema or review findings with the affected queries, invariants and recovery evidence. |
| Implement or assess a query, repository, ORM session, transaction, bulk operation or document-store write | [Application access](references/application-access.md). Establish the facade's guarantees and ownership of the transaction, then verify the affected behavior. |
| Change both the schema and the application operation that depends on it | Settle the schema and migration contract first. Carry its keys, constraints, typed values, rollout order and concurrency guarantees into the access method. For example, settle the unique key that identifies a replay before implementing a retryable write. |

Use the project's root engineering policy to establish any opted-in backward compatibility and its scope. Data integrity, recovery and authorized availability apply independently. Analytical warehouses and streaming pipelines require a settled workload and dataflow design before applying any operational defaults.

When an engine guarantee, schema decision, recovery bound or write authority is missing, identify the affected operation and the evidence or decision needed. Continue independent safe reads within scope. Report what ran against the target engine and what remains unverified.
