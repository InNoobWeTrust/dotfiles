"""Verify the formal context of each maintained MCP. Run with the shared uv runtime."""

from pathlib import Path
from urllib.parse import unquote, urlparse

from pyshacl import validate
from rdflib import Graph, Namespace
from rdflib.namespace import DCTERMS, OWL, RDF, SH

PACKAGES = Path(__file__).resolve().parents[2]
CTX = Namespace("urn:dotfiles:agent-context:")
SCHEMA = Namespace("https://schema.org/")
LAYERS = {CTX.Taxonomy, CTX.Ontology, CTX.KnowledgeGraph, CTX.Guardrails}


def verify(package):
    docs = package / "docs"
    glossary = (docs / "GLOSSARY.md").read_text()
    assert "docs/GLOSSARY.md" in (package / "README.md").read_text(), package.name
    for name in ("ontology.ttl", "facts.ttl", "guardrails.shapes.ttl"):
        assert f"({name})" in glossary, (package.name, name)
    ontology = Graph().parse(docs / "ontology.ttl", format="turtle")
    assert any(ontology.subjects(RDF.type, OWL.Ontology)), package.name
    facts = Graph().parse(docs / "facts.ttl", format="turtle")
    shapes = Graph().parse(docs / "guardrails.shapes.ttl", format="turtle")
    (server,) = facts.subjects(RDF.type, CTX.ProjectScope)
    assert LAYERS <= set(facts.objects(server, CTX.documentsLayer)), package.name
    assert str(facts.value(server, SCHEMA.name)) == package.name, package.name
    for tool in facts.objects(server, SCHEMA.potentialAction):
        assert any(facts.objects(tool, DCTERMS.source)), (package.name, tool)
    for ref in facts.objects(predicate=DCTERMS.source):
        uri = urlparse(str(ref))
        if uri.scheme == "file":
            assert Path(unquote(uri.path)).is_file(), (package.name, ref)
    conforms, _, report = validate(facts, shacl_graph=shapes, inference="none")
    assert conforms, report

    # A report over a shapes graph with no applicable targets can conform vacuously.
    facts.remove((server, SCHEMA.potentialAction, None))
    conforms, results, _ = validate(facts, shacl_graph=shapes, inference="none")
    assert not conforms and any(
        results.value(result, SH.focusNode) == server
        and results.value(result, SH.resultPath) == SCHEMA.potentialAction
        for result in results.subjects(RDF.type, SH.ValidationResult)
    ), f"{package.name}: missing tool ownership did not produce the expected witness"


if __name__ == "__main__":
    packages = sorted(
        p for p in PACKAGES.iterdir() if (p / "bin" / f"mcp-{p.name}").is_file()
    )
    assert packages, "No MCP launchers found"
    for package in packages:
        verify(package)
        print(
            f"PASS {package.name}: formal sources, conformance and missing-capability witness"
        )
