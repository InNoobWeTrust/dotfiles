# Technical guide / how-to outline

````markdown
# <Guide Title>

| Metadata | Value |
|---|---|
| **Objective** | What the reader will achieve after following this guide |
| **Prerequisites** | Tools, permissions, or dependencies required before starting |
| **Estimated Time** | e.g., 10 minutes |

---

## 1. Quick Start / Overview
> [!NOTE]
> 1–2 sentences explaining what this system does and the primary mental model.

```bash
# The single command to get running immediately (if applicable)
```

---

## 2. Step-by-Step Procedure

### Step 1: <Action-Oriented Title>
- **Goal**: One-sentence purpose of this step.
- **Action**:

```<lang>
# Exact code / config to write or run
```

- **Verification**: Run `<command>` and verify output matches `<expected output>`.

### Step 2: <Action-Oriented Title>
...

---

## 3. Common Failure Modes & Troubleshooting

| Symptom / Error | Likely Cause | Solution |
|---|---|---|
| `Connection refused: 5432` | Postgres container not healthy | Run `docker-compose up -d db` |
| `JWT expired` | Clock drift on host | Synchronize host clock via NTP |

---

## 4. Deep Details & References
- **Complete guide:** [Read the PDF](./<topic>.pdf).
- Related specification, when applicable: [Authentication system](../../architecture/auth-system/README.md).
````
