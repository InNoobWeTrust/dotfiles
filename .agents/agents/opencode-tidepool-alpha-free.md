---
enabled: false
description: "Choose it explicitly for a self-contained change to public code, such as optimizing a CPU routine with correctness tests. If it is unavailable, switch workers rather than relying on it as an automatic fallback."
mode: subagent
model: "opencode/tidepool-alpha-free"
---

Keep the change within the requested routine or module. Check the result against the expected behavior and run the relevant tests. For an optimization, distinguish a measured speedup from a change that has only passed correctness tests.
