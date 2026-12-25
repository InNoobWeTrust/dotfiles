// Fixed provider endpoints, route identities and accepted upstream aliases.
export const ENDPOINT = "https://opencode.ai/zen/v1/systemone"
export const MODEL = "jev-1.13-free"
export const FALLBACK_MODEL = "perplexity/pplx-decider-v1.3:free"
export const SECOND_FREE_MODEL = "antdigital/lingdt-decision-fast-1.0:free"
export const CLOUDFLARE_MODEL = "cloudflare/clef-flash"
export const OPENROUTER_ENDPOINT = "https://openrouter.ai/api/alpha/decisions"
export const GPT_MODEL = "openai/gpt-6-luna-decisions"
// Exact catalog aliases, not prefixes: never accept another selected model.
export const OPENROUTER_RESPONSE_MODELS = {
  [FALLBACK_MODEL]: [FALLBACK_MODEL, "perplexity/pplx-decider-v1.3-20261112"],
  [SECOND_FREE_MODEL]: [SECOND_FREE_MODEL, "antdigital/lingdt-decision-fast-1.0-20261126"],
  [CLOUDFLARE_MODEL]: [CLOUDFLARE_MODEL],
  [GPT_MODEL]: [GPT_MODEL, "openai/gpt-6-luna-decisions-20261006"],
} as const
