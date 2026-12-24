# Portability and Reader Contract

Apply to every reusable skill's description, body, references, scripts, assets, and routing pointers. Self-contained means usable with its explicit resources, not one giant file.

## Before Drafting

Identify the reader, the action/decision enabled, and accessible resources (mental check suffices for small edits):

- **Define the capability:** State inputs, workflow, outputs, authority, verification, and unavailable-capability behavior. Assume no inherited chat, repo context, or worker tooling.
- **Discover the interface:** Native tool, configured integration, or authorized existing interface—inspect the actual contract; never invent tool names, schemas, or install paths.
- **Keep scope honest:** Product-specific skills declare product requirements explicitly; never silently narrow a generic workflow to the author's provider, account, or harness.
- **Separate deployment:** Server names, account routes, credentials, host paths, and payloads belong in scoped integration/config docs, not inside a generic skill's `references/`.
- **Preserve safety:** Discovery never authorizes installs, reconfiguration, escalation, disclosure, or worker launches. On missing capability, state the limitation and keep workflow stops.

## Capability Handoffs, Not Sibling Dependencies

A reusable skill is distributed as one directory; sibling skill names, paths, or installations are not operational contracts. Describe cross-domain work by **capability, inputs, required output/evidence, authority, and absent-capability behavior**—never replace a named method with vague "use a suitable capability" prose that drops gates.

- Keep essential steps, schemas, and stops inside this bundle or state an actionable required-input contract.
- Resolve all links, scripts, templates, and catalogs from the loaded skill root; scan CSV fields, templates, and code examples for bare pack-doc paths or named governance rules.
- Concrete skill identities belong only in installation/discovery indexes, composition maps, and pack-selection manifests (not operational routing tables inside a skill).
- Own identity, self-links, upstream citations, and genuine scoped products/APIs may remain named.

## Verification Table

| Scenario | Expected behavior |
|---|---|
| Native capability exists | Use its documented interface without extra integration |
| Authorized integration exists | Use its actual contract without assuming that schema elsewhere |
| Capability absent | Report limitation; stop or use permitted judgment—never install |
| No author chat | Inputs, terms, constraints, and explicit resources suffice |
| Tool needs absolute runtime path | Resolve at invocation; keep published links/examples portable |
| Bundle copied alone | All required resources resolve; no sibling/pack-doc/host prerequisite |
| Sibling renamed | Zero operational edits needed inside this bundle |

Check descriptions (selection only: capability, trigger, key constraints; no investigation residue or account history). Verify links exist, test a copy outside the pack, and confirm walkthroughs are reported separately from executed behavior.

## Searchable Choice Catalogs

Store comparative selections (tools, libraries, patterns) in a lightweight structured CSV under `assets/` (scripts in `scripts/`, explanatory prose in `references/`). Reuse existing catalogs and schemas before creating new ones.

- **Model & route:** Stable IDs plus capability, use conditions, alternatives, limitations, and sources. Link the catalog from `SKILL.md` with its explicit resolution root—never duplicate the comparison matrix in Markdown.
- **Search by need:** Query required capabilities, inspect exclusions/constraints, return bounded rows with locators (top score ≠ approval).
- **Use available tools:** Prefer BM25 or SQL-over-CSV (`sqlite3`, `duckdb`, Nushell, existing CLI, or configured MCP). Keep indexes temporary and source CSVs unchanged; never install deps or upload catalogs. Without search, use bounded header/ID lookup—not a full CSV dump.
- **Verify:** Test CSV parsing, representative capability queries, and no-search fallback; distinguish executed retrieval from walkthroughs.
