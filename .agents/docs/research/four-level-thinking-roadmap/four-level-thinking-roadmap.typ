#set document(
  title: "Four-Level Thinking Roadmap: Complete Technique Catalog and Cross-Skill Audit",
  author: "Agent Setup Research Note (Source: Bàn Cờ Tư Duy, oFbxDwJyXWk)",
)

#set text(font: ("Noto Sans", "Libertinus Serif"), lang: "en", size: 9.5pt)
#set page(
  paper: "a4",
  margin: (x: 18mm, y: 19mm),
  numbering: "1 / 1",
  header: context {
    if counter(page).get().first() > 1 [
      #set text(size: 8pt, fill: luma(100))
      #grid(
        columns: (1fr, auto),
        [Four-Level Thinking Roadmap — Research & Cross-Skill Audit],
        [Source: YouTube `oFbxDwJyXWk`],
      )
      #line(length: 100%, stroke: 0.4pt + luma(200))
    ]
  },
)

#set par(leading: 0.65em, spacing: 0.7em, justify: false)
#set list(spacing: 0.35em)
#set enum(spacing: 0.35em)
#show raw: set text(font: ("DejaVu Sans Mono", "Noto Sans Mono"), size: 8.5pt)
#show raw.where(block: true): it => block(
  fill: luma(246),
  stroke: 0.5pt + luma(215),
  inset: 7pt,
  radius: 3pt,
  width: 100%,
  it,
)

#show heading: set block(above: 1.15em, below: 0.45em, sticky: true)
#show heading.where(level: 1): it => {
  v(0.3em)
  block(
    below: 0.6em,
    stroke: (bottom: 0.8pt + rgb("#2f5597")),
    inset: (bottom: 4pt),
    width: 100%,
    text(size: 13.5pt, weight: "bold", fill: rgb("#1f3b6e"), it.body),
  )
}
#show heading.where(level: 2): it => text(size: 11pt, weight: "bold", fill: rgb("#23497d"), it)
#show heading.where(level: 3): it => text(size: 9.8pt, weight: "bold", fill: luma(40), it)

#set table(
  stroke: 0.5pt + luma(195),
  inset: (x: 6pt, y: 4.5pt),
  fill: (x, y) => if y == 0 { rgb("#eef3fa") } else if calc.odd(y) { luma(252) } else { white },
)
#show table.cell.where(y: 0): set text(weight: "bold", size: 8.8pt, fill: rgb("#1f3b6e"))

#let callout(title, body, tint: rgb("#f3f6fb"), border: rgb("#2f5597")) = block(
  fill: tint,
  stroke: (left: 2.5pt + border, rest: 0.4pt + luma(220)),
  inset: 7pt,
  radius: 2pt,
  width: 100%,
  breakable: false,
)[
  #text(weight: "bold", fill: border, title)\
  #body
]

// Title block
#block(
  fill: rgb("#f5f8fc"),
  stroke: 0.6pt + rgb("#c8d6eb"),
  inset: 11pt,
  radius: 4pt,
  width: 100%,
)[
  #text(size: 16pt, weight: "bold", fill: rgb("#1a3563"))[Four-Level Thinking Roadmap]
  #linebreak()
  #text(size: 10.5pt, fill: luma(65))[Complete Technique Catalog (Levels 1–4, Modules 1–12) and Cross-Skill Integration Audit]
]

#v(0.4em)

#table(
  columns: (auto, 1fr),
  table.header([Reader Contract], [Details]),
  [Audience], [Agent-setup maintainers reviewing reasoning frameworks before editing `.agents/skills/`],
  [Purpose], [Preserve every technique, example, pitfall, and boundary from video `oFbxDwJyXWk`, and map each against existing `.agents/skills/` coverage before targeted skill upgrades],
  [Scope & Status], [Research-phase artifact (*not* authoritative runtime policy). Skill edits outside `technical-communication` remain unapplied pending user review.],
  [Primary Source], [Bàn Cờ Tư Duy, #link("https://www.youtube.com/watch?v=oFbxDwJyXWk")[_Learn to Think in 1 Hour: A 4-Level Roadmap From Basic to Advanced_] @bancotuduy2026fourlevel],
  [Transcript Caveat], [Vietnamese auto-generated captions retrieved via `youtube-transcript-api` (`1,552` lines); proper nouns (e.g., _Meadows_ transcribed as _Middles_, _Axelrod_ as _Axolotl_, _Morewedge_ as _Morwedge_) normalized to standard spellings while preserving spoken meaning and exact `[MM:SS]` timestamps. Secondary works cited by the speaker were not independently inspected from print editions.],
)

#v(0.4em)
#outline(title: [Contents], depth: 2, indent: 1.2em)

#include "details/01-clear-and-correct.typ"
#include "details/02-solve-and-ahead.typ"
#include "details/03-cross-skill-mapping.typ"

#heading(level: 1, numbering: none)[References & Attribution]
_Note on attribution:_ Entry `[1]` is the primary inspected video source; entries `[2]`–`[33]` are secondary works cited inside `[1]` whose original print editions were not independently inspected in this research note.

#bibliography("references.bib", title: none, style: "ieee")
