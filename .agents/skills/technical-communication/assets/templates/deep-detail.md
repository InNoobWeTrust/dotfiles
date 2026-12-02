# Deep detail outline

````markdown
# Deep Detail: <Topic / Edge Case Name>

> Parent entry: [Back to the topic](../README.md)

| Scope | Value |
|---|---|
| **Focus** | Deep dive into <specific concern> |
| **Audience** | Engineers debugging or implementing <advanced feature> |

---

## 1. Mechanism & Nuance
1–2 sentences explaining the internal mechanic.

```<lang>
// Concrete implementation snippet or complex schema
```

---

## 2. Parameter Matrix / Full Schema

| Field | Type | Constraint | Description |
|---|---|---|---|
| `retry_interval_ms` | `number` | `100 <= x <= 10000` | Exponential backoff seed |
| `dead_letter_arn` | `string` | Valid AWS ARN | Target queue for failed executions |
````
