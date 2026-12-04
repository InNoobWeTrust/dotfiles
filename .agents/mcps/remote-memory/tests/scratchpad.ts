// Exercise the scratchpad resolver through independent real stdio servers in one private fixture.
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { chmod, mkdir, readFile, stat, symlink, writeFile } from "node:fs/promises"
import { join } from "node:path"
import type { Client } from "@modelcontextprotocol/sdk@1/client/index.js"

type Connect = (env: Record<string, string>) => Promise<Client>
const scratch = (client: Client, args: Record<string, unknown>) =>
  client.callTool({ name: "resolve_scratchpad", arguments: args })

export async function scratchpadCheck(workspace: string, connect: Connect) {
  const home = join(workspace, "home")
  const cache = join(workspace, "scratch-cache")
  const data = join(workspace, "scratch-data")
  const env = { HOME: home, XDG_CACHE_HOME: cache, XDG_DATA_HOME: data }
  const [client, peer] = await Promise.all([connect(env), connect(env)])
  const args = { repo_id: "project.one" }
  const repos = join(cache, "agent-scratch", "repos")
  const expected = { path: join(repos, args.repo_id), repo_id: args.repo_id }
  assert.equal((await scratch(client, args)).isError, true)
  await assert.rejects(stat(join(cache, "agent-scratch")), { code: "ENOENT" })
  const created = await Promise.all(
    [client, peer].map((c) => scratch(c, { ...args, create: true })),
  )
  for (const response of created) {
    assert.deepEqual(response.structuredContent, expected)
    assert.deepEqual(response.content, [{ type: "text", text: JSON.stringify(expected) }])
  }
  assert.equal((await stat(expected.path)).mode & 0o777, 0o700)
  const note = join(expected.path, "notes.txt")
  await writeFile(note, "keep")
  await checkCaseOnlyId(peer, repos)
  for (const create of [false, true]) {
    assert.deepEqual((await scratch(peer, { ...args, create })).structuredContent, expected)
  }
  assert.equal(await readFile(note, "utf8"), "keep")
  const other = await scratch(client, { repo_id: "project.two", create: true })
  assert.deepEqual(other.structuredContent, {
    path: join(repos, "project.two"),
    repo_id: "project.two",
  })
  await assert.rejects(stat(join(repos, "project.two", "notes.txt")), { code: "ENOENT" })
  await assert.rejects(stat(join(data, "agent-memory")), { code: "ENOENT" })
  const memory = await client.callTool({
    name: "resolve_root",
    arguments: { scope: "repository", ...args, create: true },
  })
  assert.equal(
    memory.structuredContent?.path,
    join(data, "agent-memory", "repos", args.repo_id, "private"),
  )
  for (const invalid of [{ repo_id: "../escape" }, { ...args, path: home }, {}]) {
    assert.equal((await scratch(client, { ...invalid, create: true })).isError, true)
  }
  await chmod(expected.path, 0o755)
  assert.equal((await scratch(peer, args)).isError, true)
  assert.equal((await stat(expected.path)).mode & 0o777, 0o755)
  await Promise.all([client.close(), peer.close()])
  await checkScratchLocations(workspace, connect)
}

async function checkCaseOnlyId(client: Client, repos: string) {
  const repo_id = "Project.one"
  const path = join(repos, repo_id)
  const marker = join(path, "notes.txt")
  const aliasesExistingId = existsSync(marker)
  assert.equal((await scratch(client, { repo_id })).isError, true)
  const created = await scratch(client, { repo_id, create: true })
  if (aliasesExistingId) {
    assert.equal(created.isError, true, "case-only ID must never resolve to the existing marker")
    assert.equal(created.structuredContent, undefined)
  } else {
    assert.deepEqual(created.structuredContent, { path, repo_id })
    await assert.rejects(readFile(marker), { code: "ENOENT" })
  }
}

async function checkScratchLocations(workspace: string, connect: Connect) {
  const home = join(workspace, "home")
  const fallback = join(home, ".cache", "agent-scratch", "repos", "fallback")
  for (const setting of ["relative-cache", ""]) {
    const client = await connect({ HOME: home, XDG_CACHE_HOME: setting })
    const response = await scratch(client, { repo_id: "fallback", create: true })
    assert.equal(response.structuredContent?.path, fallback)
    await client.close()
  }
  const cache = join(workspace, "unsafe-cache")
  const managed = join(cache, "agent-scratch")
  await mkdir(managed, { recursive: true, mode: 0o700 })
  await symlink(home, join(managed, "repos"))
  const client = await connect({ HOME: home, XDG_CACHE_HOME: cache })
  assert.equal((await scratch(client, { repo_id: "escape", create: true })).isError, true)
  await assert.rejects(stat(join(home, "escape")), { code: "ENOENT" })
  await client.close()
  const git = join(workspace, "scratch-worktree")
  await mkdir(join(git, ".git"), { recursive: true })
  const inGit = await connect({ HOME: home, XDG_CACHE_HOME: git })
  assert.equal((await scratch(inGit, { repo_id: "inside-git", create: true })).isError, true)
  await assert.rejects(stat(join(git, "agent-scratch")), { code: "ENOENT" })
  await inGit.close()
  console.log("PASS stdio scratchpad creation, reuse, separation, XDG fallback and unsafe paths")
}
