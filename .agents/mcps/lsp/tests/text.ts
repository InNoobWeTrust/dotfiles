import assert from "node:assert/strict"
import { chmod, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { hintColdStart, RETRY_HINT_SUFFIX } from "../src/language-service/protocol/cold-start.ts"
import {
  boundSymbolBody,
  caps,
  compactSymbolOutline,
  enclosingSymbolAnchor,
  flattenDocumentSymbols,
  groupReferenceSites,
  positionAtByteOffset,
  rangeWithin,
  type SymbolAnchor,
  smallestEnclosing,
  symbolAnchor,
} from "../src/language-service/protocol/semantics.ts"
import { normalizeAstGrepMatch } from "../src/syntax-search/ast-grep.ts"
import {
  applyTextEdits,
  applyWorkspaceEdit,
  lineLength,
  lineStarts,
  sliceTextRange,
  toLspPosition,
} from "../src/workspace/edits.ts"
import { absoluteFromUri, displayPathCompact } from "../src/workspace/paths.ts"

const workspace = await mkdtemp(join(tmpdir(), "lsp-text-"))
const uri = (name: string) => pathToFileURL(join(workspace, name)).href
const edit = (sl: number, sc: number, el: number, ec: number, newText: string) => ({
  range: { start: { line: sl, character: sc }, end: { line: el, character: ec } },
  newText,
})

try {
  // Line math across terminators.
  assert.deepEqual(lineStarts("a\nb\r\nc\rd"), [0, 2, 5, 7])
  assert.equal(lineLength("a\nb", lineStarts("a\nb"), 0), 1)
  assert.equal(lineLength("a\nb", lineStarts("a\nb"), 1), 1)

  // UTF-8 byte offsets become 0-based UTF-16 LSP positions, independent of line units.
  assert.deepEqual(positionAtByteOffset("aé", 3), { line: 0, character: 2 })
  assert.deepEqual(positionAtByteOffset("a\r\nb", 3), { line: 1, character: 0 })
  assert.deepEqual(positionAtByteOffset("a😀b", 5), { line: 0, character: 3 })
  assert.throws(() => positionAtByteOffset("😀", 1), /encoded data was not valid/)
  const cold = new Error("workspace is still indexing")
  assert.throws(
    () => hintColdStart(cold),
    (thrown) => thrown === cold,
  )
  assert.equal(cold.message.endsWith(RETRY_HINT_SUFFIX), true)
  assert.throws(
    () => hintColdStart(cold),
    (thrown) => thrown === cold,
  )
  assert.equal(cold.message.split(RETRY_HINT_SUFFIX).length, 2)
  const ordinary = new Error("ordinary failure")
  assert.throws(
    () => hintColdStart(ordinary),
    (thrown) => thrown === ordinary,
  )

  // Verbatim LSP body slicing reuses edit line/terminator and UTF-16 math.
  assert.deepEqual(
    sliceTextRange("a😀\r\nsecond\r\n", {
      start: { line: 0, character: 0 },
      end: { line: 1, character: 6 },
    }),
    {
      startOffset: 0,
      endOffset: 11,
      startLine: 1,
      endLine: 2,
      body: "a😀\r\nsecond",
    },
  )
  assert.deepEqual(
    sliceTextRange("a\nb\nc\n", {
      start: { line: 0, character: 0 },
      end: { line: 2, character: 0 },
    }),
    { startOffset: 0, endOffset: 4, startLine: 1, endLine: 2, body: "a\nb\n" },
  )
  assert.throws(
    () =>
      sliceTextRange("😀x\n", {
        start: { line: 0, character: 2 },
        end: { line: 0, character: 1 },
      }),
    /must follow start/,
  )
  assert.throws(
    () =>
      sliceTextRange("abc", {
        start: { line: 0, character: 0 },
        end: { line: 0, character: 4 },
      }),
    /out of bounds/,
  )
  assert.throws(
    () =>
      sliceTextRange("abc", {
        start: { line: 0, character: 1 },
        end: { line: 0, character: 1 },
      }),
    /must follow start/,
  )
  assert.deepEqual(
    sliceTextRange("  function target() {}\n", {
      start: { line: 0, character: 2 },
      end: { line: 0, character: 22 },
    }),
    {
      startOffset: 0,
      endOffset: 22,
      startLine: 1,
      endLine: 1,
      body: "  function target() {}",
    },
  )
  assert.deepEqual(
    sliceTextRange("call();  target()\n", {
      start: { line: 0, character: 9 },
      end: { line: 0, character: 17 },
    }),
    {
      startOffset: 7,
      endOffset: 17,
      startLine: 1,
      endLine: 1,
      body: "  target()",
    },
  )

  assert.deepEqual(
    normalizeAstGrepMatch({
      text: "x",
      lines: ["duplicate"],
      range: { start: { line: 1, column: 0 }, end: { line: 2, column: 1 } },
      meta: {
        range: { start: { line: 0, note: true }, marker: "kept" },
        nested: [{ range: { start: { line: "3" }, end: { line: 4 } } }],
      },
    }),
    {
      text: "x",
      range: { start: { line: 2, column: 0 }, end: { line: 3, column: 1 } },
      meta: {
        range: { start: { line: 1, note: true }, marker: "kept" },
        nested: [{ range: { start: { line: "3" }, end: { line: 5 } } }],
      },
    },
  )
  assert.equal(
    rangeWithin(
      { start: { line: 1, character: 2 }, end: { line: 1, character: 4 } },
      {
        start: { line: 1, character: 2 },
        end: { line: 1, character: 4 },
      },
    ),
    true,
  )
  assert.equal(
    rangeWithin(
      { start: { line: 1, character: 2 }, end: { line: 1, character: 5 } },
      { start: { line: 1, character: 2 }, end: { line: 1, character: 4 } },
    ),
    false,
  )

  assert.equal(displayPathCompact("/work/tree", "/work/tree/src/a.ts", "/home/me"), "src/a.ts")
  assert.equal(displayPathCompact("/work/tree", "/home/me/pkg/a.ts", "/home/me"), "~/pkg/a.ts")
  assert.equal(displayPathCompact("/work/tree", "/home/mean/a.ts", "/home/me"), "a.ts")
  assert.equal(displayPathCompact("/work/tree", "/opt/pkg/a.ts", "/home/me"), "a.ts")
  assert.equal(absoluteFromUri("untitled:external"), undefined)

  const perSymbol = boundSymbolBody("x".repeat(caps.symbolBodyChars + 1), caps.symbolBodiesChars)
  assert("body" in perSymbol)
  if ("body" in perSymbol) {
    assert.equal(perSymbol.body.length, caps.symbolBodyChars)
    assert.equal(perSymbol.truncated, true)
  }
  const firstBody = boundSymbolBody("a".repeat(caps.symbolBodyChars), caps.symbolBodiesChars)
  assert.deepEqual(firstBody, { body: "a".repeat(caps.symbolBodyChars), truncated: false })
  let remaining = caps.symbolBodiesChars
  if ("body" in firstBody) remaining -= firstBody.body.length
  const secondBody = boundSymbolBody("b".repeat(caps.symbolBodyChars), remaining)
  assert.deepEqual(secondBody, { body: "b".repeat(caps.symbolBodyChars), truncated: false })
  if ("body" in secondBody) remaining -= secondBody.body.length
  assert.equal(remaining, 0)
  assert.deepEqual(boundSymbolBody("x", remaining), { skipped: "payload-cap" })
  assert.deepEqual(boundSymbolBody("abcdef", caps.symbolBodiesChars), {
    body: "abcdef",
    truncated: false,
  })

  const flattened = flattenDocumentSymbols([
    {
      name: "Outer",
      kind: 5,
      range: { start: { line: 0, character: 0 }, end: { line: 5, character: 1 } },
      selectionRange: { start: { line: 0, character: 6 }, end: { line: 0, character: 11 } },
      children: [
        {
          name: "render",
          kind: 6,
          range: { start: { line: 2, character: 2 }, end: { line: 4, character: 3 } },
          selectionRange: { start: { line: 2, character: 4 }, end: { line: 2, character: 10 } },
        },
      ],
    },
    {
      name: "standalone",
      kind: 12,
      containerName: "Module",
      location: {
        range: { start: { line: 7, character: 3 }, end: { line: 8, character: 1 } },
      },
    },
  ]).symbols
  const inner = flattened.find(({ name }) => name === "render")
  const standalone = flattened.find(({ name }) => name === "standalone")
  assert(inner && standalone)
  assert.deepEqual(symbolAnchor(inner, "src/example.ts"), {
    address: "src/example.ts:3:5::Outer/render",
    name: "render",
    kind: "Method",
    file: "src/example.ts",
    line: 3,
    character: 5,
  })
  assert.deepEqual(enclosingSymbolAnchor(flattened, 3, 4, "src/example.ts"), {
    address: "src/example.ts:3:5::Outer/render",
    name: "render",
    kind: "Method",
    file: "src/example.ts",
    line: 3,
    character: 5,
  })
  assert.deepEqual(symbolAnchor(standalone, "src/example.ts"), {
    address: "src/example.ts:8:4::Module/standalone",
    name: "standalone",
    kind: "Function",
    file: "src/example.ts",
    line: 8,
    character: 4,
  })
  const localKinds = flattenDocumentSymbols([
    {
      name: "Container",
      kind: 5,
      range: { start: { line: 10, character: 0 }, end: { line: 30, character: 1 } },
      selectionRange: { start: { line: 10, character: 6 }, end: { line: 10, character: 15 } },
      children: [
        {
          name: "run",
          kind: 12,
          range: { start: { line: 12, character: 2 }, end: { line: 20, character: 3 } },
          selectionRange: { start: { line: 12, character: 2 }, end: { line: 12, character: 5 } },
          children: [13, 7, 8].map((kind, index) => ({
            name: `local${index}`,
            kind,
            range: {
              start: { line: 14 + index, character: 4 },
              end: { line: 14 + index, character: 9 },
            },
            selectionRange: {
              start: { line: 14 + index, character: 4 },
              end: { line: 14 + index, character: 9 },
            },
          })),
        },
      ],
    },
  ]).symbols
  for (const line of [14, 15, 16])
    assert.equal(smallestEnclosing(localKinds, line, 4)?.kind, "Function")
  assert.deepEqual(inner?.containerKinds, [5])
  assert.equal(inner?.depth, 1)
  assert.deepEqual(standalone?.containerKinds, [0])
  assert.equal(standalone?.depth, 0)

  const outlineNodes = [
    {
      name: "Container",
      kind: 5,
      range: { start: { line: 4, character: 0 }, end: { line: 30, character: 1 } },
      selectionRange: { start: { line: 4, character: 6 }, end: { line: 4, character: 15 } },
      children: [
        {
          name: "state",
          kind: 7,
          range: { start: { line: 5, character: 2 }, end: { line: 5, character: 12 } },
          selectionRange: { start: { line: 5, character: 2 }, end: { line: 5, character: 7 } },
        },
        {
          name: "run",
          kind: 6,
          range: { start: { line: 7, character: 2 }, end: { line: 18, character: 3 } },
          selectionRange: { start: { line: 7, character: 2 }, end: { line: 7, character: 5 } },
          children: [
            {
              name: "schema",
              kind: 7,
              range: { start: { line: 8, character: 4 }, end: { line: 8, character: 15 } },
              selectionRange: {
                start: { line: 8, character: 4 },
                end: { line: 8, character: 10 },
              },
            },
            {
              name: "helper",
              kind: 12,
              range: { start: { line: 10, character: 4 }, end: { line: 12, character: 5 } },
              selectionRange: {
                start: { line: 10, character: 13 },
                end: { line: 10, character: 19 },
              },
            },
          ],
        },
        {
          name: "wait.then() callback",
          kind: 12,
          range: { start: { line: 20, character: 2 }, end: { line: 20, character: 20 } },
          selectionRange: { start: { line: 20, character: 2 }, end: { line: 20, character: 8 } },
        },
        {
          name: "anonymous(value)",
          kind: 12,
          range: { start: { line: 21, character: 2 }, end: { line: 21, character: 20 } },
          selectionRange: { start: { line: 21, character: 2 }, end: { line: 21, character: 8 } },
        },
        {
          name: "operator()",
          kind: 12,
          range: { start: { line: 22, character: 2 }, end: { line: 22, character: 20 } },
          selectionRange: { start: { line: 22, character: 2 }, end: { line: 22, character: 10 } },
        },
        {
          name: "local",
          kind: 13,
          range: { start: { line: 23, character: 2 }, end: { line: 23, character: 12 } },
          selectionRange: { start: { line: 23, character: 2 }, end: { line: 23, character: 7 } },
        },
      ],
    },
    {
      name: "flatFunction",
      kind: 12,
      containerName: "Module",
      location: { range: { start: { line: 31, character: 2 }, end: { line: 32, character: 0 } } },
    },
    {
      name: "flatProperty",
      kind: 7,
      containerName: "UnknownContainer",
      location: { range: { start: { line: 33, character: 0 }, end: { line: 33, character: 12 } } },
    },
    ...[2, 3, 8, 9, 10, 11, 22, 23].map((kind, index) => ({
      name: `preferred${kind}`,
      kind,
      range: { start: { line: 40 + index, character: 0 }, end: { line: 40 + index, character: 8 } },
      selectionRange: {
        start: { line: 40 + index, character: 0 },
        end: { line: 40 + index, character: 8 },
      },
    })),
    ...[1, 14, 26].map((kind, index) => ({
      name: `excluded${kind}`,
      kind,
      range: { start: { line: 50 + index, character: 0 }, end: { line: 50 + index, character: 8 } },
      selectionRange: {
        start: { line: 50 + index, character: 0 },
        end: { line: 50 + index, character: 8 },
      },
    })),
  ]
  const outlineSymbols = flattenDocumentSymbols(outlineNodes).symbols
  assert.deepEqual(outlineSymbols.find(({ name }) => name === "state")?.containerKinds, [5])
  assert.deepEqual(outlineSymbols.find(({ name }) => name === "schema")?.containerKinds, [5, 6])
  assert.deepEqual(outlineSymbols.find(({ name }) => name === "flatProperty")?.containerKinds, [0])
  const depthZero = compactSymbolOutline(outlineSymbols, 0)
  assert.equal(depthZero.totalSymbols, 10)
  assert.equal(depthZero.outline[0], "5-31:7 class Container")
  assert(depthZero.outline.includes("32-32:3 function Module/flatFunction"))
  assert.equal(depthZero.outline.at(-1), "48-48:1 struct preferred23")
  assert.equal(
    depthZero.outline.some((line) => line.includes("flatProperty")),
    false,
  )
  const depthOne = compactSymbolOutline(outlineSymbols, 1)
  assert.equal(depthOne.totalSymbols, 13)
  assert(depthOne.outline.includes("6-6:3 property Container/state"))
  assert(depthOne.outline.includes("23-23:3 function Container/operator()"))
  assert.equal(
    depthOne.outline.some((line) => line.includes("callback")),
    false,
  )
  assert.equal(
    depthOne.outline.some((line) => line.includes("anonymous")),
    false,
  )
  assert.equal(
    depthOne.outline.some((line) => line.endsWith("/local")),
    false,
  )
  const depthTwo = compactSymbolOutline(outlineSymbols, 2)
  assert.equal(depthTwo.totalSymbols, 14)
  assert(depthTwo.outline.includes("11-13:14 function Container/run/helper"))
  assert.equal(
    depthTwo.outline.some((line) => line.includes("Container/run/schema")),
    false,
  )
  const propertyContexts = flattenDocumentSymbols(
    [11, 23].map((kind, index) => ({
      name: kind === 11 ? "Contract" : "Record",
      kind,
      range: {
        start: { line: index * 2, character: 0 },
        end: { line: index * 2 + 1, character: 1 },
      },
      selectionRange: {
        start: { line: index * 2, character: 0 },
        end: { line: index * 2, character: 6 },
      },
      children: [
        {
          name: "member",
          kind: 7,
          range: {
            start: { line: index * 2, character: 2 },
            end: { line: index * 2, character: 10 },
          },
          selectionRange: {
            start: { line: index * 2, character: 2 },
            end: { line: index * 2, character: 8 },
          },
        },
      ],
    })),
  ).symbols
  assert.deepEqual(
    compactSymbolOutline(propertyContexts, 1).outline.filter((line) => line.includes("member")),
    ["1-1:3 property Contract/member", "3-3:3 property Record/member"],
  )
  const endRules = [
    { end: { line: 4, character: 0 }, expected: "1-4:1 function nextLine" },
    { end: { line: 0, character: 3 }, expected: "1-1:1 function sameLine" },
    { end: { line: 4, character: 2 }, expected: "1-5:1 function laterColumn" },
  ].map(({ end, expected }, index) => ({
    ...capSymbolsForEnd(index, end, expected.replace(/-.*/, "")),
    expected,
  }))
  assert.deepEqual(
    compactSymbolOutline(endRules, 0).outline,
    endRules.map(({ expected }) => expected),
  )

  function capSymbolsForEnd(
    index: number,
    end: { line: number; character: number },
    label: string,
  ) {
    return {
      name: ["nextLine", "sameLine", "laterColumn"][index] ?? label,
      kind: "Function",
      symbolKind: 12,
      range: { start: { line: 0, character: 0 }, end },
      anchor: { line: 0, character: 0 },
      containers: [],
      containerKinds: [],
      depth: 0,
    }
  }

  const capSymbols = Array.from({ length: caps.outlineLines + 1 }, (_, index) => ({
    name: `n${index}`,
    kind: "Function",
    symbolKind: 12,
    range: { start: { line: index, character: 0 }, end: { line: index, character: 1 } },
    anchor: { line: index, character: 0 },
    containers: [],
    containerKinds: [],
    depth: 0,
  }))
  const lineCapped = compactSymbolOutline(capSymbols, 0)
  assert.equal(lineCapped.totalSymbols, caps.outlineLines + 1)
  assert.equal(lineCapped.outline.length, caps.outlineLines)
  assert.equal(lineCapped.truncated, true)
  const firstLine = compactSymbolOutline(capSymbols.slice(0, 1), 0).outline[0]
  assert(firstLine)
  const firstLineBytes = Buffer.byteLength(firstLine, "utf8")
  const oversized = compactSymbolOutline([
    { ...capSymbols[0], name: "x".repeat(caps.outlineChars) },
  ])
  assert.deepEqual(oversized.outline, [])
  assert.equal(oversized.truncated, true)
  const unicodeSymbol = { ...capSymbols[0], name: 'é😀"\\\n' }
  const unicodeLine = compactSymbolOutline([unicodeSymbol]).outline[0]
  assert(unicodeLine)
  const unicodeBytes = Buffer.byteLength(unicodeLine, "utf8")
  assert.equal(compactSymbolOutline([unicodeSymbol], 1, 80, unicodeBytes).outline.length, 1)
  assert.equal(compactSymbolOutline([unicodeSymbol], 1, 80, unicodeBytes - 1).outline.length, 0)
  const thirdLine = compactSymbolOutline([capSymbols[2]], 0).outline[0]
  assert(thirdLine)
  const prefix = compactSymbolOutline(
    [capSymbols[0], { ...capSymbols[1], name: "x".repeat(caps.outlineChars) }, capSymbols[2]],
    0,
    caps.outlineLines,
    firstLineBytes + Buffer.byteLength(thirdLine, "utf8"),
  )
  assert.deepEqual(prefix.outline, [firstLine, thirdLine])
  assert.equal(prefix.truncated, true)

  const anchor = (index: number, length = 1): SymbolAnchor => ({
    address: `file.ts:1:1::${"x".repeat(length)}${index}`,
    name: `symbol${index}`,
    kind: "Function",
    file: "file.ts",
    line: 1,
    character: 1,
  })
  const ordered = groupReferenceSites([
    { location: "a.ts:1:1", caller: anchor(1) },
    { location: "b.ts:2:1", caller: null },
    { location: "a.ts:3:1", caller: anchor(1) },
  ])
  assert.equal(ordered.groupsTotal, 2)
  assert.deepEqual(
    ordered.groups.map(({ caller, sites }) => [caller?.name ?? null, sites]),
    [
      ["symbol1", ["a.ts:1:1", "a.ts:3:1"]],
      [null, ["b.ts:2:1"]],
    ],
  )
  assert.equal(ordered.groupsTruncated, false)
  const groupedCap = groupReferenceSites(
    Array.from({ length: caps.referenceGroups + 1 }, (_, index) => ({
      location: `file.ts:${index + 1}:1`,
      caller: anchor(index),
    })),
  )
  assert.equal(groupedCap.groups.length, caps.referenceGroups)
  assert.equal(groupedCap.groupsTotal, caps.referenceGroups + 1)
  assert.equal(groupedCap.groupsTruncated, true)
  const charCap = groupReferenceSites([
    { location: "first.ts:1:1", caller: anchor(1) },
    { location: "second.ts:2:1", caller: anchor(2, caps.referenceGroupsChars) },
  ])
  assert.equal(charCap.groups.length, 1)
  assert.equal(charCap.groupsTruncated, true)

  // 1-based to 0-based conversion, including UTF-16 surrogate pairs.
  assert.deepEqual(toLspPosition("😀x\nvalue = 2\n", { line: 1, character: 4 }), {
    line: 0,
    character: 3,
  })
  assert.deepEqual(toLspPosition("😀x\nvalue = 2\n", { line: 2, character: 4 }), {
    line: 1,
    character: 3,
  })
  assert.match(
    (() => {
      try {
        toLspPosition("a\n", { line: 9, character: 1 })
        return ""
      } catch (error) {
        return (error as Error).message
      }
    })(),
    /Line 9 is out of bounds \(1-based; the file has 2 line\(s\)\)/,
  )
  assert.throws(() => toLspPosition("😀x\n", { line: 1, character: 5 }), /3 UTF-16 code unit/)

  // Edit application: ordering, overlap and bounds.
  assert.equal(
    applyTextEdits("alpha beta\n", [edit(0, 6, 0, 10, "gamma"), edit(0, 0, 0, 5, "first")]),
    "first gamma\n",
  )
  assert.equal(applyTextEdits("abc", [edit(0, 1, 0, 1, "X")]), "aXbc")
  assert.equal(applyTextEdits("abc", [edit(0, 1, 0, 3, "")]), "a")
  assert.throws(
    () => applyTextEdits("abcdef", [edit(0, 0, 0, 3, "x"), edit(0, 2, 0, 5, "y")]),
    /Overlapping text edits/,
  )
  assert.throws(
    () => applyTextEdits("abc", [edit(0, 0, 1, 0, "x")]),
    /Edit line 1 is out of bounds/,
  )
  assert.throws(() => applyTextEdits("abc", [edit(0, 2, 0, 1, "x")]), /end precedes start/)
  assert.throws(() => applyTextEdits("abc", [edit(0, 9, 0, 9, "x")]), /Edit character/)

  await writeFile(join(workspace, "one.py"), "old = 1\n")
  await writeFile(join(workspace, "two.py"), "old = 2\n")

  // Rejection: mixed shapes and resource operations.
  await assert.rejects(
    applyWorkspaceEdit(workspace, {
      changes: { [uri("one.py")]: [] },
      documentChanges: [],
    }),
    /both changes and documentChanges/,
  )
  await assert.rejects(applyWorkspaceEdit(workspace, { changes: {} }), /no changes/)
  await assert.rejects(
    applyWorkspaceEdit(workspace, {
      documentChanges: [
        {
          textDocument: { uri: "untitled:scratch", version: null },
          edits: [edit(0, 0, 0, 1, "x")],
        },
      ],
    }),
    /non-file URI/,
  )

  // File operations apply in order: create, then text-edit the created file.
  const created = await applyWorkspaceEdit(workspace, {
    documentChanges: [
      { kind: "create", uri: uri("made.py") },
      {
        textDocument: { uri: uri("made.py"), version: null },
        edits: [edit(0, 0, 0, 0, "x = 1\n")],
      },
    ],
  })
  assert.equal(created.totalEdits, 1)
  assert.deepEqual(created.operations, [
    { kind: "create", file: "made.py", uris: [uri("made.py")] },
  ])
  assert.equal(await readFile(join(workspace, "made.py"), "utf8"), "x = 1\n")

  // Rename, then text-edit the new path; the old path is gone.
  const renamed = await applyWorkspaceEdit(workspace, {
    documentChanges: [
      { kind: "rename", oldUri: uri("made.py"), newUri: uri("moved.py") },
      {
        textDocument: { uri: uri("moved.py"), version: null },
        edits: [edit(0, 0, 0, 1, "y")],
      },
    ],
  })
  assert.deepEqual(renamed.operations, [
    {
      kind: "rename",
      file: "moved.py",
      from: "made.py",
      to: "moved.py",
      uris: [uri("made.py"), uri("moved.py")],
    },
  ])
  assert.equal(await Bun.file(join(workspace, "made.py")).exists(), false)
  assert.equal(await readFile(join(workspace, "moved.py"), "utf8"), "y = 1\n")

  const deleted = await applyWorkspaceEdit(workspace, {
    documentChanges: [{ kind: "delete", uri: uri("moved.py") }],
  })
  assert.deepEqual(deleted.operations, [
    { kind: "delete", file: "moved.py", uris: [uri("moved.py")] },
  ])
  assert.equal(await Bun.file(join(workspace, "moved.py")).exists(), false)

  // Options and validation for file operations.
  await assert.rejects(
    applyWorkspaceEdit(workspace, { documentChanges: [{ kind: "create", uri: uri("one.py") }] }),
    /File already exists: one\.py/,
  )
  const ignored = await applyWorkspaceEdit(workspace, {
    documentChanges: [
      { kind: "create", uri: uri("one.py"), options: { ignoreIfExists: true } },
      {
        textDocument: { uri: uri("one.py"), version: null },
        edits: [edit(0, 0, 0, 0, "")],
      },
    ],
  })
  assert.equal(ignored.operations.length, 0)
  await assert.rejects(
    applyWorkspaceEdit(workspace, {
      documentChanges: [{ kind: "delete", uri: uri("gone.py") }],
    }),
    /File does not exist: gone\.py/,
  )
  await assert.rejects(
    applyWorkspaceEdit(workspace, {
      documentChanges: [{ kind: "rename", oldUri: uri("missing.py"), newUri: uri("other.py") }],
    }),
    /File does not exist: missing\.py/,
  )
  await assert.rejects(
    applyWorkspaceEdit(workspace, {
      documentChanges: [
        { kind: "create", uri: pathToFileURL(join(workspace, "..", "escape.py")).href },
      ],
    }),
    /escapes the workspace/,
  )
  await writeFile(join(workspace, "over.py"), "keep\n")
  await applyWorkspaceEdit(workspace, {
    documentChanges: [{ kind: "create", uri: uri("over.py"), options: { overwrite: true } }],
  })
  assert.equal(await readFile(join(workspace, "over.py"), "utf8"), "")
  await rm(join(workspace, "over.py"))

  // Legacy changes map applies to disk.
  const legacy = await applyWorkspaceEdit(workspace, {
    changes: { [uri("one.py")]: [edit(0, 0, 0, 3, "new")] },
  })
  assert.equal(legacy.totalEdits, 1)
  assert.equal(await readFile(join(workspace, "one.py"), "utf8"), "new = 1\n")

  // Drift guard: content synced to the server no longer matches disk.
  await assert.rejects(
    applyWorkspaceEdit(
      workspace,
      {
        documentChanges: [
          {
            textDocument: { uri: uri("one.py"), version: null },
            edits: [edit(0, 0, 0, 3, "zzz")],
          },
        ],
      },
      { synced: () => "stale = 1\n" },
    ),
    /changed on disk since the language server read it/,
  )
  assert.equal(await readFile(join(workspace, "one.py"), "utf8"), "new = 1\n")

  // Write failure rolls back files that were already written in the same edit.
  await chmod(join(workspace, "two.py"), 0o400)
  await assert.rejects(
    applyWorkspaceEdit(workspace, {
      documentChanges: [
        {
          textDocument: { uri: uri("one.py"), version: null },
          edits: [edit(0, 0, 0, 3, "first")],
        },
        {
          textDocument: { uri: uri("two.py"), version: null },
          edits: [edit(0, 0, 0, 3, "second")],
        },
      ],
    }),
    /Failed to apply workspace edit for two\.py.*rolled back/,
  )
  assert.equal(await readFile(join(workspace, "one.py"), "utf8"), "new = 1\n")
  assert.equal(await readFile(join(workspace, "two.py"), "utf8"), "old = 2\n")
  await chmod(join(workspace, "two.py"), 0o600)

  console.log(
    "PASS edit text math (terminators, UTF-16, ordering, overlap, bounds), workspace file operations, rejection rules, legacy changes, drift guard and write rollback",
  )
} finally {
  await rm(workspace, { recursive: true, force: true })
}
