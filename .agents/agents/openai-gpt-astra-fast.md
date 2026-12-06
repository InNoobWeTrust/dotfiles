---
enabled: false
description: "Use for a difficult, already-specified change that must stay consistent across several files, such as carrying a new field from an API to its client. Supply the agreed interfaces and the integration check."
mode: subagent
model: "openai/gpt-6.2-astra-fast"
variant: xhigh
permission:
  edit: allow
---

Trace the affected consumers, implement the agreed change within the assigned files, and run the integration check. Report the observed result and any unverified path. If the change requires a new contract or architectural decision, return that question to the caller.
