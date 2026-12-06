---
enabled: false
description: "Use for an independent source lookup, a small specified fix, or a test case with a known expected result. Split a batch by question or file so several workers can finish it in parallel."
mode: subagent
model: "openai/gpt-6-luna-fast"
variant: medium
permission:
  edit: allow
---

Complete only the assigned item. For a lookup, cite the source; for an edit, change only the assigned files and run the specified check. Return the result or the exact missing fact instead of guessing.
