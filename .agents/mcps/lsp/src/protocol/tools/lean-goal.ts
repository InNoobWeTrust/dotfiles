import { z } from "zod@4"
import { extname } from "node:path"
import type { McpServer } from "@modelcontextprotocol/sdk@1/server/mcp.js"
import { leanGoalDigest, positionParams } from "../../language-service/protocol/semantics.ts"
import type { AcquiredSession } from "../../language-service/sessions.ts"
import { toLspPosition } from "../../workspace/edits.ts"
import {
  error,
  lspFailure,
  positionShape,
  providerFailure,
  providerResult,
  readOnly,
  result,
  type ToolContext,
  validateTarget,
} from "./context.ts"

export function registerLeanGoalTool(server: McpServer, context: ToolContext) {
  server.registerTool(
    "lean_goal",
    {
      description:
        "Read the Lean 4 goal state at a 1-based position in a .lean file via $/lean/plainGoal. Returns a one-element array with the server's verbatim rendered text and structured goals; no goal reports null/empty with a note. Set term_goal to also request $/lean/plainTermGoal.",
      inputSchema: {
        ...positionShape,
        term_goal: z
          .boolean()
          .default(false)
          .describe("Also request $/lean/plainTermGoal and return its result verbatim."),
      },
      annotations: readOnly,
    },
    async ({ file: target, line, character, term_goal }) => {
      try {
        const validated = await validateTarget(context.cwd, target)
        toLspPosition(validated.content, { line, character })
        if (extname(validated.path) !== ".lean") throw new Error("lean_goal requires a .lean file")
      } catch (cause) {
        return error(cause)
      }
      let acquired: AcquiredSession
      try {
        acquired = await context.sessions.acquire(target)
      } catch (cause) {
        return result([lspFailure(cause, "unavailable")])
      }
      try {
        const position = toLspPosition(acquired.content, { line, character })
        const params = positionParams(acquired.file.uri, position)
        const goal = leanGoalDigest(await acquired.session.client.call("$/lean/plainGoal", params))
        const termGoal = term_goal
          ? await acquired.session.client.call("$/lean/plainTermGoal", params)
          : undefined
        const empty =
          (goal.rendered === null || goal.rendered === "") &&
          goal.goals.length === 0 &&
          (!term_goal || termGoal === null || termGoal === undefined)
        const data = {
          rendered: goal.rendered,
          goals: goal.goals,
          ...(term_goal ? { termGoal: termGoal ?? null } : {}),
          ...(empty ? { note: "No goal at this position." } : {}),
        }
        return result([providerResult(acquired.session.recipeId, data, "pull")])
      } catch (cause) {
        return result([providerFailure(acquired.session.recipeId, cause)])
      }
    },
  )
}
