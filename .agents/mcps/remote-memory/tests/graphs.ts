// Exercise the graph processor through the public remote-memory stdio server.
import assert from "node:assert/strict"
import { mkdir, readFile, symlink, writeFile } from "node:fs/promises"
import { join, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { checkGraphSources } from "./graph-sources.ts"
import { checked, refused, stdioWorkspace } from "./stdio.ts"

const { workspace, home, xdg, connect, cleanup } = await stdioWorkspace("remote-memory-graphs-")
const root = join(workspace, "project")
const target = { kind: "directory", path: root }
const shop = "http://example.org/shop#"
const sh = "http://www.w3.org/ns/shacl#"
const prefix = `PREFIX shop: <${shop}>\n`
const turtle = `@prefix shop: <${shop}> .\n`
const many = 105
const facts = ["facts.ttl"]
const graph = [...facts, "ontology.ttl"]
const invalid = ["invalid-refunds.ttl"]
const shapes = "refund.shapes.ttl"
const ask = "anna-is-person.rq"

try {
  await mkdir(root)
  const fixtures: Record<string, string> = {
    "bad-iri.ttl": "<urn:s> <urn:p> <urn:bad iri> .",
    "explicit.ttl": `${turtle}shop:anna a shop:Person .`,
    "identity.ttl": `${turtle}shop:anna <http://www.w3.org/2002/07/owl#sameAs> shop:alias .\nshop:alias a shop:Person .`,
    "refund-domain.ttl": `${turtle}shop:placed <http://www.w3.org/2000/01/rdf-schema#domain> shop:Refund .`,
    "items.sparql": `${prefix}SELECT ?refund ?amount ?label ?unused WHERE {
      ?refund shop:amount ?amount ; shop:reason ?reason .
      ?reason <http://www.w3.org/2004/02/skos/core#prefLabel> ?label .
      OPTIONAL { ?refund shop:unknown ?unused }
    }`,
    "left.ttl": "<#item> a <urn:Item> .",
    "right.ttl": "<#item> a <urn:Item> .",
    "relative.rq": "ASK { <left.ttl#item> a <urn:Item> . <right.ttl#item> a <urn:Item> }",
    "many.ttl":
      turtle +
      Array.from(
        { length: many },
        (_, i) => `shop:refund${i} a shop:Refund ; shop:forOrder shop:order7 .`,
      ).join("\n"),
    "select.rq": `${prefix}SELECT ?refund WHERE { ?refund a shop:Refund }`,
    "construct.rq": `${prefix}CONSTRUCT { ?r a shop:Refund } WHERE { ?r a shop:Refund }`,
    "first-refund.rq": `${prefix}CONSTRUCT WHERE { ?r a shop:Refund } ORDER BY ?r LIMIT 1`,
    "describe.rq": `${prefix}DESCRIBE shop:refund42`,
    "dataset.rq": `ASK FROM <${pathToFileURL(join(root, "facts.ttl")).href}> { ?s ?p ?o }`,
    "service.rq": "ASK { SERVICE SILENT <urn:unused> { ?s ?p ?o } }",
    "update.rq": "INSERT DATA {}",
    "constraint.shapes.ttl": `@prefix sh: <${sh}> .
      <urn:Shape> a sh:NodeShape ; sh:targetNode <urn:item> ;
        sh:sparql [ sh:select "SELECT $this WHERE {}" ] .`,
  }
  const examples = resolve(
    import.meta.dir,
    "../../../skills/project-foundation/assets/domain-ontology",
  )
  for (const name of [...graph, ...invalid, shapes, ask]) {
    fixtures[name] = await readFile(join(examples, name), "utf8")
  }
  for (const [name, contents] of Object.entries(fixtures)) {
    await writeFile(join(root, name), contents)
  }

  const uvDirectory = (...args: string[]) => {
    const result = Bun.spawnSync(["uv", ...args])
    assert.equal(result.exitCode, 0, result.stderr.toString())
    return result.stdout.toString().trim()
  }
  const client = await connect({
    HOME: home,
    XDG_DATA_HOME: xdg,
    UV_CACHE_DIR: uvDirectory("cache", "dir"),
    UV_PYTHON_INSTALL_DIR: uvDirectory("python", "dir"),
  })
  const { tools } = await client.listTools()
  for (const name of ["sparql_query", "shacl_validate"]) {
    const tool = tools.find((item) => item.name === name)
    assert(tool, `${name}: missing from tools/list`)
    assert.equal(tool.annotations?.readOnlyHint, true)
    assert.deepEqual(
      new Set(tool.inputSchema.required),
      new Set(["target", "file", "dataFiles", "inference"]),
    )
  }
  const query = (file: string, dataFiles: string[], inference = "none") =>
    checked(client, "sparql_query", { target, file, dataFiles, inference })
  const validate = (dataFiles: string[], inference = "none") =>
    checked(client, "shacl_validate", { target, file: shapes, dataFiles, inference })
  for (const [files, inference, expected] of [
    [graph, "none", false],
    [facts, "rdfs", false],
    [graph, "rdfs", true],
    [["explicit.ttl"], "none", true],
    [["identity.ttl"], "rdfs", false],
    [["identity.ttl"], "owlrl", true],
    [["identity.ttl"], "both", true],
  ] as const) {
    const result = await query(ask, [...files], inference)
    assert.equal(result.type, "ASK")
    assert.equal(result.boolean, expected, `${files.join(", ")} under ${inference}`)
  }
  assert.equal((await query("relative.rq", ["left.ttl", "right.ttl"])).boolean, true)
  const selected = await query("items.sparql", graph)
  assert.equal(selected.type, "SELECT")
  assert.deepEqual(selected.variables, ["refund", "amount", "label", "unused"])
  assert.deepEqual(selected.rows, [
    {
      refund: { type: "uri", value: `${shop}refund42` },
      amount: {
        type: "literal",
        value: "50",
        datatype: "http://www.w3.org/2001/XMLSchema#integer",
      },
      label: { type: "literal", value: "Damaged", "xml:lang": "en" },
    },
  ])
  assert.equal(selected.truncated, false)
  const described = await query("describe.rq", facts)
  assert.equal(described.type, "DESCRIBE")
  assert.equal(described.triples.length, 4)
  const amount = described.triples.find(
    (triple: { predicate: { value: string } }) => triple.predicate.value === `${shop}amount`,
  )
  assert.deepEqual(amount, {
    subject: { type: "uri", value: `${shop}refund42` },
    predicate: { type: "uri", value: `${shop}amount` },
    object: selected.rows[0].amount,
  })
  assert.equal(described.truncated, false)
  const first = await query("first-refund.rq", invalid)
  assert.equal(first.type, "CONSTRUCT")
  assert.deepEqual(first.triples, [
    {
      subject: { type: "uri", value: `${shop}missingAmount` },
      predicate: { type: "uri", value: "http://www.w3.org/1999/02/22-rdf-syntax-ns#type" },
      object: { type: "uri", value: `${shop}Refund` },
    },
  ])
  console.log("PASS RDF explicit sources, inference modes, document bases and query result types")

  const clean = await validate(facts)
  assert.equal(clean.conforms, true)
  assert.deepEqual(clean.results, [])
  assert.equal(clean.totalResults, 0)
  const violations = await validate([...facts, ...invalid])
  assert.equal(violations.conforms, false)
  assert.equal(violations.totalResults, 2)
  assert.equal(violations.truncated, false)
  const witnesses = violations.results.map(
    (r: { focusNode: string; path: string; component: string }) => [
      r.focusNode,
      r.path,
      r.component,
    ],
  )
  assert.deepEqual(witnesses.sort(), [
    [`${shop}missingAmount`, `${shop}amount`, `${sh}MinCountConstraintComponent`],
    [`${shop}overLimit`, `${shop}amount`, `${sh}MaxInclusiveConstraintComponent`],
  ])
  const inferredRefund = [...facts, "refund-domain.ttl"]
  assert.equal((await validate(inferredRefund)).conforms, true)
  const targeted = await validate(inferredRefund, "rdfs")
  assert.equal(targeted.conforms, false)
  assert.equal(targeted.results[0]?.focusNode, `${shop}anna`)
  console.log("PASS RDF SHACL conformance, distinct refund violations and inferred focus node")

  for (const [file, type, field] of [
    ["select.rq", "SELECT", "rows"],
    ["construct.rq", "CONSTRUCT", "triples"],
  ]) {
    const result = await query(file, ["many.ttl"])
    assert.equal(result.type, type)
    assert.equal(result[field].length, 100)
    assert.equal(result.truncated, true)
  }
  const limited = await validate(["many.ttl"])
  assert.equal(limited.results.length, 100)
  assert.equal(limited.totalResults, many)
  assert.equal(limited.truncated, true)

  const args = { target, file: ask, dataFiles: facts, inference: "none" }
  await refused(client, "sparql_query", { ...args, dataFiles: ["bad-iri.ttl"] }, /bad-iri\.ttl/)
  for (const [file, reason] of [
    ["dataset.rq", /FROM|dataset/i],
    ["service.rq", /SERVICE/i],
    ["update.rq", /query|update/i],
  ] as const) {
    await refused(client, "sparql_query", { ...args, file, dataFiles: invalid }, reason)
  }
  await refused(
    client,
    "shacl_validate",
    { ...args, file: "constraint.shapes.ttl" },
    /sparql|core/i,
  )
  const outside = join(workspace, "outside.ttl")
  await writeFile(outside, fixtures["facts.ttl"])
  for (const [name, file] of [
    ["sparql_query", ask],
    ["shacl_validate", shapes],
  ]) {
    const required = { ...args, file }
    for (const key of Object.keys(required)) {
      const incomplete = Object.fromEntries(
        Object.entries(required).filter(([field]) => field !== key),
      )
      await refused(client, name, incomplete, new RegExp(key, "i"))
    }
    const outsideDocument = join(workspace, file)
    await writeFile(outsideDocument, fixtures[file])
    await refused(
      client,
      name,
      { ...args, file: outsideDocument },
      /relative|travers|outside|target|unsafe path/i,
    )
    await refused(
      client,
      name,
      { ...args, file, dataFiles: [outside] },
      /relative|travers|outside|target|unsafe path/i,
    )
    await refused(client, name, { ...args, file, dataFiles: [] }, /at least|too_small|minimum|>=1/i)
  }
  console.log("PASS RDF bounded results, read-only query forms and scoped inputs")

  const bin = join(workspace, "launcher-bin")
  await mkdir(bin)
  for (const name of ["dirname", "env", "bun"]) {
    const executable = Bun.which(name)
    assert(executable, `launcher requires ${name}`)
    await symlink(executable, join(bin, name))
  }
  const isolated = await connect({ HOME: home, XDG_DATA_HOME: xdg, PATH: bin })
  await refused(isolated, "sparql_query", args, /RDF runtime unavailable.*uv/i)
  await refused(
    isolated,
    "shacl_validate",
    { ...args, file: shapes },
    /RDF runtime unavailable.*uv/i,
  )
  for (const [file, contents] of Object.entries(fixtures)) {
    assert.equal(await readFile(join(root, file), "utf8"), contents, `${file}: input changed`)
  }
  assert.equal(await readFile(outside, "utf8"), fixtures["facts.ttl"])
  console.log("PASS RDF missing runtime is visible and inputs retain their original bytes")
  await checkGraphSources(client, root, xdg)
} finally {
  await cleanup()
}
