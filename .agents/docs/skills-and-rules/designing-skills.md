# Designing a Skill from Scratch

### When to Create a Skill

Create a skill when reusable knowledge or a procedure improves a recurring task.
A rare task can justify a skill when the cost of a mistake is high. Check the
catalog first and extend an existing skill where it fits. Handle one-off tasks
directly.

### The Anatomy of a Skill

A skill needs a `SKILL.md`. Add reference or asset directories as the workflow needs them:

```
skills/<skill-name>/
├── SKILL.md                 # Main workflow document
├── references/              # Deep-dive guides loaded on demand (optional)
│   ├── <topic-1>.md
│   ├── <topic-2>.md
│   └── templates/          # Output templates (optional)
└── assets/                  # Data files, CSVs, images (optional)
```

### Keep Reusable Skills Portable and Self-Contained

Write reusable skills for the capability and workflow, not the author's current
machine or harness. “Use an existing solution” means discover and reuse what the
current environment provides; it does not mean require a particular integration.

- **Discover the interface:** Native harness tools, configured integrations and
  other authorized existing interfaces may satisfy the same capability. Read the
  available interface's contract rather than inventing a tool name or schema.
- **Keep the workflow self-contained:** Include the inputs, decision process,
  outputs, safety boundaries and unavailable-capability behavior needed to act
  without the author's chat or local setup. Do not require a machine-specific adapter.
- **Hand off by capability:** State the required work, inputs, output/evidence,
  authority and absence behavior, not another skill's identity or path. Preserve
  essential method details locally or as an actionable required-input contract;
  generic wording must not remove the original safety stops.
- **Separate deployment details:** Named servers, providers, credentials, local
  paths and exact API payloads belong in the relevant integration's documentation,
  not as prerequisites in a reusable skill or its routing pointers.
- **Check portability:** Walk through a harness with a native capability, one
  with a configured integration, and one without the capability. The workflow
  should remain usable or state its limitation without installing a replacement.
  Check the complete directory copied alone, including scripts/templates/catalogs,
  and confirm a sibling rename needs no operational edit to another skill.

For example, say “consult an available decision-support capability using its
documented interface,” not “load our decision-server adapter and call `evaluate`.”
A genuinely product-specific skill may name its required product, but declare
that scope explicitly rather than narrowing a generic request implicitly.

Concrete identities belong in installation/discovery maps, not reusable method
dependencies. See [Portable skill bundles](skill-portability.md) for the boundary,
semantic-preservation check and rename checklist.

### Writing the SKILL.md

Begin with YAML frontmatter delimited by `---`. The required `name` matches
the directory name. The `description` leads with the task that should activate
the skill. Include a nearby exclusion when it prevents incorrect selection.

```yaml
---
name: replay-import
description: "Replay a failed import from its saved checkpoint after the source has been repaired."
---
```

Write the body for the agent that has already selected the skill. State the
inputs, actions, observable outcome and applicable stops. Specify order when
one action depends on another. Include a checklist, example or common mistake
where it changes what the reader can do. Choose headings that suit the task.

For example, a scaffold that registers skills can define success as “every index
entry resolves to an installed skill directory.” If a required source directory
is missing, report which entry cannot be installed. These details let the reader
check both successful and interrupted setup.

A reusable skill keeps the safeguards needed to perform its workflow in its own
bundle. Keep governance rule files outside its dependencies.

### Quality Bar for Skills

Check that the intended reader can select the skill, complete its task, verify
the outcome and handle missing prerequisites. Use the portability checks above
for native, integrated and unavailable capabilities. Record which paths actually
ran and which were examined by walkthrough. Aim for a concise entry file. Move
detailed variants to references when they would distract readers on other paths.

### Skill References: When to Split

References are loaded on demand, not at skill load time. Move content to references when:

- It's only needed for certain variants of the task
- It's implementation detail rather than methodology
- It changes frequently (templates, checklists, domain-specific data)
- It's a sub-workflow that only triggers in specific conditions

For example, the `reviewer` entry routes a PR review and a post-lock cleanup assessment to different references. Only the PR route loads its applicable review lenses.

---
