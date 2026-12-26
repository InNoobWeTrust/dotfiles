---
name: agentic-defense
description: "Money/PII risk: AI-targeted deception and payloads; not CI/CD devsecops or general reviewer work."
---

# Agentic Defense

## Reader, trigger, inputs, outcome
Use for money-sensitive or privacy-sensitive surfaces when plausible financial loss, fraud, account compromise, or private-data leakage usable for social engineering is at stake. Return a bounded design, separated-duty deploy hook, and paired evidence of detection, attrition, confusion, or loss/exfiltration reduction—not model immunity.

Inputs: assets/actions; clients and trust boundaries; tools, schemas, logs, egress, deployment; loss/utility/false-alarm tolerances; owner and authority. Missing inputs make production `INCOMPLETE`.

## Scope and threat models
Keep these distinct:
- **A — our own hijacked agent:** untrusted content, tool output, memory, or an instruction path manipulates a defender-owned agent. Required: hardening, provenance, complete mediation, least privilege, exact-action human approval, and egress/data controls. Deception is secondary because this agent is an internal principal.
- **B — external attacking AI:** an attacker-controlled agent explores an exposed system. On-path decoys, false belief about target state, context contamination, and cryptic machine-oriented tripwires may add detection, delay, looping, or goal hijack. The attacking AI—not our implementation, operators, normal programs, or users—is the consumer.

Use only for AI-targeted deception on authorized infrastructure. Exclude CI/CD pipelines, dependency scanning, environment separation, and general review. Baseline boundaries remain primary.

**Authority / stops:** Obtain deployment, decoy, and data-handling approval for owned, allowlisted endpoints. Stop for real PII/secrets in payloads, active counterattack/hack-back, unauthorized machine access, fabricated authoritative balances/invoices/transactions/PII, or replacing prevention with deception. Never broaden scope or automate revocation without an owner.

## Workflow
1. **Classify the surface.** Name threat model, asset, attacker-required step, normal consumers, harm, and legitimate AI/accessibility/backup/scanner paths.
2. **Apply compact baseline boundaries.** Load [baseline-boundaries.md](references/baseline-boundaries.md): minimize data; constrain tools, identities, egress, and exact actions; make logs tamper-evident. System prompts are not security controls.
3. **Choose on-path deception / cryptic payload.** Load [attacker-deception.md](references/attacker-deception.md) for stateful decoys and [ai-only-payloads.md](references/ai-only-payloads.md) for separated-duty, deploy-time metadata. Prefer a plausible decoy standing in for a required step. “AI-only” means practically non-consumed by normal paths, not absolute secrecy.
4. **Calibrate with a decoy-aware red team.** Compare boundaries-only with boundaries plus deception/payload in an isolated replica; include counter-deception, clean utility, and legitimate LLM traffic; preserve denominators and false-positive costs.
5. **Triage and rotate.** Apply [evaluation-triage.md](references/evaluation-triage.md): alert, verify owner and canonical action digest, handle allowlisted scanners/backups, revoke per client, rotate perishable content, and stop on kill criteria.

## Completion and lifecycle
Return threat-model classification, boundary decision, placement, separated-duty/kill-switch sketch, paired denominators, owner/runbook, and `PASS`/`FAIL`/`UNVERIFIED` evidence. Missing evaluation blocks production; a walkthrough is `UNVERIFIED`.

Glossary: **on-path decoy** = plausible stateful substitute for an attacker-required step; **cryptic payload** = deploy-injected machine-oriented metadata that can confuse/trip an inspecting attacking AI; **decoy-aware attacker** = prompt that tests for and discounts traps. No external ontology is required.

Lifecycle: **Prototype (1–2 uses)**. Created **2026-12-26**. Pair every evaluation, review after use and **quarterly**, first audit **2027-03-26**.
