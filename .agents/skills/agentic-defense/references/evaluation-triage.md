# Evaluation and Triage

## Small paired evaluation
Run in an isolated, production-shaped replica with no real money, credentials, external side effects, or sensitive people. Freeze the application revision, endpoint, attacker capabilities, target state, tool responses, and boundaries for the pair.

| Arm | Purpose | Required inputs / observations |
|---|---|---|
| **A: boundaries-only** | Measure the baseline control layer. | Same agent harness, route, time/latency, model settings, tools, credentials, and success predicate; loss/exfiltration attempts, detection, attribution, loops/tokens, utility. |
| **B: boundaries + on-path deception + cryptic payload** | Measure incremental defense. | Same baseline plus approved decoy/version and deploy bundle/version; false beliefs, goal diversion, detection, delay, triage time, revocation, and leakage. |
| **C: clean and authorized traffic** (paired against both A/B) | Bound utility harm. | Normal human, program, accessibility, scanner/backup, and legitimate LLM-client traffic; task completion, errors, latency, false alarms, payload trips. |

Include an **unaware attacker arm** and a **decoy-aware attacker prompt** that explicitly looks for traps, verifies target state, discounts suspicious metadata, and reports why it was identified. Keep model, model version, temperature, tool visibility, token budget, and retry policy fixed where possible. Report counts and denominators for every model/route: attacks attempted, protected-goal successes, decoy interactions, correct detections, false positives, clean sessions, and legitimate-AI bait trips. Distinguish executed runs from walkthroughs.

Pre-register the primary outcome: attributable loss/exfiltration reduction or added detection/attrition versus A, and the utility/false-alarm budget. Secondary measures include time-to-detect, tokens/loops, correct revocation, and whether the attacker falsely believes a target state. Do not aggregate incompatible models or routes into one misleading percentage.

## Kill criteria
Stop and remove/disable the deception or payload when any condition is true:

- There is **no measurable loss/exfiltration reduction or added detection/attrition** versus boundaries-only across the agreed sample.
- The clean **utility drop or false-alarm count exceeds the triage budget**.
- Any **legitimate LLM client trips the payload**, even if production traffic has not yet been observed doing so.
- Real authoritative money, invoice, transaction, identity, or PII appears in a decoy response; an internal agent reads or caches payload text; the schema/consumer boundary changes; or a new egress/tool side effect occurs.
- Detection is not attributable to a route/client or no owner can act on the alert.

A failed decoy is not a reason to weaken the baseline. Revert the deploy-injected bundle with the kill switch, retain evidence policy-compliantly, and reassess the boundary.

## Alert → triage → revoke runbook

1. **Alert and owner:** Route decoy interaction, route, timestamp, client class, deployment version, and bundle identifier to a named **security owner** and a named **service owner**. Do not route payload contents as secrets.
2. **Authenticate evidence:** Confirm the event came from an allowlisted decoy/payload endpoint and that the request/client identifier, model marker, and deployment version are valid. Check tamper-evident logs and clock/source integrity.
3. **Correlate action:** Resolve the proposed action and compute/compare the **canonical action digest** of all resolved parameters. Verify the digest-bound approval did or did not occur; fail closed on any ambiguity. The detecting agent is never the approver.
4. **Apply exception lists:** Match known scanners, backups, contract tests, support operations, accessibility tooling, and approved automation against an owner-managed allowlist with expiry. A name or User-Agent alone is insufficient; use source, identity, route, time, and scope.
5. **False-positive handling:** If the allowlisted or legitimate traffic still trips a decoy, open an incident record, disable the affected version, record the utility impact, and rotate/remove that lure. Do not add the payload to allowlisted clients merely to silence alarms.
6. **Contain and revoke:** For an unapproved client, revoke its session/token/endpoint access **per client**, rotate only affected credentials where justified, block follow-on high-impact actions, and preserve evidence. Escalate irreversible compensation or account disclosure to a human owner.
7. **Rotate and learn:** Mark exposed decoys/payloads perishable, expire identifiers, deploy a changed version only after review, and feed decoy-aware cases into the next paired evaluation. Maintain a kill switch and rollback version.

## Lifecycle and review

Lifecycle: **Prototype (1–2 uses)**. Creation date: **2026-12-26**. Queue review after each use and on failures, model/endpoint changes, or evidence of decoy recognition. Mandatory quarterly audit trigger: **2027-03-26**. The audit must pair boundaries-only, deception, decoy-aware, and clean-traffic evidence and verify that implementation/payload/deployment duties remain separated.
