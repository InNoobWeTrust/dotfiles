import { stat } from "node:fs/promises"
import { dirname, join } from "node:path"
import { within } from "../../../../shared/process/native.ts"
import type { Recipe } from "./contracts.ts"

async function isFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

/**
 * Finds the nearest directory from the file upward to the workspace root that
 * contains one of the recipe's root markers. Falls back to the workspace root
 * when the recipe has no markers or no marker file exists in the workspace.
 */
export async function detectProjectRoot(
  recipe: Recipe,
  absoluteFile: string,
  workspaceRoot: string,
): Promise<string> {
  if (!recipe.rootMarkers || recipe.rootMarkers.length === 0) return workspaceRoot
  let directory = dirname(absoluteFile)
  while (within(workspaceRoot, directory)) {
    for (const marker of recipe.rootMarkers) {
      if (await isFile(join(directory, marker))) return directory
    }
    if (directory === workspaceRoot) break
    const parent = dirname(directory)
    if (parent === directory) break
    directory = parent
  }
  return workspaceRoot
}
