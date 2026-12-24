# Benchmarking Procedure

Detailed walkthrough for Phases 1–5 of `model-benchmarking`.

## Phase 1: Constraints & Workflow Classification

- **Primary agent focus:** Identify the highest-frequency agent (usually orchestrator) and permitted changes; prioritize stability when included. Do not alter built-in modes or primary model selection when excluded.
- **Quality floors:** Flag hard boundaries (e.g., implementation requires a frontier coding model).
- **Accessible plans:** Direct vendor subscriptions, bundles (e.g., Kilo), free tiers, or local offline models (Ollama).
- **Target mode:** Quality-first, balanced cost/quality, or cost-minimization.
- **Agent classes:**
  - *Orchestrator* (high freq, high criticality): strong reasoning, tool use, wide context, high uptime.
  - *Execution/Code Maker* (med freq, high criticality): task-specific implementation evidence and coding benchmarks.
  - *Support/Utility* (high volume, low criticality): fast, cheap, or free tiers.

## Phase 2: Catalog Research & Uptime Vetting

### Catalogs & drift monitors
- **General reasoning:** ArtificialAnalysis.ai, LMSYS Chatbot Arena (ELO).
- **Coding specifics:** SWE-bench Verified, SWE-bench Pro, Terminal Bench, HumanEval+, MBPP+ (keep distinct benchmarks separate).
- **Pricing:** OpenRouter, Together AI, Groq, DeepInfra, Fireworks.ai.
- **Post-launch drift:** BridgeBench Nerf Bench (30 models, power % since launch), Marginlab Degradation Tracker (daily SWE-bench-Pro CI bands), AI Stupid Level (24 models/6 providers, Page-Hinkley change-point detection, cost/correct result).
- **Subscription limits:** BridgeBench Usage Bench (% of day-one allowance retained; tracks 5-hour and weekly windows separately).

### Free-tier vetting
- Check current price, lifecycle, data-use policy, limits, and observed reliability. Free access does not establish uptime, privacy, or unattended suitability; report unmeasured reliability as unknown.
- Curated gateway listings prove inclusion, not service guarantees. Separate vendor claims from account-specific invocation evidence; no stress tests or paid probes without authorization.

### Model ID verification
- Check exact provider/model IDs and variants against the configured registry and current catalog. Registration does not prove auth, quota, reachability, or account access.
- Schema checks (e.g., `https://models.dev/model-schema.json#/$defs/Model`) validate metadata shape, not provider membership. Never invent versions or silently substitute a newer model.
- **Rolling family aliases:** Recent family-level evidence supports qualitative typical-family task fit without a pinned checkpoint, but keep individual benchmark identities in the evidence record; never present a checkpoint score as an alias average.

## Phase 3: Deep Per-Model Research

Record exact model/checkpoint, benchmark version, effort, harness, source date, and source type (vendor-reported, independent, family-level, locally measured). Never rank unlike benchmark versions as comparable; mark missing metrics unknown.

### Evidence beyond leaderboards
- Add firsthand accounts and checked local outcomes (record task, scope, harness/version, effort, what was verified). Separate operator experience from controlled measurement.
- Distinguish vendor claims, independent benchmarks, firsthand accounts, and summaries. Mark snippets as snippets; votes/copied reports are not independent confirmation.
- Retain contradictions and failures; explain task/context/harness/effort differences where supported. Local preference is conditional, not a portable winner.
- Store provenance, score sources, and limitations in an external maintainer evidence record (project/private storage), never inside the skill or caller-facing descriptions.

### Task-fit distinctions

| Task | Selection evidence and boundary |
|---|---|
| Architecture | Responsibility, data ownership, consumer contracts, trade-offs (not patch success alone). |
| Skeptical / quality review | Evidenced defects and disconfirming checks vs. false positives (not criticism volume). |
| Consequential implementation | Integration effects, compatibility, failure paths, verified behavior. |
| Documentation | Audience fit, source fidelity, no internal leakage; coding/multimodal scores ≠ writing skill. |
| Extraction / utility | Accurate bounded retrieval/comparison/transform; not architecture or whole-doc ownership. |

### Key metrics

| Metric | Focus | Meaning |
|---|---|---|
| **SWE-Pro** | Code Agent | Complex real-world GitHub issues. |
| **Terminal Bench** | CLI / Agentic | Tool calling, CLI execution, path traversal. |
| **GDPval-AA** | Orchestrator | Logical reasoning, data synthesis, planning. |
| **Nerf Bench Power %** | Stability | Launch-day power retained (score×0.6 + efficiency×0.2 + cost×0.2). 90–110% normal; <90% degraded; 2 consecutive out-of-range = change detected. |
| **Cost/Correct Fix** | Value | Total API spend ÷ passing repo tasks. |
| **Usage Bench %** | Plan value | Day-one allowance retained (5h and weekly tracked independently). |

### Specialization screening signals
- **Agentic:** strong SWE-Pro, Terminal Bench, tool-use recall.
- **Reasoning/Context:** 128K+ window, needle-in-haystack recall, high GDPval-AA.
- **Fast iteration:** high tok/s, low TTFT.
- **Stability:** Nerf Bench 90–110%, Marginlab CI in-band, no open drift alerts.

## Phase 4: Scenario Analysis & Bundled Economics

Evaluate complete portfolios across:
- **Access options:** Bundled plans (fixed value, caps, rolling windows), direct subscriptions (single vendor, strict rate limits), pay-as-you-go (elastic, variable), local/Ollama (zero marginal token cost, hardware-sensitive, private).
- **Scenarios:** Bundle-only; Hybrid (primary on bundle/subscription, sub-tasks on cheap endpoints); Large delegated workloads (free routes only within authorized limits and supported quality/reliability; never expand concurrency just to exploit a tier).

## Phase 5: Caller-Facing Descriptions

- State task fit, scope, and when to choose another route compactly. Preserve permission/read-only boundaries.
- Callers must route from the description alone: no score dumps, versions, provenance, reading assignments, checkpoint residue, or plan commentary.
- Do not imply model-level scores measure a configured effort variant or rolling alias. Translate uncertainty into an actionable boundary only when it affects allocation.
- Example: "Use for bounded implementation against settled interfaces and source-faithful edits for a specified reader. Reserve architecture ownership and final document approval for separately qualified review."
