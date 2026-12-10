---
kind: worked-example
source: Synthetic refund boundary described in this note
revision: refund-example-1
owner_review: proposed
---

# Capture and replay a formal claim

Use this when the next agent needs to check a relationship, retrieve an exact assertion or replay a constraint. Ordinary preferences and coordination notes can stay in their existing Markdown format.

**Capture.** The receiving agent writes the interpretation in the authorized scope. For a project requirement, open that project's glossary, ontology, facts and guardrails in its own `docs/`. Reuse the vocabulary and stable identifiers. Put a new assertion or rule in its owning native file, or in an explicitly named block in a scoped Markdown note. The entry records the user's source or evidence, the source revision, the proposed or accepted status, and the inputs, environment and inference mode for replay. Only the owner can approve a material interpretation. Keep private context in its private scope and link to an existing formal source when it already owns the assertion.

**Recall.** Resolve the same project directory or identified memory scope. Open the entry and check the reviewed revision and status. With the remote-memory MCP, use `sparql_query` for a question and `shacl_validate` for a constraint. Pass the target, `file`, `dataFiles` and `inference` on each call. Name each native file or `note.md#block-id` explicitly. A Markdown block uses a `turtle` or `sparql` fence whose first content line is `# id: block-id`. IDs must identify one block in the document. Its containing file supplies the base for relative IRIs. A lexical search can locate a note. Open the selected source before relying on a hit. A missing match leaves a claim open on incomplete data. For SHACL, check that the intended record is a target.

When this MCP is unavailable, use an authorized equivalent that can replay the same formal sources, selection and inference in the stated environment. Report which check is unverified if the processor or the selected inputs are unavailable.

## Worked example

This synthetic note records the proposed interpretation of “a refund of up to 1,000 is allowed.” Its source is this example and its revision is `refund-example-1`. The reviewer can distinguish an inclusive limit by testing exactly 1,000 and the next integer.

```turtle
# id: refund-limit
@prefix shop: <urn:shop:> .
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
shop:RefundLimit a sh:NodeShape ;
    sh:targetNode shop:refund ;
    sh:property [ sh:path shop:amount ; sh:minCount 1 ; sh:datatype xsd:integer ; sh:maxInclusive 1000 ] .
```

```turtle
# id: at-limit
<urn:shop:refund> <urn:shop:amount> 1000 .
```

```turtle
# id: over-limit
<urn:shop:refund> <urn:shop:amount> 1001 .
```

```sparql
# id: refund-amount
SELECT ?amount WHERE { <urn:shop:refund> <urn:shop:amount> ?amount }
```

Target the directory containing this note. Call `shacl_validate` with `file: "formal-capture.md#refund-limit"`, `dataFiles: ["formal-capture.md#at-limit"]` and `inference: "none"`. The expected result is conformance. Change the data selection to `formal-capture.md#over-limit` and the report should name `urn:shop:refund`, `urn:shop:amount` and `sh:MaxInclusiveConstraintComponent`. With that same data, use `sparql_query` and `file: "formal-capture.md#refund-amount"` to retrieve the typed integer 1001. The owner can now audit what the agent encoded.
