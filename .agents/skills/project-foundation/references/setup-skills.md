# Skills as Executable Onboarding

Create a project-local `.agents/skills/setup/SKILL.md` when a project has ≥4 distinct setup actions, version drift issues, or host detection (skip if `uv run` / `make dev-up` / Dev Container / Nix flake suffices).

## Structure & phases

Frontmatter: `name: setup`, concise `description`.

| Phase | Goal | Example commands |
|---|---|---|
| **S1 — Detect** | OS, pkg mgr, existing installs | `uname -s`, `command -v uv bun docker` |
| **S2 — Install** | Missing prereqs only (ask before global pkg mgr / remote installers) | Repo-pinned installer or approved `curl` |
| **S3 — Bootstrap** | Project deps/setup | `uv sync`, `pixi install`, `bun install`, `make bootstrap` |
| **S4 — Verify** | Prove ready before coding | `make lint`, `make test` |

**Stops:** ask before installing global pkg mgrs · stop if verify fails · stop if already set up and user only asked to check.

## Bootstrap patterns

### Python (CPU vs. GPU)

| Condition | Orchestrator |
|---|---|
| GPU / CUDA / accelerator required | **Pixi** |
| CPU-only / pure data | **uv** |
| `pyproject.toml` with `[tool.pixi]` | **Single manifest**: `pixi` for Conda/GPU/binaries, `uv` for pure Python/CPU |
| Existing `pixi.toml` | Follow Pixi |
| Existing GPU project w/ `uv.lock` (no Pixi) | Follow existing tool unless user authorizes migration |

- **Single manifest:** PEP 621 `[project.dependencies]` / `[optional-dependencies]` / `[dependency-groups]` map directly into Pixi; CUDA/binary deps go in `[tool.pixi.dependencies]` (Pixi prefers Conda on overlap); `[tool.uv.sources]` specifies monorepo path/git sources.
- **uv:** `uv sync && uv run pytest tests/ -q`.
- **Pixi:** `pixi install && pixi task list && pixi run <task>` (never create parallel conda/mamba/bare-uv envs). Before claiming GPU works: confirm CUDA toolkit (locked or host driver compat), target platform config, and runtime detection (`torch.cuda.is_available()` → `True`).

### Node / Polyglot / Containers

- **Node/TS:** `bun install && bun run lint && bun run test`.
- **Polyglot:** `make bootstrap && make verify`.
- **Containers:** prefer existing devcontainer CLI (ask before global install), then `make dev-up`.

### HPC / restricted edge targets

**Discover read-only first**—never install, submit jobs, download images, or run workloads during discovery:
- **D1 Site context:** site policy/AUP · login vs. compute node · scheduler identity/version (`sbatch`/`qsub` presence alone ≠ proof) · `module avail`/drivers · network/install permissions · `$SCRATCH`/`$TMPDIR` purge policy · bind-mounts/UID · storage quotas · permitted image provenance/registry.
- **D2 Slurm:** `--partition`, `--gres`/`--gpus`, `--time`, `--array`, `afterok`, `squeue`/`sacct` flags are **site-specific**—get from site docs, never fabricate.
- **D3 Containers:** Singularity/Apptainer (verify provenance & user approval before build/SIF transfer), Docker (only if site permits). Verify bind-mounts, UID, and GPU bindings on an **allocated compute node** with explicit user auth; else mark unverified.
- **D4 Pixi lock on compute:** confirm install policy & `PIXI_CACHE_DIR` retention; keep `pixi.toml`/`pixi.lock` outside auto-purged scratch; stage offline packages via approved channels; cross-check CUDA constraint vs. node driver; smoke-test accelerator on an allocated compute node (else mark unverified).
- **D5 Credentials/sessions:** no committed tokens/keys; prefer site portal sessions; bind authorized tunnels to authorized interface only (never `0.0.0.0` by default); store tokens in env/site secret store.

## Verification & anti-patterns

- **Required:** prereqs on `PATH`, deps installed, fast check (`make lint`/`make test`) passes. **Optional:** `make dev`/`make dev-up` + local services.
- **Anti-patterns:** README-only setup prose · silent global installs · interactive prompts · skipping verification.
- Register created `setup` skill in project `skills/INDEX`.

Refs: [Pixi pyproject.toml](https://pixi.prefix.dev/latest/python/pyproject_toml/) · [Thoughtworks Radar](https://www.thoughtworks.com/radar) · [project-foundation](../SKILL.md).
