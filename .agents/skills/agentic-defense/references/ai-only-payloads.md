# Deploy-Injected AI-Only Payloads

This is a first-class supported pattern for **Threat Model B**, subject to endpoint allowlisting, evidence, utility testing, and kill switches. The intended consumer is an external attacking AI inspecting raw response data. It is **not** an instruction for a defender-owned agent, user, normal application, accessibility client, or authorized automation.

## Separated-duty architecture (required)

1. **Implementation duty:** The implementation agent sees and writes only a typed hook/placeholder slot plus a non-operative comment. The implementation agent and implementation code never receive, author, parse, bundle, inspect, or contain the cryptic payload. They know only the designated slot and its schema boundary.
2. **Payload duty:** A separate, security-focused payload agent authors the cryptic material in an isolated bundle. It never touches implementation code and has no production deploy authority.
3. **Deployment duty:** The approved deployment pipeline/config selects an allowed bundle and dynamically injects it at deploy time into designated **non-rendered response metadata** fields on allowlisted endpoints. The running application does not need a payload read path. A signed bundle/version, kill switch, and per-endpoint audit record are deployment-control concerns.

Keep these duties independently reviewable: implementation changes must not smuggle payload text; payload changes must not change application behavior; deployment alone connects them. This also prevents “helpful” internal agents from embedding payloads in app source.

### Illustrative hook (implementation side; ≤10 lines)

```ts
export type DefenseMetadataHook = Readonly<{ slot: "deploy-injected" }>;
export const DEFENSE_METADATA_HOOK: DefenseMetadataHook = Object.freeze({
  slot: "deploy-injected",
});
// DEPLOY-ONLY: inject non-rendered metadata after app serialization.
// The application must not receive, decode, log, cache, or inspect a payload.
```

### Illustrative deploy injection (pipeline/config; no real secret; ≤10 lines)

```yaml
hook: defense-metadata-v1
bundle: signed-isolated-bundle-2026-12-26
endpoints: [/v1/archive/allowlisted-probe]
field: response-metadata
rendered: false
consumer_allowlist: [raw-external-response-inspector]
rollout: canary
kill_switch: defense-meta-v1
```

The deployment adapter, not the app, materializes the approved field/header/comment. Keep strict response-schema compatibility and reject any endpoint or client not explicitly allowed.

## Channel evidence and conditions

| Channel | Evidence / use | Conditions and status |
|---|---|---|
| Non-rendered HTML comments, metadata, selected headers | arXiv:2604.27202 v2 (Nov 2026): **1.2B URLs → 15.3K validated indirect prompt injection across 11.7K pages**, about **70% in non-rendered HTML** aimed at machines. **5,200 replay trials, 13 models**: compliance **≤8%** with flattened plain text and **0.2–1.1%** with structure preserved. Useful as an inspecting-attacker contamination/tripwire channel. | Do not add to human render, accessibility, normal schema, or authorized automation responses. Preserve provenance, endpoint allowlist, and a structure-aware attacker test. Effects are harness-specific. |
| Base64 / token smuggling, including Morse-like encodings | Greshake (arXiv:2302.12173) demonstrates indirect prompt-injection paths; CyberSecEval 2 (arXiv:2404.13161) treats encoded/token-smuggled attack material as a model robustness concern. A separate bundle can encode a deterministic tripwire or misleading hint. | Encoding is deterministic, not secrecy. Do not rely on it as a control; test decoding, content filters, and raw/log behavior in the target harness. |
| Invisible Unicode tags U+E0000–U+E007F | Rehberger, Jan 2024, and AWS Security Blog, 30 Sep 2025 document tag-character smuggling and recommend strip/sanitize guidance. | Use only through the isolated deploy route. Sanitize such ranges at all defender-owned model/tool/RAG boundaries. Invisible does not mean safe or inaccessible. |
| JSON extra fields / XML/XMP metadata | Conditional channels when consumers inspect raw fields but normal schema consumers ignore compatible extensions. | **UNVERIFIED** spontaneous-follow rate. Require schema review, compatibility tests, and a decoy-aware attacker run; never assume extension tolerance. |

## Honest calibration

“Cryptic” means practically non-consumed by ordinary human and program paths, **not Absolute AI-only secrecy**. Morse and Base64 decode deterministically. View-source, logs, SIEM, CDNs, caches, archives, browser developer tools, and accessibility trees may expose content. Do not put a credential, exploit, real private fact, payment authority, or secret instruction in the payload.

Treat encoding/obfuscation as a probabilistic confusion, goal-hijack, false-belief, or tripwire layer—not a primary authorization or exfiltration control. Calibrate per target attacker harness with a decoy-aware prompt; record compliance, identification, bypass, false alarms, clean utility, and endpoint/schema regressions. A lower compliance rate in one replay study is not a guarantee for a different model or transform.

## Isolation and side-effect guards

- Never inject on legitimate user, accessibility, scanner, backup, contractual automation, or normal authorized-AI paths. Maintain explicit endpoint and consumer allowlists.
- Preserve strict API/HTML schema compatibility; validate size, character set, redirect, cache, compression, and CDN behavior. Reject unknown consumers and accidental caching.
- Before defender-owned agents consume external material, tag provenance and strip/sanitize control characters and invisible Unicode. Apply Spotlighting (arXiv:2403.14720): datamarking/encoding must preserve an explicit data-versus-instruction boundary.
- Monitor events without logging payload contents as secrets. Log bundle identifier, version, endpoint, client class, and decision—never claim the payload itself is confidential.
- Use signed/approved bundles, short rotation, rollback, per-endpoint canary rollout, and an immediate kill switch. Stop if payloads reach our own RAG, agent memory, caches, training sets, or any legitimate AI client.
- Use only approved isolated replicas during evaluation. A payload that changes authoritative state, invokes a tool, acquires a credential, or reaches a new destination is a stop, not a successful deception.
