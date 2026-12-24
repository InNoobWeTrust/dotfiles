---
name: formal-verification
description: "Extract one costly invariant, escalate proof rungs, run contract-first proof loops, and gate checker reports. Not for unsettled intent or trivial tests."
metadata:
  lifecycle: "Stage 1: Prototype (1-2 uses)"
  created: "2026-12-20"
  review-after: "After 1–2 real proof attempts or the next quarterly skill audit."
  aci-review: "Trigger/exclusions, rung rules, proof loop, checker gates, and five-part handback explicit; no checker executed during authoring."
---

# Formal Verification

Use when required behavior is settled but failure modes are hard to enumerate. Owns method; product intent, policy, and approvals stay with their owners. Missing checker → `UNVERIFIED` (never install, fetch, or reconfigure to force a pass).

## 1. Formalize or skip

Formalize **only** if behavior is established by an owner/accepted source, failure modes are hard to enumerate, and failure is costly. **Skip** for unsettled intent (ask owner), trivial properties/cheaper rungs, or issues outside model reach (enforce access boundaries directly). Extract **one** invariant + permitted exception + bad sequence first: [invariant-extraction.md](references/invariant-extraction.md).

## 2. Escalate one rung at a time

Never skip rungs; advance only on a stated coverage gap ([escalation-ladder.md](references/escalation-ladder.md)):

1. Graph checks (SHACL, SPARQL)
2. Types, tests, property tests
3. Bounded model checking / exploration (Kani, Alloy, Bombadil—random ≠ proof)
4. Deductive contracts (Verus, SPARK, Dafny, Creusot, F*)
5. Temporal model checking (TLA+/TLC, Apalache, SPIN)
6. Kernel-checked proofs (Lean, Rocq, Agda, Iris/VST)

## 3. Proof loop

Contract/invariant/termination measure **before** edits. Quote goal/lemma names verbatim; verify every edit. Triage: true → close with cited facts; false → strengthen invariant or callee `ensures` (callers see contracts, not bodies); unresolved → inspect goal state/counterexample. Partial/draft/filtered/incomplete runs or bare exit 0 ≠ done. See [proof-loop-and-handback.md](references/proof-loop-and-handback.md).

## 4. Gate checker & report

Never trust bare exit codes ([checker-gates.md](references/checker-gates.md)):
- **Traps:** SPARK needs `--checks-as-errors=on`; Lean exits 0 with `sorry`; Alloy & SPIN `pan` exits unreliable (parse receipt / `errors: 0` + complete search); TLC via CLI only (never MCP), SANY first, verify v1.8.0 SHA-256, non-zero exit ≠ pass (10–14 violations; 75–77, 150–153, 255 errors); Kani `VERIFICATION:- SUCCESSFUL` + justified unwind; AnTT `--allow-holes` ≠ proved; Bombadil = random testing.
- **Non-vacuity:** break body/input → confirm *intended* refusal → restore & pass.
- **Escape audit:** scan `assume`/`admit`/`axiom`/`sorry`/`trusted`/permissive flags; unapproved hits leave goals open.
- **Freshness & honest stopping:** tie to spec/code/env/version/flags/bounds; quote open goals verbatim; missing checker → `UNVERIFIED`.

## 5. Five-part handback

(1) Property + source/exception · (2) old-design counterexample · (3) proposed-design pass + non-vacuity · (4) model-to-code assumptions/escapes/auth · (5) verbatim checker report excerpt — plus freshness inputs, open goals, and `UNVERIFIED` checks ([proof-loop-and-handback.md](references/proof-loop-and-handback.md)).
