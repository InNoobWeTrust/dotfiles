// Fresh stdio MCP sessions with a private workspace and external-memory root.
import assert from "node:assert/strict"
import { mkdir, mkdtemp, realpath, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { Client } from "@modelcontextprotocol/sdk@1/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk@1/client/stdio.js"

type Response = Awaited<ReturnType<Client["callTool"]>>

export function decode<T = ReturnType<typeof JSON.parse>>(response: Response): T {
  const value = response as { content: { text: string }[] }
  const first = value.content[0]
  assert(first && typeof first.text === "string")
  assert.notEqual(response.isError, true, first.text)
  return JSON.parse(first.text) as T
}

export function decodeError(response: Response, pattern: RegExp): string {
  assert.equal(response.isError, true, `expected an error for ${pattern}`)
  const value = response as { content: { text: string }[] }
  const text = value.content[0]?.text ?? ""
  let message = text
  try {
    message = (JSON.parse(text) as { error: string }).error
  } catch {
    // SDK schema-validation failures arrive as protocol error text, not our JSON envelope.
  }
  assert.match(message, pattern)
  return message
}

export const call = (client: Client, name: string, args: Record<string, unknown>) =>
  client.callTool({ name, arguments: args })

export async function checked(client: Client, name: string, args: Record<string, unknown>) {
  return decode(await call(client, name, args))
}

export async function refused(
  client: Client,
  name: string,
  args: Record<string, unknown>,
  reason: RegExp,
) {
  decodeError(await call(client, name, args), reason)
}

export async function stdioWorkspace(prefix: string) {
  const workspace = await realpath(await mkdtemp(join(tmpdir(), prefix)))
  const home = join(workspace, "home")
  const xdg = join(workspace, "xdg")
  await mkdir(home, { recursive: true })
  await mkdir(xdg, { recursive: true })
  const entrypoint = resolve(import.meta.dir, "../bin/mcp-remote-memory")

  const transports: StdioClientTransport[] = []
  async function cleanup() {
    await Promise.allSettled(transports.map((transport) => transport.close()))
    await rm(workspace, { recursive: true, force: true })
  }

  async function connect(env: Record<string, string>) {
    // An independent child cache makes a real cold-server startup test possible;
    // reuse the same directory for a subsequent warm-cache offline suite run.
    const cache =
      process.env.REMOTE_MEMORY_E2E_SERVER_CACHE_DIR ?? process.env.BUN_INSTALL_CACHE_DIR
    const transport = new StdioClientTransport({
      command: entrypoint,
      args: [],
      cwd: workspace,
      env: {
        PATH: process.env.PATH ?? "",
        XDG_CACHE_HOME: process.env.XDG_CACHE_HOME ?? join(process.env.HOME ?? "", ".cache"),
        ...(cache ? { BUN_INSTALL_CACHE_DIR: cache } : {}),
        ...env,
      },
      stderr: "pipe",
    })
    transports.push(transport)
    transport.stderr?.on("data", (chunk: Buffer) => process.stderr.write(chunk))
    const client = new Client({ name: "remote-memory-e2e", version: "1" })
    await client.connect(transport)
    return client
  }
  return { workspace, home, xdg, connect, cleanup }
}
