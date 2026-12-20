---
audience: Technical solo builders and maintainers working with coding agents
purpose: Record a routing hypothesis that could reduce founder review and repair without weakening assurance
scope: Public operating analogies, prior agent panel synthesis, and an untested Markdown-plus-agents pilot
---

# Solo-builder operations: route decisions by consequence

**Status: provisional research, not operating policy.** The question is whether one founder can spend less time reviewing and repairing agent work without missing consequential errors. The pilot would use existing Markdown and agents, with no new dependencies or changes to decision authority.

[How the Grok team steers agent-built work](grok-team-working-process.md) follows a feature from a human reference video to a running prototype and examines which review decisions the team moved into its framework. It asks an earlier question than routing: how can the builder choose where work comes back **before** an agent makes an assumption?

[Formal verification: give the agent a property, not a license to invent one](../../skills-and-rules/formal-verification.md) traces a concurrency bug through a released QMD model and asks which decisions still belong to the builder even when a machine can check the answer.

[Behavior maps as a working agreement](behavior-maps.md) compares practitioner methods for choosing the right diagram, separating open questions from agreed rules, and linking a changed README branch to behavior-level examples without multiplying tests.

## What the sources support

| Source | What it says | Analogy worth testing |
|---|---|---|
| [Amazon’s 2016 shareholder letter](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders) | Many reversible, two-way-door decisions can use a lightweight process. | Give one owner routine, bounded choices rather than requiring a panel by default. |
| [Toyota Production System](https://global.toyota/en/company/vision-and-philosophy/production-system/) | Jidoka calls for stopping on abnormality; andon signals the problem so it can be addressed. | Make material exceptions visible and pause affected work rather than letting an unresolved issue pass as routine. |
| [Bloom et al., *Does Management Matter? Evidence from India*](https://www.nber.org/papers/w16658) | In the Indian textile plants studied, improved information flow enabled more decentralized decisions. | Give decision owners and reviewers access to original intent and current evidence instead of making the founder relay context. |

These are operating analogies, not causal evidence about coding agents. The prior agent panel synthesis is a recommendation, not validation.

## Routing hypothesis and strongest objection

- **Routine and bounded:** One owner proceeds within settled intent and existing permissions. Reversibility alone does not make an unresolved material trade-off routine.
- **Material but in scope:** An eligible specialist proposes, an independent checker tests the proposal against the sources, and the decision goes through an eligible route under existing rules. A broader quorum is for exceptions, not the default. A vote is never proof.
- **Reserved decision or critical exception:** Bring the founder the specific decision or intervention needed, with evidence, consequences and alternatives. Do not turn ordinary progress into an approval request or route around a mandatory approval.

The strongest objection is that a weak main agent can label material work routine and bypass the check altogether. Do not rely on its label: use observable triggers such as a change to acceptance criteria, a change to who can access data, or an action without a credible rollback. Independently sample decisions labeled routine as well. The checker reads the original intent and current evidence, not just the main agent’s recap, and looks for evidence that would overturn the classification. See [Intent assurance](../../agentic-qa/intent-assurance/README.md) for checking intent against the delivered result.

## What the pilot would measure

For one real capability, pilot agents would record why each ask occurred (for example, mandatory approval, missing intent or evidence, or a critical exception), founder review **plus** repair time, defects missed by the initial route and found later, cycle time, and cost. Compare with similar work under existing routing where a baseline is available. Fewer asks alone are not a win: lower review time that resurfaces as repair or missed defects counts against the hypothesis.

Authority stays unchanged. If mandatory approvals still dominate, consider a reusable project stack only as a **separate governance proposal**, not an approval shortcut or a conclusion from this note. No pilot outcome is established here.
