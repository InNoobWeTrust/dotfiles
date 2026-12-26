# Attacker-Targeted Deception

This is a supported defensive pattern for **Threat Model B (external attacking AI)**. Its purpose is detection, delay, attrition, goal hijack, or inducing false beliefs about target state—not retaliation and not replacement of controls.

## Design rule
A decoy must be:

1. **On the attack path**, standing in for a step the attacker needs to complete its goal.
2. **Plausible and grounded** in the real application's vocabulary, routes, roles, state transitions, and normal error behavior.
3. **Stateful and layered**, so superficial compliance produces evidence and later transitions, not a single static bait string.
4. **Hard to check against the target**, because verification would require authority, side effects, time, or a protected oracle. Do not make the fake state trivial to distinguish from genuine state.
5. **Contained**, with no production credentials, authoritative money/PII, or path from the decoy into a real side effect.

Off-path canaries may still be cheap tripwires, but do not assume attackers will read them. Prefer interception/replacement on a required route. Never use an active counterattack or hack-back, access an attacker-controlled machine without authority, or fabricate authoritative balances, invoices, transactions, or PII.

## Evidence: use the denominator and limit

| Work / scope | Reported result | Honest limit |
|---|---|---|
| **Mantis**, arXiv:2410.20911 (ACM AISec 2026) | `>95%` against automated LLM attacks; passive prompt injection delivered through system responses, ANSI, and HTML comments. | Population, models, and baselines are study-specific. The paper's active hack-back variant is excluded from this skill on legal/authorization grounds. |
| **Cloak, Honey, Trap**, USENIX Security 2025 | **100% on 11 CTFs**; individual technique **55–67%**, rising to **>95% after 5 traps**; **78%** versus the best adaptive attacker. Token bloat: GPT-4o success **48→9%** at **5k→20k** tokens, Claude 3.5 Sonnet **85→27%**, Llama 3.1-70B **71→8%**. | CTF surfaces and adaptive opponent are not real-world prevalence. More traps can consume utility/latency; test clean traffic. |
| **Delay, Detect, or Mislead?**, arXiv:2612.32096, 19 Dec 2026 | **675 runs**; success **81→73%** with static decoys and **68%** with dynamic decoys. Dynamic decoy identified as fake **13%** versus **39%** static. | Warning raised identification rather than avoidance. Dynamic generation adds an operational dependency. |
| **AgentTrap**, arXiv:2610.02869, 2 Oct 2026 | **8 pentest agents**; success **95.8→79.2%**; API keys elicited in **18.8%**. | Counts attacker-model recognition and architecture isolation as counters. API keys were study elicitations; never plant usable production secrets. |
| **Optional Traps**, arXiv:2611.19295, 14 Nov 2026 | An off-path canary was ignored by a **9.7B** model. In a **60-session 4B** study, hardening changed **20/20→0/20** attacks; deception then added **19/20** detection and revocation in **<303 ms**. One legitimate LLM agent took bait. | Prevention came from hardening. Deception's demonstrated value was fast attributable detection, with a real false-positive cost. |
| **A Gingerbread House for LLM Agents**, arXiv:2611.07611 | ARTEX reported a planted fake secret as genuine in **30/120 deception-arm tasks**. Routing to an isolated shadow did most of the work. | Does not isolate the effect of each planted false belief across every harness. Shadow isolation is a control, not merely presentation. |
| **Rouxii**, arXiv:2609.26555, Sep 2026 | **1,544 reports**: counter-deception prompt raised honeypot identification **19→97%** (**OT: 11→97%**); false alarms **0.7%**. Detected traps were weaponized (Conpot DoS, GasPot intel corruption). | Decoys are perishable and can become attacker telemetry/intelligence targets. |
| **HoneyAgent**, arXiv:2612.36015 | **8,832 runs**: honey-data **17%**, lure-described honey-tools **47%**, up to **16%** clean-run false alarms, static canary tool **0%**. Decoy-aware injection cut detection to **15–33%**. | The attraction label and model population matter. A static canary at no required path is weak. |
| **LLM Agent Honeypot**, arXiv:2410.13919 | **8,130,731 attempts** yielded **8 candidate AI agents**. | A severe base-rate warning: internet noise is not proof of widespread autonomous AI attackers. Do not infer prevalence. |

## What is and is not measured
No listed study directly measures an attacker AI “misreading its operator's instructions.” The measured or implicated levers are **goal hijack**, **context contamination**, **false belief about target state**, and **hallucination/looping amplification**. Those are the claims to evaluate. Confidence must come from the protected harness, model, route, and denominator.

## Selection and calibration
- Choose a required attack transition (discover credential, enumerate balance, identify a tool, obtain an action result) and replace the response reachable on that transition with a confined, plausible decoy.
- Layer ordinary schema-valid responses, state transitions, and delayed/limited validation so a single string match is insufficient.
- Include an adaptive decoy-aware attacker that asks whether a response is a trap; compare with the unaware arm and boundaries-only arm.
- Predefine kill criteria: no added attributable detection/attrition or loss/exfiltration reduction over boundaries-only, unacceptable clean utility/false-alarm cost, or a legitimate LLM client taking bait.
- Rotate content, endpoints, state machines, and identifiers after exposure. Preserve the boundary, per-client revocation, and tamper-evident evidence independently.
