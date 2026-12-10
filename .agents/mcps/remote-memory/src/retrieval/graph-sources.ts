// Read the named native files and Markdown blocks for a single graph operation.
import { extname, isAbsolute, join, normalize, win32 } from "node:path"
import { pathToFileURL } from "node:url"
import type { RdfOperation, RdfSource } from "../../../shared/rdf/runtime.ts"
import { containFile } from "../scopes/scope.ts"
import { Counter, LIMITS, readText } from "./corpus/corpus.ts"

type Language = "turtle" | "sparql"
interface Selection {
  label: string
  path: string
  block?: string
  language: Language
}

export interface GraphTarget {
  root: string
  files?: string[]
}

function assertRelativePath(path: string): void {
  if (!path || path.includes("\0") || isAbsolute(path) || win32.isAbsolute(path))
    throw new Error(`Expected a relative graph source path: ${path}`)
  const parts = path.toLowerCase().split(/[\\/]/)
  if (parts.includes("..")) throw new Error(`Graph source must not traverse parents: ${path}`)
  if (parts.includes(".git") || parts.includes(".scope.md"))
    throw new Error(`Refusing reserved graph source path: ${path}`)
}

export function checkGraphTarget(target: { files?: string[]; subdirectory?: string }): void {
  if (target.subdirectory !== undefined) assertRelativePath(target.subdirectory)
  if (target.files !== undefined) {
    if (target.files.length > LIMITS.entries)
      throw new Error(`File selection exceeds the entry bound (${LIMITS.entries})`)
    for (const file of target.files) assertRelativePath(file)
  }
}

function select(label: string, language: Language): Selection {
  const fragment = /^(.*\.md)#(.*)$/is.exec(label)
  const path = fragment?.[1] ?? label
  assertRelativePath(path)
  const ext = extname(path).toLowerCase()
  const block = fragment?.[2]
  if (ext === ".md") {
    if (!block || /[\r\n\0]/.test(block))
      throw new Error(`Markdown graph sources require a named block: ${label}`)
  } else if (language === "turtle" ? ext !== ".ttl" : ext !== ".rq" && ext !== ".sparql") {
    const expected = language === "turtle" ? "Turtle (.ttl)" : "SPARQL (.rq or .sparql)"
    throw new Error(`Expected a ${expected} file or a ${language} Markdown block: ${label}`)
  }
  return { label, path: normalize(path), block, language }
}

function selectedBlocks(markdown: string, path: string, wanted: Set<string | undefined>) {
  const blocks = new Map<string, { text: string; language: Language }>()
  Bun.markdown.render(markdown, {
    code(text, metadata) {
      const language = metadata?.language
      if (language !== "turtle" && language !== "sparql") return ""
      const line = text.split("\n", 1)[0]
      if (line.startsWith("# id: ")) {
        const id = line.slice("# id: ".length)
        if (wanted.has(id)) {
          if (blocks.has(id)) throw new Error(`Duplicate Markdown block ID: ${path}#${id}`)
          blocks.set(id, { text, language })
        }
      }
      return ""
    },
  })
  return blocks
}

/** Each containing file is read and counted once, even when it supplies several blocks. */
export function readGraphSources(
  target: GraphTarget,
  operation: RdfOperation,
  file: string,
  dataFiles: string[],
) {
  if (dataFiles.length + 1 > LIMITS.entries)
    throw new Error(`Graph selection exceeds the entry bound (${LIMITS.entries})`)
  const control = select(file, operation === "query" ? "sparql" : "turtle")
  const data = new Map<string, Selection>()
  for (const label of dataFiles) {
    const selection = select(label, "turtle")
    const key = `${selection.path}\0${selection.block ?? ""}`
    if (!data.has(key)) data.set(key, selection)
  }
  const selections = [control, ...data.values()]
  const files = Map.groupBy(selections.entries(), ([, selection]) => selection.path)
  if (files.size > LIMITS.files) throw new Error(`Graph file bound exceeded (${LIMITS.files})`)
  const allowed = target.files && new Set(target.files)
  const counter = new Counter()
  const result: RdfSource[] = []
  for (const [path, entries] of files) {
    if (allowed && !allowed.has(join(target.root, path)))
      throw new Error(`Graph source is outside target.files: ${path}`)
    const absolute = containFile(target.root, path)
    const text = readText(absolute, false, false, counter)
    if (text === null) throw new Error(`Unreadable graph source: ${path}`)
    containFile(target.root, path)
    const base = pathToFileURL(absolute).href
    const blocks =
      entries[0][1].block === undefined
        ? undefined
        : selectedBlocks(text, path, new Set(entries.map(([, selection]) => selection.block)))
    for (const [index, selection] of entries) {
      let source = text
      if (selection.block !== undefined) {
        const block = blocks?.get(selection.block)
        if (!block) throw new Error(`Missing Markdown block: ${selection.label}`)
        if (block.language !== selection.language)
          throw new Error(`Expected a ${selection.language} Markdown fence: ${selection.label}`)
        source = block.text
      }
      result[index] = { label: selection.label, base, text: source }
    }
  }
  return { root: target.root, file: result[0], dataFiles: result.slice(1) }
}
