---
metadata:
  lifecycle: "prototype"
  created: "2026-10-15"
  review-after: "2026-11-15"
  maintenance-review: |-
    Prototype: audit after representative primary and worker uses, including an error
    case; review by the metadata date. Do not infer adoption or effectiveness from
    registration alone.
---

# Decision Support

Use an existing decision-support capability to sharpen a bounded choice—not ideation, evidence collection, worker launch, or a substitute for a team/independent review.

## 1. Frame the choice

- Establish goal, observed facts, unknowns, constraints, authority owner, and plausible alternatives; gather missing evidence first.
- Skip deterministic/obvious choices. Apply hard safety, scope, and approval boundaries **before** scoring options (unsafe/unauthorized actions are never alternatives).
- For user-owned choices, prepare a recommendation; consultation never supplies user preferences or approval.

## 2. Discover and consult an existing capability

Inspect available capabilities and documented contracts in the current harness (native tool or authorized integration). Never assume transport, provider, tool name, schema, or install path; never create a service or launch a worker solely to consult. Primary-harness availability ≠ worker availability.

Supply goal, evidence, uncertainty, and authority boundary explicitly (no assumed inherited context), with neutral comparable alternatives and criteria. Respect cost, data, concurrency, and timeout limits. Never send secrets, unnecessary personal data, or raw private transcripts.

## 3. Decide within authority

Consultation never substitutes for eligible proposal, original-source validation, or authority under active direction-eligibility policy. An excluded or unidentifiable serving model cannot supply direction input, validation, or authority—discard its output for that use and treat it as unavailable. Never silently accept an ineligible fallback route.

- Check documented success/error output and validate suggestions against evidence and constraints; reject unsupported/disallowed advice.
- **Autonomous primary:** apply active direction policy. When decision-support is the authority, apply its output mechanically within supplied alternatives (no post-hoc reinterpretation); reject hard-constraint violations back to proposer/validator. Record choice + rationale in existing task context.
- **Before asking the user:** explain trade-off, recommend an option with evidence + uncertainty; never present probabilities as calibrated proof or pressure.
- **Worker:** consult only when genuinely uncertain between a bounded authorized check and returning current evidence. Missing authority, mandatory proof, unsafe ops, or contract defects require return/stop (no score waives them). Include next action + uncertainty in the normal receipt.

If unavailable/failed, state the limitation and use another policy-compliant route or block affected consequential work—ineligible ordinary judgment is not a fallback. Do not loop, install, reconfigure, escalate permissions, or silently switch providers.

## Output

Return: choice/recommendation, evidence-based reason, remaining uncertainty, next authorized action (separating observed facts from advisory estimates). No separate file or raw transcript needed.

## Examples

| Situation | Action |
|---|---|
| Native tool or authorized integration available | Use documented contract; don't assume cross-harness schema |
| Two rollout options differ in rollback cost | Consult after eligible proposal/validation; authority decides, primary executes |
| User choice (latency vs. budget) | Consult to sharpen recommendation; explain and ask user |
| Worker: one safe check vs. return partial findings | Consult if unresolved; primary retains scope |
| Deterministic missing required arg | Fix within scope without consulting |
| Unauthorized network access needed | Return blocker; never ask model to grant access |
