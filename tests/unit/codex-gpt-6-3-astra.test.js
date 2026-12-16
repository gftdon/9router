// LP-044: Codex GPT-6.3 Astra.
// The ChatGPT backend answered `gpt-6.3-astra` with 400 model_not_in_accessible_catalog
// for the 0.167.1 client identity. Upstream v0.6.2 (07f4f3ac) now registers it (Lite
// shape, identity 0.177.1) and prices the base id; LP-044 keeps what upstream lacks:
// the Codex catalog context windows (context_window 272000, max_context_window 872000)
// and the price of the [1m] id (no row → billed $0).
import { afterEach, describe, expect, it, vi } from "vitest";

import { CodexExecutor } from "../../open-sse/executors/codex.js";
import { getModelsByProviderId } from "../../open-sse/config/providerModels.js";
import { getCapabilitiesForModel } from "../../open-sse/providers/capabilities.js";
import { calculateCostFromTokens, getPricingForModel } from "../../open-sse/providers/pricing.js";
import { getThinkingLevels } from "../../open-sse/providers/thinkingLevels.js";
import * as proxyFetchModule from "../../open-sse/utils/proxyFetch.js";

const credentials = { connectionId: "fixture", accessToken: "fixture-token" };
afterEach(() => vi.restoreAllMocks());

describe("LP-044 Codex gpt-6.3-astra", () => {
  it("is listed (upstream registry, Lite shape per the Codex catalog) with an [1m] variant", () => {
    const models = getModelsByProviderId("codex");
    const base = models.find((m) => m.id === "gpt-6.3-astra");
    const extended = models.find((m) => m.id === "gpt-6.3-astra[1m]");
    expect(base?.responsesLite).toBe(true);
    expect(extended?.upstreamModelId).toBe("gpt-6.3-astra");
  });

  it("reports the Codex context windows, not the 1.05M API window", () => {
    expect(getCapabilitiesForModel("codex", "gpt-6.3-astra")).toMatchObject({
      vision: true, reasoning: true, thinkingFormat: "openai", contextWindow: 272000, maxOutput: 128000,
    });
    expect(getCapabilitiesForModel("codex", "gpt-6.3-astra(high)").contextWindow).toBe(272000);
    expect(getCapabilitiesForModel("codex", "gpt-6.3-astra[1m]").contextWindow).toBe(872000);
  });

  it("accepts the Codex catalog effort levels (low…max)", () => {
    expect(getThinkingLevels("codex", "gpt-6.3-astra")).toEqual(["low", "medium", "high", "xhigh", "max"]);
  });

  it("bills OpenAI's published rates, including suffixed ids", () => {
    const expected = { input: 8, cached: 0.4, output: 40, cache_creation: 10 };
    for (const id of ["gpt-6.3-astra", "gpt-6.3-astra[1m]", "gpt-6.3-astra(high)", "gpt-6.3-astra-high"]) {
      expect(getPricingForModel("codex", id), id).toMatchObject(expected);
    }
  });

  it("switches the whole request to the long-context tier above 272K input", () => {
    const pricing = getPricingForModel("codex", "gpt-6.3-astra");
    const short = calculateCostFromTokens({ prompt_tokens: 200000, cached_tokens: 100000, completion_tokens: 1000 }, pricing);
    expect(short).toBeCloseTo(100000 * 8e-6 + 100000 * 0.4e-6 + 1000 * 40e-6, 9);
    const long = calculateCostFromTokens({ prompt_tokens: 300000, cached_tokens: 100000, completion_tokens: 1000 }, pricing);
    expect(long).toBeCloseTo(200000 * 16e-6 + 100000 * 0.8e-6 + 1000 * 60e-6, 9);
  });

  it("sends gpt-6.3-astra[1m] as gpt-6.3-astra with a >= 0.177.0 Codex identity", async () => {
    const fetchMock = vi.spyOn(proxyFetchModule, "proxyAwareFetch").mockResolvedValue({
      ok: true, status: 200, headers: new Map(),
    });
    await new CodexExecutor().execute({
      model: "gpt-6.3-astra[1m]",
      body: { model: "gpt-6.3-astra[1m]", input: "hello", instructions: "Do the task" },
      stream: true,
      credentials,
    });
    const [url, options] = fetchMock.mock.calls[0];
    const body = JSON.parse(options.body);
    expect(url).toBe("https://chatgpt.com/backend-api/codex/responses");
    const [major, minor] = options.headers.version.split(".").map(Number);
    expect(major > 0 || minor >= 177).toBe(true);
    expect(options.headers["User-Agent"]).toBe(`codex_cli_rs/${options.headers.version}`);
    expect(options.headers["x-openai-internal-codex-responses-lite"]).toBe("true");
    expect(body.model).toBe("gpt-6.3-astra");
  });
});
