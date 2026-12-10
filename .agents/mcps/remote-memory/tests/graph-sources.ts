// Compare formal sources through the same calls a reader can replay from a proposed rule.
import assert from "node:assert/strict"
import { mkdir, readFile, symlink, writeFile } from "node:fs/promises"
import { dirname, join, relative } from "node:path"
import type { Client } from "@modelcontextprotocol/sdk@1/client/index.js"
import { checked, refused } from "./stdio.ts"

const sh = "http://www.w3.org/ns/shacl#"
const integer = "http://www.w3.org/2001/XMLSchema#integer"
const rule = `@prefix sh: <${sh}> .
<urn:refund-limit> a sh:PropertyShape ; sh:targetClass <urn:Refund> ;
    sh:path <urn:amount> ; sh:maxInclusive 1000 .`
const amounts = "SELECT ?amount WHERE { <urn:refund> <urn:amount> ?amount }"
const facts = (amount: string) =>
  `<urn:refund> a <urn:Refund> ; <urn:amount> "${amount}"^^<${integer}> .`
const fence = (language: string, id: string, source: string) =>
  [`\`\`\`${language}`, `# id: ${id}`, source, "```"].join("\n")

const requirement = "docs/requirements.md"
const examples = "docs/facts.md"
const questions = "docs/checks/questions.md"
const fixtures = {
  [requirement]: [
    "# Refund policy",
    "Proposed rule, revision 1, awaiting owner review. The maximum refund is 1,000 inclusive.",
    fence("text", "refund-limit", "Illustrative notes go here."),
    "    # id: refund-limit\n    This is an indented example.",
    fence("python", "example-only", "total = 1000"),
    fence("turtle", "refund-limit", rule),
  ].join("\n\n"),
  [examples]: [
    ["```turtle", facts("9999"), "# id: late", "```"].join("\n"),
    fence("turtle", "at-limit", facts("01000")),
    fence("turtle", "over-limit", facts("1001")),
    fence("turtle", "relative", "<#proof> a <urn:Source> ."),
  ].join("\n\n"),
  [questions]: [
    fence("sparql", "refund-limit", amounts),
    fence("sparql", "document-base", "ASK { <../facts.md#proof> a <urn:Source> }"),
  ].join("\n\n"),
  "docs/refund.ttl": rule,
  "docs/amounts.rq": amounts,
  "docs/at-limit.ttl": facts("01000"),
  "docs/over-limit.ttl": facts("1001"),
  "docs/duplicate.md": [
    fence("turtle", "same", rule),
    fence("turtle", "same", rule),
    fence("turtle", "mixed", rule),
    fence("sparql", "mixed", amounts),
  ].join("\n\n"),
}

export async function checkGraphSources(client: Client, projectRoot: string, xdg: string) {
  const identity = { scope: "repository", repo_id: "refunds" }
  const scope = await checked(client, "resolve_root", { ...identity, create: true })
  const repositories = join(xdg, "agent-memory", "repos")
  assert.equal(scope.path, join(repositories, identity.repo_id, "private"))
  const metadata = join(scope.path, ".scope.md")
  const metadataBefore = await readFile(metadata, "utf8")
  const memory = { kind: "memory", ...identity }
  const project = { kind: "directory", path: projectRoot }
  const roots: string[] = [projectRoot, scope.path]
  const prior = new Map<string, unknown>()

  for (const root of roots) {
    const target = root === projectRoot ? project : memory
    await mkdir(join(root, dirname(questions)), { recursive: true })
    for (const [name, text] of Object.entries(fixtures)) await writeFile(join(root, name), text)

    const search = await checked(client, "search", { target, query: "awaiting" })
    assert(
      search.results.some(
        (hit: { path: string; snippet: string }) =>
          hit.path === requirement && hit.snippet.includes("Proposed rule, revision 1"),
      ),
    )
    for (const [block, numeric, lexical] of [
      ["at-limit", 1000, "01000"],
      ["over-limit", 1001, "1001"],
    ] as const) {
      for (const [shape, query, data] of [
        ["docs/refund.ttl", "docs/amounts.rq", `docs/${block}.ttl`],
        [`${requirement}#refund-limit`, `${questions}#refund-limit`, `${examples}#${block}`],
      ]) {
        const args = { target, dataFiles: [data], inference: "none" }
        const report = await checked(client, "shacl_validate", { ...args, file: shape })
        const selected = await checked(client, "sparql_query", { ...args, file: query })
        assert.deepEqual(selected.rows, [
          { amount: { type: "literal", value: lexical, datatype: integer } },
        ])
        assert.equal(report.conforms, numeric === 1000)
        assert.equal(report.totalResults, numeric === 1000 ? 0 : 1)
        if (numeric === 1001) {
          const [finding] = report.results
          assert.equal(finding.focusNode, "urn:refund")
          assert.equal(finding.path, "urn:amount")
          assert.equal(finding.sourceShape, "urn:refund-limit")
          assert.equal(finding.component, `${sh}MaxInclusiveConstraintComponent`)
          assert.equal(finding.value, "1001")
        }
        const result = { report, selected }
        if (prior.has(block)) assert.deepEqual(result, prior.get(block), `${root} ${data}`)
        else prior.set(block, result)
      }
    }
  }
  console.log(
    "PASS proposed refund rule discovery and identical native/Markdown reports at 1000 and 1001 in both scopes",
  )

  const selection = { ...project, files: [examples, questions] }
  const args = {
    target: selection,
    file: `${questions}#document-base`,
    dataFiles: [`${examples}#relative`],
    inference: "none",
  }
  const base = await checked(client, "sparql_query", args)
  assert.deepEqual(base, { type: "ASK", boolean: true })
  for (const files of [[examples], [questions]]) {
    await refused(
      client,
      "sparql_query",
      { ...args, target: { ...project, files } },
      /explicit|select|allow|files/i,
    )
  }

  const query = { ...args, target: project }
  for (const data of [
    examples,
    `${examples}#missing`,
    `${examples}#late`,
    `${requirement}#example-only`,
    "docs/duplicate.md#same",
    "docs/duplicate.md#mixed",
    `${questions}#refund-limit`,
  ]) {
    await refused(
      client,
      "sparql_query",
      { ...query, dataFiles: [data] },
      /block|select|markdown|turtle|source|fragment/i,
    )
  }
  await refused(
    client,
    "sparql_query",
    { ...query, file: `${requirement}#refund-limit` },
    /block|sparql|language/i,
  )

  const alias = "docs/linked.ttl"
  await symlink("at-limit.ttl", join(projectRoot, alias))
  await refused(client, "sparql_query", { ...query, dataFiles: [alias] }, /symlink/i)
  const other = await checked(client, "resolve_root", {
    scope: "repository",
    repo_id: "another-project",
    create: true,
  })
  assert.equal(other.path, join(repositories, "another-project", "private"))
  await writeFile(join(other.path, "outside.ttl"), facts("9999"))
  await symlink(other.path, join(scope.path, "linked"))
  for (const data of [
    relative(scope.path, join(other.path, "outside.ttl")),
    "linked/outside.ttl",
  ]) {
    await refused(
      client,
      "sparql_query",
      { ...query, target: memory, dataFiles: [data] },
      /travers|relative|outside|symlink|parent|unsafe/i,
    )
  }

  const large = "docs/large.md"
  await writeFile(join(projectRoot, large), `${fixtures[examples]}\n${"x".repeat(1024 * 1024)}`)
  await refused(
    client,
    "sparql_query",
    { ...query, dataFiles: [`${large}#at-limit`] },
    /size|limit|bytes|exceed/i,
  )
  for (const root of roots) {
    for (const [file, expected] of Object.entries(fixtures)) {
      assert.equal(await readFile(join(root, file), "utf8"), expected, `${file}: input changed`)
    }
  }
  assert.equal(await readFile(metadata, "utf8"), metadataBefore)
  console.log(
    "PASS document bases, block selection, explicit files, memory containment, size bounds and input integrity",
  )
}
