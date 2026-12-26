# Baseline Boundaries (Compact, Secondary)

Boundaries prevent or contain loss; deception adds detection, attrition, and confusion. Do both, but never count a decoy or payload as a primary authorization, data-protection, or payment control.

## Minimum baseline

1. **Prompt/content handling:** Treat user text, retrieved documents, tool responses, filenames, and metadata as untrusted data. OWASP Top 10 for Agentic Applications 2026 and OWASP LLM01:2025 identify agentic prompt-injection paths; instructions in prompts, comments, or retrieved text do not become authority. **System prompts are not security controls.**
2. **Exact-action human approval:** For high-impact money, transfer, credential, deletion, or privacy actions, implement FINOS AIR **MI-24 exact-action HITL**: resolve all parameters before approval; show the human the exact recipient, amount, scope, and effect; compute a canonical action digest over resolved parameters; bind approval to that digest; fail closed on mismatch, uncertainty, or approval expiry. Complete mediation must authorize the action again at execution. The agent is never the approver. Add circuit-breaker triggers for anomalous amount, frequency, recipient novelty, cumulative spend, privilege change, or data volume.
3. **Tools and identity:** Minimize retained data; remove unnecessary fields; apply per-tool least privilege and explicit action allowlists. Use just-in-time, short-lived, ephemeral credentials; never grant the agent an ambient approver token. Separate read, propose, approve, and execute roles.
4. **Egress and dependencies:** Default-deny outbound destinations. Allowlist required APIs, hosts, ports, identity providers, and content types; cap response size and redirect behavior. Do not let a payload or decoy create a new egress path.
5. **State and evidence:** Maintain tamper-evident, append-only logs for policy decision, actor, tool, resolved parameters, canonical action digest, approval result, revocation, and deployment version. Monitor content of decoy interactions; do not log payload contents as secrets.
6. **Recovery:** Define per-client revocation, credential rotation, kill switches, transaction cancellation or compensation, and data-removal procedures before deployment. Bound automation; a human owner resolves irreversible actions.

## Layered evidence boundary
CaMeL (arXiv:2503.18813) uses architectural control/data-flow separation to reduce indirect prompt-injection risk. Its reported result is **77% of tasks completed with provable security versus 84% in the undefended baseline**. Treat that as evidence for architecture-plus-utility trade-offs, not a guarantee or a universal percentage for another system.

Apply Spotlighting principles when our own agents consume external text: provenance labels, encoded-data/datamarking boundaries, and explicit separation of instructions from data (arXiv:2403.14720). Sanitize or strip adversarial control characters and invisible Unicode before any internal-agent or model boundary. See the cryptic-payload reference for why a deploy-injected payload must never enter our own RAG, caches, or instruction channels.

## Decision gates
- **PASS:** Complete mediation and fail-closed exact-action approval cover the protected action; privileges, egress, data retention, logging, revocation, and normal consumers are bounded.
- **UNVERIFIED:** Any protection depends on a system prompt, model behavior, encoded metadata, or a decoy as the only barrier.
- **FAIL / stop production:** The agent can approve, directly execute a high-impact action without digest-bound authorization, or access credentials/PII beyond the task. A deception layer may not compensate for this gap.
