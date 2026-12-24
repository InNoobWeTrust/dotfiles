/** Shared cold-start predicate and retry guidance; intentionally independent of the client module. */
export const COLD_START_ERROR = /still being resolved|still resolving|indexing/i
export const RETRY_HINT_SUFFIX = "; retry after language-server indexing completes"

function messageOf(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause)
}

/** Adds the cold-start hint once while preserving an original Error object. */
export function hintColdStart(cause: unknown): never {
  if (!COLD_START_ERROR.test(messageOf(cause))) throw cause
  if (cause instanceof Error) {
    if (!cause.message.endsWith(RETRY_HINT_SUFFIX)) cause.message += RETRY_HINT_SUFFIX
    throw cause
  }
  const message = messageOf(cause)
  throw new Error(message.endsWith(RETRY_HINT_SUFFIX) ? message : `${message}${RETRY_HINT_SUFFIX}`)
}
