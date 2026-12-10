import assert from "node:assert/strict"
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { Client } from "@modelcontextprotocol/sdk@1/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk@1/client/stdio.js"

const scratch = await mkdtemp(join(tmpdir(), "rdf-mcp-"))
const root = join(scratch, "workspace")
const transports: StdioClientTransport[] = []
const shapes = "refund.shapes.ttl"
const ask = "anna-is-person.rq"

async function connect(path = process.env.PATH ?? "", extraEnv?: Record<string, string>) {
  const env = Object.fromEntries(
    Object.entries(process.env).filter(
      (entry): entry is [string, string] => entry[1] !== undefined,
    ),
  )
  const transport = new StdioClientTransport({
    command: resolve(import.meta.dir, "../bin/mcp-lsp"),
    cwd: root,
    env: { ...env, PATH: path, ...extraEnv },
    stderr: "pipe",
  })
  transport.stderr?.on("data", (chunk) => process.stderr.write(chunk))
  transports.push(transport)
  const client = new Client({ name: "rdf-acceptance", version: "1" })
  await client.connect(transport)
  return client
}

async function call(client: Client, name: string, args: Record<string, unknown>) {
  const response = await client.callTool({ name, arguments: args })
  const [block] = response.content as { type: string; text?: string }[]
  assert(block?.type === "text" && block.text, `${name}: expected a text result`)
  assert.notEqual(response.isError, true, `${name} ${JSON.stringify(args)}: ${block.text}`)
  return JSON.parse(block.text)
}

interface Provider {
  provider: string
  mechanism: string
  status: string
  note?: string
  diagnostics: { location: string; message: string; tool: string }[]
}

async function syntax(client: Client, file: string, expected = "ok") {
  const rows: Provider[] = await call(client, "diagnostics", { file })
  const matches = rows.filter((row) => row.provider === "rdflib" && row.mechanism === "cli")
  assert.equal(matches.length, 1, `${file}: expected one native rdflib result`)
  const [row] = matches
  assert.equal(row.status, expected, `${file}: ${row.note ?? row.status}`)
  return row
}

try {
  await mkdir(root)
  const fixtures: Record<string, string> = {
    "bad.ttl": "@prefix shop: <http://example.org/shop#> .\nshop:s shop:p .",
    "bad-iri.ttl": "<urn:s> <urn:p> <urn:bad iri> .",
    "encoded-iri.ttl": `<urn:s> <urn:p> <urn:example:bad%20iri> ;
      <urn:amount> "unknown"^^<http://www.w3.org/2001/XMLSchema#integer> .`,
    "bad.sparql": "ASK {\n ?s a .\n}",
    "escaped-iri.rq": String.raw`ASK { <urn:\u0041> ?p ?o } garbage`,
    "escaped-newline.rq": String.raw`ASK {} # line\u000A garbage`,
    "guide.md": "# Shop\n",
    "items.sparql": "SELECT ?s WHERE { ?s ?p ?o }",
    "service.rq": "ASK { SERVICE SILENT <urn:unused> { ?s ?p ?o } }",
  }
  const examples = resolve(
    import.meta.dir,
    "../../../skills/project-foundation/assets/domain-ontology",
  )
  for (const name of ["facts.ttl", shapes, ask]) {
    fixtures[name] = await readFile(join(examples, name), "utf8")
  }
  for (const [name, contents] of Object.entries(fixtures)) {
    await writeFile(join(root, name), contents)
  }

  const client = await connect()
  const { tools } = await client.listTools()
  assert(tools.some((tool) => tool.name === "diagnostics"))
  for (const name of ["sparql_query", "shacl_validate"]) {
    assert(!tools.some((tool) => tool.name === name), `${name}: unexpected in LSP tools/list`)
  }
  for (const file of ["facts.ttl", "encoded-iri.ttl", shapes, ask, "items.sparql", "service.rq"]) {
    assert.deepEqual((await syntax(client, file)).diagnostics, [], file)
  }
  for (const [file, expectedLine] of [
    ["bad.ttl", "2"],
    ["bad.sparql", "2"],
    ["bad-iri.ttl", "1"],
  ]) {
    const [finding] = (await syntax(client, file)).diagnostics
    assert(finding?.message, `${file}: expected a syntax error`)
    assert.equal(finding.tool, "rdflib")
    const [source, line, column] = finding.location.split(":")
    assert.equal(source, file)
    assert.equal(line, expectedLine)
    assert(Number(column) > 0, finding.location)
  }
  // The diagnostic points into the on-disk query before RDFLib expands Unicode escapes.
  for (const file of ["escaped-iri.rq", "escaped-newline.rq"]) {
    const [finding] = (await syntax(client, file)).diagnostics
    const column = fixtures[file].indexOf("garbage") + 1
    assert.equal(finding?.location, `${file}:1:${column}`)
  }
  console.log("PASS RDF tool discovery and extension-based syntax diagnostics")

  const cold = await connect(undefined, { UV_CACHE_DIR: join(scratch, "empty-uv-cache") })
  const coldResult = await syntax(cold, "facts.ttl", "error")
  assert.match(coldResult.note ?? "", /cache|offline/i)
  assert.equal(coldResult.diagnostics, undefined)

  const bin = join(scratch, "launcher-bin")
  await mkdir(bin)
  for (const name of ["dirname", "env", "bun"]) {
    const executable = Bun.which(name)
    assert(executable, `launcher requires ${name}`)
    await symlink(executable, join(bin, name))
  }
  const isolated = await connect(bin)
  assert((await syntax(isolated, "facts.ttl", "unavailable")).note)
  const markdown: Provider[] = await call(isolated, "diagnostics", { file: "guide.md" })
  assert(markdown.some((row) => row.provider === "markdownlint-cli2"))
  assert(!markdown.some((row) => row.provider === "rdflib"))
  for (const [file, contents] of Object.entries(fixtures)) {
    assert.equal(await readFile(join(root, file), "utf8"), contents, `${file}: input changed`)
  }
  console.log("PASS RDF missing runtime is visible and inputs retain their original bytes")
} finally {
  await Promise.allSettled(transports.map((transport) => transport.close()))
  await rm(scratch, { recursive: true, force: true })
}
