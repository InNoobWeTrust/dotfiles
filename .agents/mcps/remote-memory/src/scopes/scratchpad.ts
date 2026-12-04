// Resolve disposable project directories in the user's cache, validating each managed component.
import { lstatSync, mkdirSync, readdirSync, realpathSync, statSync } from "node:fs"
import { isAbsolute, join } from "node:path"
import { assertBaseOutsideGit } from "./scope.ts"

function configuredCacheHome(env: NodeJS.ProcessEnv): string {
  if (env.XDG_CACHE_HOME && isAbsolute(env.XDG_CACHE_HOME)) return env.XDG_CACHE_HOME
  if (!env.HOME || !isAbsolute(env.HOME))
    throw new Error("HOME must be absolute when XDG_CACHE_HOME is unset, empty or relative")
  return join(env.HOME, ".cache")
}

function privateDirectory(path: string, create: boolean): void {
  if (create) {
    try {
      mkdirSync(path, { mode: 0o700 })
    } catch (cause) {
      if (!(cause instanceof Error && "code" in cause && cause.code === "EEXIST")) throw cause
    }
  }
  const entry = lstatSync(path, { throwIfNoEntry: false })
  if (!entry) throw new Error(`scratchpad directory does not exist: ${path}`)
  if (!entry.isDirectory() || entry.uid !== process.geteuid?.() || (entry.mode & 0o777) !== 0o700)
    throw new Error(`scratchpad requires an owned directory with mode 0700 at ${path}`)
}

/** The caller supplies one validated repository ID; scratch contents belong to the caller. */
export function resolveScratchpad(repoId: string, create: boolean, env: NodeJS.ProcessEnv) {
  const home = configuredCacheHome(env)
  assertBaseOutsideGit(home)
  if (create) mkdirSync(home, { recursive: true, mode: 0o700 })
  const cache = realpathSync(home)
  const entry = statSync(cache)
  if (!entry.isDirectory() || entry.uid !== process.geteuid?.() || (entry.mode & 0o022) !== 0)
    throw new Error(
      `scratchpad needs an owned cache directory writable only by its owner: ${cache}`,
    )

  let parent = cache
  for (const component of ["agent-scratch", "repos"]) {
    parent = join(parent, component)
    privateDirectory(parent, create)
    assertBaseOutsideGit(parent)
  }
  const path = join(parent, repoId)
  privateDirectory(path, create)
  // A case-insensitive lookup can succeed for a different ID. Compare the stored directory entry.
  if (!readdirSync(parent).includes(repoId))
    throw new Error(`no scratchpad matches the exact repository ID: ${repoId}`)
  assertBaseOutsideGit(path)
  return { path, repo_id: repoId }
}
