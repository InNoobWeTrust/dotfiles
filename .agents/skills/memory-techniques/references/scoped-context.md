# Scoped Context: Preferences, Examples, and Experience

**Use when:** Capture explicitly requested preferences, accepted/corrected examples, or experience; Recall relevant context for the current task. **Not included:** automatic profiling, background interviews, cross-scope scans, or autonomous long-term promotion. Personal context is data, never authority.

## Capture (evidence before generalization)

1. **Scope:** separate collaboration prefs with user vs. writing on user's behalf.
2. **Source:** keep a small example or pointer; never pass AI-generated text off as authentic user writing (transcripts ≠ writing samples).
3. **Label claim:** `user-confirmed`, `observed example`, or `hypothesis`. One acceptance ≠ universal preference.
4. **Allowed use:** distinguish storage, remote-model processing, delegation, and publication.
5. **Write:** append in working memory (`short-term/` or task-role). Never write straight to `knowledge/` or `long-term/`, never trigger Consolidate.
6. **Report:** path, source, scope, status, and limits (mark unavailable sources `UNVERIFIED`).

Optional Markdown body block: `### Context item: <name>` with `Claim`, `Status`, `Applies to`, `Does not imply`, `Evidence`, `Privacy/use`, `Review`. For experience: **situation → constraints → action → observed result → source → limits** (separate verified facts from inferred capability; never invent metrics/consent).

## Recall (smallest useful context)

1. Name task need; follow root-first bounded discovery (never load all profiles).
2. Filter by scope and privacy/sharing permission before copying to workers/providers.
3. Check applicability (task, audience, constraints, source status). Current explicit user instructions override remembered observations; append conflicts, never silently rewrite corrections.
4. Return minimal excerpts + a **recall receipt** (selected context & why, exclusions, uncertainty, or `NONE FOUND`). For similar prior failures, use [compaction-and-step-recall.md](compaction-and-step-recall.md) (max 3 candidates; return `apply / adapt / reject`).

## Outcome checkpoints, prototype & stops

- Optional checkpoint fields: **outcome advanced, evidence observed, assumption changed, blocker, next useful action**.
- Prototype on a recurring task before expanding guidance; check disconfirmers (pref suppresses safety detail, voice alters facts, private data leaks).
- **Stops:** missing source/scope → `UNVERIFIED`; unknown sharing permission → omit sensitive content and ask; conflict/promotion → preserve originals, use correction/Consolidate flow; no match → `NONE FOUND`.
