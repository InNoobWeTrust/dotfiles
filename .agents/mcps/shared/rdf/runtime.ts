// Resolve and evaluate one request's captured RDF sources at a time.
import { z } from "zod@4"
import { type NativeOutput, NativeProcesses } from "../process/native.ts"
import { findRdfLauncher, rdfCommand, rdfUnavailable } from "./command.ts"

export type RdfSource = { text: string; base: string; label: string }
export type RdfOperation = "query" | "validate"
export type RdfInference = "none" | "rdfs" | "owlrl" | "both"

const graphTimeout = 120_000

export class RdfGraphRunner {
  private readonly native = new NativeProcesses("RDF graph runner")
  private tail: Promise<unknown> = Promise.resolve()

  run(
    operation: RdfOperation,
    inference: RdfInference,
    resolveSources: () => { root: string; file: RdfSource; dataFiles: RdfSource[] },
  ): Promise<unknown> {
    if (this.native.closed) return Promise.reject(new Error("RDF graph runner is closed"))
    const result = this.tail.then(async () => {
      if (this.native.closed) throw new Error("RDF graph runner is closed")
      const { root, file, dataFiles } = resolveSources()
      if (!dataFiles.length) throw new Error("Provide at least one Turtle data file")
      const executable = await findRdfLauncher(root)
      if (!executable) throw new Error(rdfUnavailable)
      const input = Buffer.from(JSON.stringify({ file, dataFiles }))
      const output = await this.native.spawn(
        executable,
        [...rdfCommand.slice(1), operation, inference],
        root,
        graphTimeout,
        false,
        input,
      )
      return parseRdfGraph(operation, file.label, output)
    })
    this.tail = result.catch(() => {})
    return result
  }

  async close(): Promise<void> {
    this.native.close()
    await this.tail
  }
}

const term = z.object({
  type: z.enum(["uri", "bnode", "literal"]),
  value: z.string(),
  datatype: z.string().optional(),
  "xml:lang": z.string().optional(),
})
const queryResult = z.discriminatedUnion("type", [
  z.object({ type: z.literal("ASK"), boolean: z.boolean() }),
  z.object({
    type: z.literal("SELECT"),
    variables: z.array(z.string()),
    rows: z.array(z.record(z.string(), term)),
    truncated: z.boolean(),
  }),
  z.object({
    type: z.enum(["CONSTRUCT", "DESCRIBE"]),
    triples: z.array(z.object({ subject: term, predicate: term, object: term })),
    truncated: z.boolean(),
  }),
])
const validationResult = z.object({
  conforms: z.boolean(),
  results: z.array(z.record(z.string(), z.unknown())),
  totalResults: z.number().int().nonnegative(),
  truncated: z.boolean(),
})

function parseRdfGraph(operation: RdfOperation, label: string, output: NativeOutput) {
  if (output.code !== 0)
    throw new Error(
      `RDF ${operation} ${label} exited ${output.code}: ${output.stderr.slice(0, 4096).trim()}`,
    )
  const value: unknown = JSON.parse(output.stdout)
  const schema = operation === "query" ? queryResult : validationResult
  const parsed = schema.safeParse(value)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    throw new Error(
      `Invalid RDF ${operation} result at ${issue.path.join(".") || "root"}: ${issue.message}`,
    )
  }
  // Keep the original bindings, including variable names such as "__proto__".
  return value
}
