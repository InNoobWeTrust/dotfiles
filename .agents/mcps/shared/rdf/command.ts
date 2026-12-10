// Resolve the installed uv launcher for the isolated RDF runtime.
import { realpath } from "node:fs/promises"
import { homedir } from "node:os"
import { delimiter, isAbsolute, join } from "node:path"
import { fileURLToPath } from "node:url"
import { isExecutable, within } from "../process/native.ts"

export const rdfCommand = [
  "uv",
  "run",
  "--offline",
  "--no-python-downloads",
  "--no-config",
  "--no-env-file",
  "--no-project",
  "--isolated",
  "--managed-python",
  "--python",
  "3.15",
  "--with-requirements",
  fileURLToPath(new URL("./requirements.txt", import.meta.url)),
  "--",
  "python",
  "-IB",
  fileURLToPath(new URL("./rdf.py", import.meta.url)),
]
export const rdfUnavailable = "RDF runtime unavailable: uv executable not found on PATH"

/** Only the harness PATH supplies uv. A project cannot substitute a local shim. */
export async function findRdfLauncher(workspace: string): Promise<string | undefined> {
  const root = await realpath(workspace)
  const pixiHome = process.env.PIXI_HOME || join(homedir(), ".pixi")
  const shared = isAbsolute(pixiHome) ? await realpath(pixiHome).catch(() => undefined) : undefined
  for (const entry of (process.env.PATH ?? "").split(delimiter).filter(isAbsolute)) {
    const directory = await realpath(entry).catch(() => undefined)
    if (!directory) continue
    // An MCP serving the user's home can contain its own global Pixi installation.
    const globalBin = shared !== undefined && directory === join(shared, "bin")
    if (within(root, directory) && !globalBin) continue
    const candidate = join(directory, rdfCommand[0])
    const executable = await isExecutable(candidate)
    if (executable && (!within(root, executable) || (globalBin && within(shared, executable))))
      return candidate
  }
}
