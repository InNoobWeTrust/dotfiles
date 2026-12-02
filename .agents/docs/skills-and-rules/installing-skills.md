# Installing Skills via `npx skills add`

Use the `skills` CLI to quickly install and update agent skills from this repository into any project workspace.

---

## Quick Start

To start installation from this repository, run the following command.

```bash
npx skills add InNoobWeTrust/dotfiles
```

To install `investigation` for code exploration or diagnosis, select the package by name.

```bash
npx skills add InNoobWeTrust/dotfiles --skill investigation
```

---

## How `npx skills add` Works

The `skills` CLI discovers packages with a `SKILL.md` entry point and valid frontmatter. See the [Agent Skills standard](https://agentskills.io).

When you run `npx skills add`:
1. It locates the skill directories under `.agents/skills/`.
2. It copies the requested skill folder(s) (including `SKILL.md`, `scripts/`, `references/`, and `assets/`) into your workspace's skill directory (e.g., `.agents/skills/` or `.claude/skills/`).
3. Your AI agent harness automatically detects and makes the skill available during agent interactions.

---

## Using project rules with installed skills

Each installed skill carries its workflow and safeguards. In a governed project, `AGENTS.md` can also point to local policies for execution, evidence and permissions. The CLI installs skill packages. Include the project rules and routing files separately when adopting that setup.

### Key Rule-Skill Interactions

| Rule (`.agents/rules/`) | Skill (`.agents/skills/`) | Pairing Benefit |
|---|---|---|
| `skill-use.md` | All skills | Index-first discovery plus binding execution of an activated skill's workflow steps, stops, and deliverables. |
| `code-quality.md` | `code-craft`, `database-engineering` (schema design) | Reuse-first quality baseline, design principles, and the test selection/persistence boundary during feature creation and refactoring. |
| `evidence.md` | `reviewer`, `browser-qa` | Requires artifact-independent criteria and machine-verifiable proof before claiming tasks are "done" or tests pass. |
| `authority.md` | `team-operating-model`, `subagent-dispatch` | Decision ownership, consequence-first safety, resource bounds, and mandatory human-in-the-loop triggers. |
| `git-safety.md` & `execution-safety.md` | `subagent-dispatch`, `devsecops` | Protects git status/staging, prevents destructive shell commands, and guards credentials. |

---

## Recommended Setup for Team Projects

When sharing or adopting skills across projects or teams:

1. **Install Skills**:
   Install the packages your team uses, then include those packages in the project’s `skills/INDEX`.

2. **Include `.agents/rules/`**:
   Copy or sync `.agents/rules/` (and `.agents/AGENTS.md`) into your repository root alongside `.agents/skills/`.

3. **Wire via `AGENTS.md`**:
   Ensure your harness entry point (`AGENTS.md` or `.agents/AGENTS.md`) references `rules/INDEX` and `skills/INDEX` so agents know when to load rules and skills.
