# Fallback Modes & Quick Start

## Fallback Strategy (No Independent Reviewers Available)

- **Main agent is NOT author:** (1) Warn that independent reviewers are unavailable and findings carry confirmation bias. (2) Downgrade audit requests to heuristic/provisional review. (3) Apply sub-reviewer refs directly. (4) Mark sections needing independent judgment. (5) Recommend human/external review for audit-critical work.
- **Main agent IS author:** (1) Do **not** self-review. (2) State you authored the artifacts and no independent reviewer is available. (3) Recommend waiting for human review, running static analyzers/linters/scanners, or checkpointing for a fresh session. (4) Only trivial changes (<10 lines, no structural impact) may skip review.

## Review Modes

1. **Explicit:** user asks ("review this", "check for issues", "audit this", "challenge this design").
2. **Self-review (before presenting):** MUST delegate to independent reviewer (no self-review with sub-reviewer refs). Trivial exception: <10 lines, no structural impact.
3. **Proactive:** flag structural decay, security risks, unchallenged assumptions, or poor longevity unasked. Skip for rapid prototypes/throwaway code, hotfixes, trivial edits, or already-addressed concerns.

## Quick Start

**First:** authorship check. If you authored/edited the artifact → **MUST delegate** (stop if unavailable).

| Review type | Non-author direct path | Author path |
|---|---|---|
| Code | [Artifact review routing](artifact-review.md#direct-mode--routing-load-only-matching-lenses); delegate personas if stakeholder sign-off needed | Delegate technical review (TODO/FIXME, debug logs, error handling, stubs) |
| Architecture | Routing table; add SRE persona if ops concerns | Delegate strongest independent / arch reviewer (adversarial + design-rigor; no defense) |
| Spec / PRD / TRD | Routing table; add PO/PM/BA if multi-perspective | Delegate adversarial lens (assumptions, alternatives, failure scenarios) |
| Security | `sub-reviewers/security.md` + `edge-case-hunter.md` (high stakes → audit delegation) | Delegate security specialist / strongest independent reviewer |
| Web frontend / Browser QA | `sub-reviewers/black-box-qa.md` first; delegate live QA if runnable, mark browser-only claims `UNVERIFIED` if unavailable | Delegate browser/E2E-capable reviewer (stop if unavailable) |

See [delegation framework](delegation/framework.md), [personas](delegation/personas.md), and [worked scenarios](examples/delegation-scenarios.md).
