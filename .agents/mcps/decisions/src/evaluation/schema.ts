// Evaluation input and provider-response contracts.
import { z } from "zod@4"

import { MODEL, FALLBACK_MODEL, SECOND_FREE_MODEL, CLOUDFLARE_MODEL, GPT_MODEL, OPENROUTER_RESPONSE_MODELS } from "./providers/config.ts"
export { MODEL, FALLBACK_MODEL } from "./providers/config.ts"
export type DecisionModel = typeof MODEL | typeof FALLBACK_MODEL | typeof SECOND_FREE_MODEL | typeof CLOUDFLARE_MODEL | typeof GPT_MODEL

const label = z.string().min(1).max(100)
const instructions = z.string().min(1).max(8000)
  .describe("Focused question; no chat/tool requests.")
const criterion = z.string().max(8000).nullable()
  .describe("Neutral option/scale point; null omits.")
const choiceCriteria = z.record(label, criterion).refine(
  (value) => Object.keys(value).length >= 1 && Object.keys(value).length <= 255,
  "Choice requires 1–255 options",
).describe("Neutral, comparable alternatives.")
const question = z.discriminatedUnion("type", [
  z.object({ type: z.literal("choice"), instructions, criteria: choiceCriteria }).strict(),
  z.object({
    type: z.literal("score"), instructions,
    criteria: z.array(criterion).min(2).max(10)
      .describe("2–10 ordered points; score 0..n-1."),
  }).strict(),
  z.object({
    type: z.literal("boolean"),
    instructions,
    criteria: z.object({ true: criterion.optional(), false: criterion.optional() }).strict().optional()
      .describe("Optional true/false descriptions; P(true), not verdict."),
  }).strict(),
])
export const evaluateSchema = z.object({
  state: z.string().min(1).max(64000).refine((value) => value.trim().length > 0, "State must not be blank")
    .describe("Self-contained facts, goals, constraints, evidence, unknowns; no chat/files/repo; no secrets."),
  questions: z.record(label, question).refine(
    (value) => Object.keys(value).length >= 1 && Object.keys(value).length <= 16,
    "Supply 1–16 questions",
  ).describe("1–16 named questions; choice=alternatives, score=scale, boolean=prob."),
  timeoutMs: z.number().int().min(1000).max(120000).default(20000)
    .describe("Timeout ms; default 20000."),
}).strict()

export type EvaluateArgs = z.infer<typeof evaluateSchema>

const probability = z.number().min(0).max(1)
const probabilities = z.record(z.string(), probability)
const responseSchema = z.object({
  model: z.enum([MODEL, FALLBACK_MODEL, SECOND_FREE_MODEL, CLOUDFLARE_MODEL, GPT_MODEL]),
  answers: z.record(z.string(), z.discriminatedUnion("type", [
    z.object({ type: z.literal("choice"), choice: z.string(), probabilities: probabilities.optional(), confidence: probability.optional() }),
    z.object({ type: z.literal("score"), score: z.number(), probabilities: probabilities.optional(), confidence: probability.optional() }),
    z.object({ type: z.literal("noul"), noul: probability }),
  ])),
  usage: z.object({
    input_tokens: z.number().nonnegative().optional(),
    output_tokens: z.number().nonnegative().optional(),
  }).optional(),
})

export type ResponsePayload = z.infer<typeof responseSchema>

/** Parse and validate raw input from the MCP tool call. Throws ZodError on invalid input. */
export function parseEvaluateInput(input: unknown): EvaluateArgs {
  return evaluateSchema.parse(input)
}

/** Parse raw HTTP response body as JSON and validate schema. Throws SyntaxError (invalid JSON) or ZodError (schema mismatch). */
export function parseResponseBody(rawText: string, expectedModel: DecisionModel = MODEL): ResponsePayload {
  const raw = JSON.parse(rawText)
  if (expectedModel !== MODEL) {
    const payload = responseSchema.extend({ model: z.string().refine(
      value => OPENROUTER_RESPONSE_MODELS[expectedModel].some(model => model === value),
      "Unexpected OpenRouter decision model",
    ) }).parse(raw)
    // Keep the exact upstream identity in response.json; expose the requested route.
    return { ...payload, model: expectedModel }
  }
  return responseSchema.extend({ model: z.literal(expectedModel) }).refine(
    value => Object.values(value.answers).every(answer => answer.type === "noul" || answer.probabilities !== undefined),
    "Native decision answers require probabilities",
  ).parse(raw)
}
