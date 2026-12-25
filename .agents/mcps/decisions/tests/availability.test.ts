import { afterEach, expect, test } from "bun:test"
import { discoverProviders } from "../src/evaluation/providers/availability.ts"
import { MODEL, FALLBACK_MODEL, SECOND_FREE_MODEL, CLOUDFLARE_MODEL, GPT_MODEL, OPENROUTER_ENDPOINT } from "../src/evaluation/providers/config.ts"
import type { DecisionModel, ResponsePayload } from "../src/evaluation/schema.ts"

const originalFetch = globalThis.fetch
afterEach(() => { globalThis.fetch = originalFetch })
const zenEnv = { OPENCODE_API_KEY: "fake-zen-key" }
const bothEnv = { ...zenEnv, OPENROUTER_API_KEY: "fake-router-key" }
// Unit coverage for discovery's own safety boundaries. Actual Zod parsing and
// OpenRouter model validation run in the real-launcher E2E tests.
const validate = (text: string, _model?: DecisionModel): ResponsePayload => JSON.parse(text)
function success(model: DecisionModel) {
  const result: ResponsePayload = { model, answers: { q0: { type: "choice", choice: "a", probabilities: { a: 0.5, b: 0.5 } } } }
  return new Response(JSON.stringify(result))
}
test("missing or invalid configuration sends no requests and cannot enable evaluate", async () => {
  let calls = 0
  globalThis.fetch = async () => { calls++; throw new Error("No HTTP permitted") }
  const missing = await discoverProviders(validate, {})
  expect(missing.evaluateAvailable).toBe(false)
  expect(Object.values(missing.providers).every(provider => provider.status === "unconfigured")).toBe(true)
  const invalid = await discoverProviders(validate, { CLOUDFLARE_ACCOUNT_ID: "invalid", CLOUDFLARE_API_TOKEN: "fake-token" })
  expect(invalid.providers.cloudflare.status).toBe("unconfigured")
  expect(invalid.evaluateAvailable).toBe(false)
  expect(calls).toBe(0)
})
for (const [zenStatus, routerStatus, enabled, classification] of [
  [200, 200, true, "available"], [429, 200, true, "rate_limited"],
  [401, 200, false, "unauthorized"], [403, 200, false, "unauthorized"],
  [500, 200, false, "http_error"], [429, 401, false, "rate_limited"],
] as const) {
  test(`discovery gate: Zen ${zenStatus}, OpenRouter ${routerStatus}`, async () => {
    let calls = 0
    globalThis.fetch = async (url, init) => {
      calls++
      const zen = String(url).includes("opencode.ai")
      const status = zen ? zenStatus : routerStatus
      expect(init?.method).toBe("POST")
      expect(init?.redirect).toBe("error")
      expect(new Headers(init?.headers).get("authorization")).toBe(zen ? "Bearer fake-zen-key" : "Bearer fake-router-key")
      const body = JSON.parse(init!.body as string)
      expect(body.state).toBe("Public startup availability probe. No user data.")
      expect(Object.keys(body.questions)).toEqual(["q0"])
      expect(Object.keys(body.questions.q0.criteria)).toEqual(["a", "b"])
      if (!zen) expect(String(url)).toBe(OPENROUTER_ENDPOINT)
      return status === 200 ? success(body.model) : new Response("private error body", { status })
    }
    const result = await discoverProviders(validate, bothEnv)
    expect(result.evaluateAvailable).toBe(enabled)
    expect(result.providers.zen.status).toBe(classification)
    expect(result.providers.zen.httpStatus).toBe(zenStatus)
    expect(calls).toBe(5)
    expect(JSON.stringify(result)).not.toContain("private error body")
  })
}
test("legacy Cloudflare credentials do not configure any fallback", async () => {
  let calls = 0
  globalThis.fetch = async () => { calls++; return success(FALLBACK_MODEL) }
  const result = await discoverProviders(validate, { CLOUDFLARE_ACCOUNT_ID: "a".repeat(32), CLOUDFLARE_API_TOKEN: "fake-cf-token" })
  expect(Object.values(result.providers).every(provider => !provider.available)).toBe(true)
  expect(result.evaluateAvailable).toBe(false)
  expect(calls).toBe(0)
})
for (const payload of [
  { model: MODEL, answers: {} },
  { model: MODEL, answers: { q0: { type: "choice", choice: "c" } } },
  { model: "wrong", answers: { q0: { type: "choice", choice: "a" } } },
  { model: MODEL, answers: { q0: { type: "choice", choice: "a" }, extra: {} } },
]) {
  test(`invalid probe contract fails closed: ${JSON.stringify(payload)}`, async () => {
    globalThis.fetch = async () => new Response(JSON.stringify(payload))
    const result = await discoverProviders(validate, zenEnv)
    expect(result.providers.zen.status).toBe("invalid_response")
    expect(result.evaluateAvailable).toBe(false)
  })
}
test("validator exceptions and oversized replies fail closed", async () => {
  globalThis.fetch = async () => success(MODEL)
  const rejected = await discoverProviders(() => { throw new Error("schema mismatch") }, zenEnv)
  expect(rejected.providers.zen.status).toBe("invalid_response")
  let validated = false
  let cancelled = false
  globalThis.fetch = async () => new Response(new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array(16385)) },
    cancel() { cancelled = true },
  }))
  const oversized = await discoverProviders((text, model) => { validated = true; return validate(text, model) }, zenEnv)
  expect(oversized.providers.zen.status).toBe("invalid_response")
  expect(oversized.evaluateAvailable).toBe(false)
  expect(validated).toBe(false)
  expect(cancelled).toBe(true)
})
test("network failure is sanitized and never enables evaluate", async () => {
  globalThis.fetch = async () => { throw new Error("private network detail") }
  const result = await discoverProviders(validate, zenEnv)
  expect(result.providers.zen.status).toBe("unreachable")
  expect(result.evaluateAvailable).toBe(false)
  expect(JSON.stringify(result)).not.toContain("private network detail")
})
test("five stalled probes run concurrently and abort at the four-second bound", async () => {
  let calls = 0
  globalThis.fetch = async (_url, init) => {
    calls++
    return new Promise<Response>((_resolve, reject) => {
      const signal = init!.signal!
      if (signal.aborted) reject(signal.reason)
      else signal.addEventListener("abort", () => reject(signal.reason), { once: true })
    })
  }
  const start = performance.now()
  const result = await discoverProviders(validate, bothEnv)
  expect(calls).toBe(5)
  expect(performance.now() - start).toBeGreaterThanOrEqual(3900)
  expect(performance.now() - start).toBeLessThan(5500)
  expect(Object.values(result.providers).every(provider => provider.status === "unreachable")).toBe(true)
  expect(result.evaluateAvailable).toBe(false)
}, 6000)
test("caller abort terminates all five probes without retry", async () => {
  const controller = new AbortController()
  let calls = 0
  globalThis.fetch = async (_url, init) => {
    calls++
    init!.signal!.throwIfAborted()
    throw new Error("Expected already-aborted signal")
  }
  controller.abort()
  const result = await discoverProviders(validate, bothEnv, controller.signal)
  expect(calls).toBe(5)
  expect(Object.values(result.providers).every(provider => provider.status === "unreachable")).toBe(true)
})
test("OpenRouter rate limits do not create provider cooldown state", async () => {
  let calls = 0
  globalThis.fetch = async url => {
    calls++
    return String(url).includes("opencode.ai") ? success(MODEL) : new Response("", { status: 429, headers: { "retry-after": "60" } })
  }
  const first = await discoverProviders(validate, bothEnv)
  expect(first.providers.perplexity.status).toBe("rate_limited")
  expect(calls).toBe(5)
  const second = await discoverProviders(validate, bothEnv)
  expect(calls).toBe(10)
  expect(second.providers.perplexity.status).toBe("rate_limited")
  expect(second.providers.perplexity).not.toHaveProperty("retryAt")
})
for (const [perplexityStatus, antdigitalStatus, cloudflareStatus, gptStatus, enabled] of [
  [200, 401, 401, 401, true], [429, 200, 401, 401, true],
  [429, 429, 200, 401, true], [429, 429, 429, 200, true],
  [401, 200, 200, 200, false], [429, 401, 200, 200, false],
  [429, 429, 401, 200, false], [429, 429, 429, 429, false],
] as const) {
  test(`five-route discovery gate ${perplexityStatus}/${antdigitalStatus}/${cloudflareStatus}/${gptStatus}`, async () => {
    let calls = 0
    globalThis.fetch = async (url, init) => {
      calls++
      const model = JSON.parse(String(init!.body)).model as DecisionModel
      const status = model === MODEL ? 429 : model === FALLBACK_MODEL ? perplexityStatus : model === SECOND_FREE_MODEL ? antdigitalStatus : model === CLOUDFLARE_MODEL ? cloudflareStatus : gptStatus
      if (model !== MODEL) {
        expect(String(url)).toBe(OPENROUTER_ENDPOINT)
        expect(new Headers(init!.headers).get("authorization")).toBe("Bearer fake-router-key")
      }
      return status === 200 ? success(model) : new Response("private", { status })
    }
    const result = await discoverProviders(validate, bothEnv)
    expect(result.evaluateAvailable).toBe(enabled)
    expect(calls).toBe(5)
    expect(result.providers.perplexity.httpStatus).toBe(perplexityStatus)
    expect(result.providers.antdigital.httpStatus).toBe(antdigitalStatus)
    expect(result.providers.cloudflare.httpStatus).toBe(cloudflareStatus)
    expect(result.providers.gpt.httpStatus).toBe(gptStatus)
  })
}
test("OpenRouter credentials alone cannot enable evaluation", async () => {
  globalThis.fetch = async (_url, init) => success(JSON.parse(String(init!.body)).model)
  const result = await discoverProviders(validate, { OPENROUTER_API_KEY: "fake-router-key" })
  expect(result.evaluateAvailable).toBe(false)
  expect(result.providers.perplexity.available).toBe(true)
  expect(result.providers.antdigital.available).toBe(true)
  expect(result.providers.cloudflare.available).toBe(true)
  expect(result.providers.gpt.available).toBe(true)
})
