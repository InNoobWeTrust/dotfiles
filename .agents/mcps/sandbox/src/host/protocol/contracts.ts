/** Host sandbox schemas, resource budgets and wire output types; no launch or process effects. */
import { z } from "zod@4"
import path from "node:path"

export type SandboxMode = "ro" | "pure" | "rw"
const positiveInteger = z.number().int().positive().max(Number.MAX_SAFE_INTEGER)
const limitsObjectSchema = z
  .object({
    wallTimeMs: positiveInteger.max(2147483647),
    cpuSeconds: positiveInteger,
    cpuHardSeconds: positiveInteger,
    maxFileBytes: positiveInteger.multipleOf(1024),
    maxOpenFiles: positiveInteger,
    coreBytes: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER).multipleOf(1024),
    maxProcesses: positiveInteger.optional(),
    addressSpaceBytes: positiveInteger.multipleOf(1024).optional(),
  })
  .strict()
export const limitsSchema = limitsObjectSchema.refine(
  (value) => value.cpuSeconds <= value.cpuHardSeconds,
  "cpuSeconds must not exceed cpuHardSeconds",
)
export type ResourceLimits = z.infer<typeof limitsSchema>
export const defaultLimits: ResourceLimits = {
  wallTimeMs: 120000,
  cpuSeconds: 60,
  cpuHardSeconds: 120,
  maxFileBytes: 100 * 1024 * 1024,
  maxOpenFiles: 256,
  coreBytes: 0,
}
export const inputSchema = {
  command: z.string().min(1).describe("Shell command to execute in the selected sandbox."),
  workdir: z
    .string()
    .refine(path.isAbsolute, "workdir must be absolute")
    .optional()
    .describe("Absolute directory; explicitly set for multiple or ambiguous roots."),
  limits: limitsObjectSchema
    .partial()
    .optional()
    .describe("Invocation-only budgets; human permission is required to raise defaults."),
}

export const outputSchema = {
  exitCode: z.number().int().nullable(),
  stdoutPath: z.string().nullable(),
  stderrPath: z.string().nullable(),
  stdoutBytes: z.number().int().nonnegative(),
  stderrBytes: z.number().int().nonnegative(),
  stdout: z.string(),
  stderr: z.string(),
  workdir: z.string().nullable(),
  workdirSource: z.string().nullable(),
  error: z.string().optional(),
  restrictionHint: z.string().optional(),
  limits: limitsSchema.optional(),
  limitsApplied: z.boolean().optional(),
  termination: z.enum(["exited", "signal", "timeout", "setup_error", "execution_error"]).optional(),
  signal: z.string().nullable().optional(),
  truncated: z.object({ stdout: z.boolean(), stderr: z.boolean() }).optional(),
}
export type SandboxOutput = z.infer<z.ZodObject<typeof outputSchema>>
export type ExecutionOutput = Omit<SandboxOutput, "workdir" | "workdirSource">
