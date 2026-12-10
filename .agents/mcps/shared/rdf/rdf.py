"""Parse workspace RDF syntax and evaluate graph checks over captured source text.

The syntax command may read its single file. Graph commands accept only stdin,
with the containing document's base URI and a diagnostic label for each operand.
"""

import json
import os
import sys
import sysconfig
from functools import partial
from itertools import islice
from pathlib import Path

try:
    import rdflib
    from pyparsing import ParseBaseException
    from rdflib import BNode, Dataset, Graph
    from rdflib.exceptions import ParserError
    from rdflib.namespace import OWL, RDF, SH
    from rdflib.plugins.parsers.notation3 import BadSyntax, RDFSink, SinkParser
    from rdflib.plugins.sparql import algebra, parser
    from rdflib.plugins.sparql.parserutils import CompValue
    from rdflib.plugins.sparql.processor import SPARQLProcessor, SPARQLResult
    from rdflib.plugins.sparql.results.jsonresults import (
        JSONResultSerializer,
        termToJSON,
    )
except ImportError as error:
    print(f"RDF runtime unavailable: {error}", file=sys.stderr)
    sys.exit(3)


LIMIT = 100
QUERY_EXTENSIONS = {".rq", ".sparql"}
INFERENCE_MODES = {"none", "rdfs", "owlrl", "both"}


def restrict_io(inputs):
    """Allow the named inputs and lazy Python imports from the isolated runtime."""
    paths = sysconfig.get_paths()
    runtime = {
        Path(paths[key]).resolve()
        for key in ("stdlib", "platstdlib", "purelib", "platlib")
    }
    # uv can attach its cached packages through a separate site-packages directory.
    if sys.flags.isolated:
        runtime.update(
            directory.resolve()
            for entry in sys.path
            if (directory := Path(entry)).is_absolute()
            and directory.name == "site-packages"
        )
    writes = os.O_WRONLY | os.O_RDWR | os.O_CREAT | os.O_TRUNC | os.O_APPEND

    def guard(event, args):
        if event.startswith("socket.") or event in {
            "urllib.Request",
            "subprocess.Popen",
            "os.system",
        }:
            raise PermissionError(
                "External requests and processes are disabled for RDF checks"
            )
        if event != "open":
            return
        name, _, flags = args
        if not isinstance(name, (str, bytes)) or flags & writes:
            raise PermissionError("RDF checks permit only read-only input")
        source = Path(os.fsdecode(name)).resolve()
        package_metadata = source.name == "METADATA" and source.parent.name.endswith(
            ".dist-info"
        )
        if source in inputs or (
            (source.suffix in {".py", ".pyc"} or package_metadata)
            and any(source.is_relative_to(directory) for directory in runtime)
        ):
            return
        raise PermissionError(
            "Reading files outside the explicit RDF inputs is disabled"
        )

    sys.addaudithook(guard)


def brief(message):
    return " ".join(str(message)[:500].split())


class DocumentError(ValueError):
    def __init__(self, label, source, offset, message):
        before = source[:offset]
        line = before.count("\n") + 1
        column = len(before.rpartition("\n")[-1].encode("utf-16-le")) // 2 + 1
        message = brief(message) or "Invalid syntax"
        self.finding = {"line": line, "column": column, "message": message}
        super().__init__(f"{label}:{line}:{column}: {message}")


def sparql_source_offset(source, offset):
    # RDFLib replaces each Unicode escape with one code point before parsing.
    # Map the failing token (or EOF) back to the original editor document.
    for escape in parser.expandUnicodeEscapes_re.finditer(source):
        if escape.start() >= offset:
            break
        offset += escape.end() - escape.start() - 1
    return offset


class TurtleReader(SinkParser):
    """Validate the IRI tokens recognized by RDFLib's Turtle grammar."""

    def uri_ref2(self, source, offset, terms):
        start = self.skipSpace(source, offset)
        if start < 0:
            return -1
        end = super().uri_ref2(source, start, terms)
        # Turtle's reader accepts spaces and controls inside angle brackets.
        # Its decoded IRI must satisfy the IRIREF terminal shared with SPARQL.
        if (
            end > start
            and source[start] == "<"
            and not parser.IRIREF.matches(f"<{terms[-1]}>")
        ):
            self.BadSyntax(source, start, "Invalid character in Turtle IRI reference")
        return end


def parse_document(text, base, label, *, query=False, graph=None):
    source = text.removeprefix("\ufeff").replace("\r\n", "\n").replace("\r", "\n")
    try:
        if query:
            # Python offsets and LSP columns can now be taken from the actual tabs.
            parser.Query.parse_with_tabs()
            return parser.parseQuery(source)
        if graph is None:
            graph = Graph()
        reader = TurtleReader(RDFSink(graph), baseURI=base, turtle=True)
        reader.loadBuf(source)
        for prefix, namespace in reader._bindings.items():
            graph.bind(prefix, namespace)
        return graph
    except BadSyntax as error:
        # RDFLib's Turtle parser stores a code-point offset, with -1 for EOF.
        offset = error._i if error._i >= 0 else len(source)
        raise DocumentError(label, source, offset, error._why) from error
    except ParseBaseException as error:
        offset = sparql_source_offset(source, error.loc)
        raise DocumentError(label, source, offset, error.msg) from error
    except (ParserError, SyntaxError, AssertionError, IndexError, ValueError) as error:
        if isinstance(error, AssertionError) and str(error).startswith(
            "Quote expected"
        ):
            raise DocumentError(
                label, source, len(source), "Unterminated string literal"
            ) from error
        # Some malformed Turtle tokens have a reason but no position from RDFLib.
        raise DocumentError(label, source, 0, str(error)) from error


def local_query_node(node):
    if not isinstance(node, CompValue):
        return
    if node.name == "DatasetClause":
        raise ValueError(
            "SPARQL FROM and FROM NAMED are disabled; supply all dataFiles explicitly"
        )
    if node.name == "ServiceGraphPattern":
        raise ValueError("SPARQL SERVICE is disabled for local graph queries")


def prepare_local_query(parsed, base):
    # Inspect the parser tree before translation, which can fold nested patterns.
    form = parsed[1]
    algebra.traverse(form, visitPre=local_query_node)
    if form.name == "ConstructQuery" and form.template is None:
        # RDFLib marks the CONSTRUCT WHERE shorthand with this named grammar
        # production. Supply its template before ORDER/LIMIT wrap the algebra.
        if form.where is None:
            form["where"] = CompValue("GroupGraphPatternSub")
        elif form.where.name == "FakeGroupGraphPatten":
            form["template"] = form.where.part[0].triples
    if form.name == "DescribeQuery" and form.var is None:
        # RDFLib 7.x translates DESCRIBE * as set(None). Its SELECT * translation
        # already computes the projected variables, including nested subqueries.
        if form.where is None:
            form["var"] = []
        else:
            form.name = "SelectQuery"
            form["modifier"] = "DISTINCT"
            query = algebra.translateQuery(parsed, base=base)
            query.algebra.name = "DescribeQuery"
            return query
    return algebra.translateQuery(parsed, base=base)


def run_query(query, dataset, mode):
    if mode != "none":
        from owlrl import DeductiveClosure, OWLRL_Semantics, RDFS_Semantics
        from owlrl.CombinedClosure import RDFS_OWLRL_Semantics

        rules = {
            "rdfs": RDFS_Semantics,
            "owlrl": OWLRL_Semantics,
            "both": RDFS_OWLRL_Semantics,
        }
        DeductiveClosure(rules[mode]).expand(dataset.default_graph)
    if query.algebra.name == "ConstructQuery" and not query.algebra.template:
        # An explicitly empty CONSTRUCT template always yields an empty graph.
        return {"type": "CONSTRUCT", "triples": [], "truncated": False}
    # The processor's binding iterator includes the empty solution mapping ({}).
    result = SPARQLProcessor(dataset).query(query)
    form = result["type_"]
    if form == "ASK":
        return {"type": form, "boolean": result["askAnswer"]}
    encode_term = partial(termToJSON, JSONResultSerializer(SPARQLResult(result)))
    if form == "SELECT":
        sample = list(islice(result["bindings"], LIMIT + 1))
        rows = [
            {str(var): encode_term(term) for var, term in binding.items()}
            for binding in sample[:LIMIT]
        ]
        return {
            "type": form,
            "variables": list(result["vars_"]),
            "rows": rows,
            "truncated": len(sample) > LIMIT,
        }
    sample = list(islice(result["graph"], LIMIT + 1))
    triples = [
        {
            "subject": encode_term(s),
            "predicate": encode_term(p),
            "object": encode_term(o),
        }
        for s, p, o in sample[:LIMIT]
    ]
    return {"type": form, "triples": triples, "truncated": len(sample) > LIMIT}


def require_core_shapes(shapes):
    from pyshacl.constraints import CONSTRAINT_PARAMETERS_MAP

    parameters = {
        term
        for term, component in CONSTRAINT_PARAMETERS_MAP.items()
        if component.__module__.startswith("pyshacl.constraints.core.")
    }
    parameters.update(
        {
            SH.alternativePath,
            SH.deactivated,
            SH.defaultValue,
            SH.description,
            SH.flags,
            SH.group,
            SH.inversePath,
            SH.message,
            SH.name,
            SH.oneOrMorePath,
            SH.order,
            SH.path,
            SH.severity,
            SH.targetClass,
            SH.targetNode,
            SH.targetObjectsOf,
            SH.targetSubjectsOf,
            SH.zeroOrMorePath,
            SH.zeroOrOnePath,
        }
    )
    types = {
        SH.Shape,
        SH.NodeShape,
        SH.PropertyShape,
        SH.PropertyGroup,
        SH.Severity,
        SH.NodeKind,
        SH.ValidationReport,
        SH.ValidationResult,
        SH.AbstractResult,
    }
    for _, predicate, obj in shapes:
        if predicate == OWL.imports:
            raise ValueError(
                "owl:imports is disabled in SHACL shapes; supply graphs explicitly"
            )
        if str(predicate).startswith(str(SH)) and predicate not in parameters:
            raise ValueError(
                f"SHACL Core does not support this shape property: {predicate}"
            )
        if predicate == RDF.type and str(obj).startswith(str(SH)) and obj not in types:
            raise ValueError(f"SHACL Core does not support this shape type: {obj}")


def result_fields(report, result):
    from rdflib.extras.shacl import parse_shacl_path

    properties = {
        "focusNode": SH.focusNode,
        "path": SH.resultPath,
        "component": SH.sourceConstraintComponent,
        "sourceShape": SH.sourceShape,
        "severity": SH.resultSeverity,
        "value": SH.value,
    }
    fields = {}
    for name, predicate in properties.items():
        term = report.value(result, predicate)
        if isinstance(term, BNode):
            fields[name] = (
                parse_shacl_path(report, term).n3() if name == "path" else term.n3()
            )
        else:
            fields[name] = str(term) if term is not None else None
    message = report.value(result, SH.resultMessage)
    fields["message"] = brief(message) if message is not None else None
    return fields


def validate_shapes(shapes, data, mode):
    from pyshacl import validate
    from pyshacl.errors import ValidationFailure

    conforms, report, _ = validate(
        data,
        shacl_graph=shapes,
        inference=mode,
        advanced=False,
        js=False,
        do_owl_imports=False,
    )
    if isinstance(report, ValidationFailure):
        raise report
    report_node = report.value(predicate=RDF.type, object=SH.ValidationReport)
    results = []
    total = 0
    for result in report.objects(report_node, SH.result):
        total += 1
        if total <= LIMIT:
            results.append(result_fields(report, result))
    return {
        "conforms": conforms,
        "results": results,
        "totalResults": total,
        "truncated": total > LIMIT,
    }


def parse_syntax_file(path):
    try:
        text = path.read_text(encoding="utf-8")
    except UnicodeDecodeError as error:
        before = (
            error.object[: error.start]
            .decode("utf-8-sig")
            .replace("\r\n", "\n")
            .replace("\r", "\n")
        )
        raise DocumentError(path.name, before, len(before), "Invalid UTF-8") from error
    parse_document(
        text, path.as_uri(), path.name, query=path.suffix.lower() in QUERY_EXTENSIONS
    )


def main(args):
    if len(args) != 2:
        raise ValueError("Expected syntax FILE or query|validate INFERENCE")
    operation, operand = args
    if operation == "syntax":
        path = Path(operand)
        extensions = QUERY_EXTENSIONS | {".ttl"}
        if not path.is_absolute() or path.suffix.lower() not in extensions:
            raise ValueError("Expected an absolute Turtle or SPARQL file path")
        restrict_io({path})
        try:
            parse_syntax_file(path)
        except DocumentError as error:
            print(json.dumps([error.finding]))
            return 1
        print("[]")
        return 0
    if operation not in {"query", "validate"} or operand not in INFERENCE_MODES:
        raise ValueError("Expected query|validate none|rdfs|owlrl|both")
    restrict_io(set())
    sources = json.load(sys.stdin.buffer)
    file = sources["file"]
    document = parse_document(**file, query=operation == "query")
    if operation == "query":
        document = prepare_local_query(document, file["base"])
    else:
        require_core_shapes(document)
    dataset = Dataset()
    for source in sources["dataFiles"]:
        parse_document(**source, graph=dataset.default_graph)
    if operation == "query":
        output = run_query(document, dataset, operand)
    else:
        output = validate_shapes(document, dataset.default_graph, operand)
    print(json.dumps(output))
    return 0


if __name__ == "__main__":
    rdflib.NORMALIZE_LITERALS = False
    try:
        sys.exit(main(sys.argv[1:]))
    except ImportError as error:
        print(f"RDF runtime unavailable: {error}", file=sys.stderr)
        sys.exit(3)
    except Exception as error:  # noqa: BLE001 -- map processor errors to the CLI's operational status
        print(brief(error) or type(error).__name__, file=sys.stderr)
        sys.exit(2)
