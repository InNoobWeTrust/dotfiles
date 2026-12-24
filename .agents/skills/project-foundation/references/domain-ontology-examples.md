# Formal Domain Ontology Examples

Worked examples for [domain-ontology.md](domain-ontology.md) using the synthetic fixtures in [`assets/domain-ontology/`](../assets/domain-ontology/).

## Prepare a rule for owner's audit

Example: owner first says *"Refunds can be up to 1000"*, then corrects to *"I meant below 1000"* (keep ID `RF-1`). Draft edit on `shop:RefundShape` changes `shop:amount` from `sh:maxInclusive 1000` to `sh:maxExclusive 1000`; keep the accepted shape unchanged until approved.

In a disposable copy of [`assets/domain-ontology/`](../assets/domain-ontology/):

```sh
sed 's/shop:amount 50/shop:amount 1000/' facts.ttl > at-limit.ttl
sed 's/sh:maxInclusive 1000/sh:maxExclusive 1000/' refund.shapes.ttl > refund-r2.shapes.ttl
uvx pyshacl -s refund.shapes.ttl -i none -f human at-limit.ttl      # exit 0 (conforms)
uvx pyshacl -s refund-r2.shapes.ttl -i none -f human at-limit.ttl   # exit 1 (sh:MaxExclusiveConstraintComponent)
```

999 passes both; 1001 fails both. Ask *"Should exactly 1000 be refused?"* and record the owner's decision against the candidate revision.

## Check an inference (RDFS / OWL 2 RL)

Run from [`assets/domain-ontology/`](../assets/domain-ontology/):

```python
from pathlib import Path
from owlrl import DeductiveClosure, RDFS_Semantics
from rdflib import Graph

facts = Graph().parse("facts.ttl", format="turtle")
query = Path("anna-is-person.rq").read_text(encoding="utf-8")
print("Asserted:", facts.query(query).askAnswer)  # False

inferred = facts + Graph().parse("ontology.ttl", format="turtle")
DeductiveClosure(RDFS_Semantics).expand(inferred)
print("With RDFS:", inferred.query(query).askAnswer)  # True
```

`shop:placed` domain makes Anna a `shop:Customer`, subclass axiom entails `shop:Person`. A false `ASK` means no matching solution in the graph—claim a real-world negative only with explicit negative evidence or a complete source. Use OWL 2 RL when inverse properties etc. require it and record the profile.

## Validate a submitted record (pySHACL)

```sh
uvx pyshacl -s refund.shapes.ttl -i none -f turtle facts.ttl            # exit 0, sh:conforms true
uvx pyshacl -s refund.shapes.ttl -i none -f turtle invalid-refunds.ttl  # exit 1, 2 violations on shop:amount
```

In [invalid-refunds.ttl](../assets/domain-ontology/invalid-refunds.ttl): `shop:overLimit` (`sh:MaxInclusiveConstraintComponent`) and `shop:missingAmount` (`sh:MinCountConstraintComponent`). Confirm intended records are targeted (zero-target reports conform silently). Check caller authority separately; unavailable validator = `UNVERIFIED`.

## Beyond graph checks

SHACL and SPARQL are rung 1 of verification (modeled facts/constraints). For behavior across executions, escalate to formal verification (model checking / contracts / proof assistants).

Refs: [workshop notebook](https://github.com/frankc/compass_ai/blob/fc3cc4eabcfd576188fd148dc06251296486b98a/guardrails_SOLUTION.ipynb) · [RDF Schema](https://www.w3.org/TR/rdf-schema/) · [SHACL Core](https://www.w3.org/TR/shacl/) · [SPARQL ASK](https://www.w3.org/TR/sparql11-query/#ask) · [pySHACL CLI](https://github.com/RDFLib/pySHACL#command-line-use).
