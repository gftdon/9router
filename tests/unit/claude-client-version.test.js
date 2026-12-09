import { beforeEach, describe, expect, it, vi } from "vitest";

const { fetchMock } = vi.hoisted(() => ({ fetchMock: vi.fn() }));
vi.mock("../../open-sse/utils/proxyFetch.js", () => ({ proxyAwareFetch: fetchMock }));
vi.mock("../../open-sse/executors/index.js", async () => {
  const { DefaultExecutor } = await import("../../open-sse/executors/default.js");
  return { getExecutor: (provider) => new DefaultExecutor(provider) };
});
vi.mock("../../open-sse/utils/requestLogger.js", () => ({
  createRequestLogger: async () => ({
    logClientRawRequest: vi.fn(), logRawRequest: vi.fn(), logTargetRequest: vi.fn(),
    logProviderResponse: vi.fn(), logConvertedResponse: vi.fn(), logError: vi.fn(),
  }),
}));
vi.mock("@/lib/usageDb.js", () => ({
  trackPendingRequest: vi.fn(), appendRequestLog: vi.fn(async () => {}),
  saveRequestDetail: vi.fn(async () => {}),
}));
vi.mock("../../open-sse/handlers/chatCore/nonStreamingHandler.js", () => ({
  handleNonStreamingResponse: async () => ({ success: true, response: new Response("{}") }),
}));

const { handleChatCore } = await import("../../open-sse/handlers/chatCore.js");
const { handleComboChat } = await import("../../open-sse/services/combo.js");
const { CLAUDE_CLI_VERSION, CLAUDE_CODE_ENTRYPOINT } = await import("../../open-sse/providers/shared.js");
const { getClaudeCliVersion } = await import("../../open-sse/utils/claudeCliVersion.js");
const { DefaultExecutor } = await import("../../open-sse/executors/default.js");

describe("Claude Code version forwarding", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fetchMock.mockImplementation(async () => new Response("{}", {
      headers: { "content-type": "application/json" },
    }));
  });

  it("uses an Opus 5.5-compatible default for the dashboard's OpenAI-format model test", async () => {
    // AddCustomModelModal -> /api/models/test -> pingModelByKind sends this
    // OpenAI-format request without a Claude Code User-Agent or attribution.
    const body = {
      model: "cc/claude-opus-5-5", max_tokens: 1024, stream: false,
      messages: [{ role: "user", content: "hi" }],
    };
    await handleChatCore({
      body, modelInfo: { provider: "claude", model: "claude-opus-5-5" },
      credentials: { accessToken: "sk-ant-oat-fixture", providerSpecificData: {} },
      log: { debug: vi.fn(), info: vi.fn(), warn: vi.fn() },
      connectionId: "fixture", sourceFormatOverride: "openai",
      rtkEnabled: false, headroomEnabled: false, cavemanEnabled: false,
      ponytailEnabled: false, pxpipeEnabled: false,
      clientRawRequest: {
        endpoint: "/api/v1/chat/completions", body,
        headers: { "content-type": "application/json" },
      },
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0];
    const upstreamBody = JSON.parse(init.body);
    expect(upstreamBody.model).toBe("claude-opus-5-5");
    expect.soft(new Headers(init.headers).get("user-agent"))
      .toBe(`claude-cli/${CLAUDE_CLI_VERSION} (external, ${CLAUDE_CODE_ENTRYPOINT})`);
    expect.soft(upstreamBody.system[0].text)
      .toMatch(new RegExp(`^x-anthropic-billing-header: cc_version=${CLAUDE_CLI_VERSION.replace(/\./g, "\\.")}\\.`));
  });

  // Since v0.5.128 the gateway presents one fingerprint per OAuth account and
  // rebuilds the billing line; LP-004 keeps a newer native client's version in it.
  it.each(["claude-opus-5", "claude-opus-5-5", "claude-fable-5-1"])(
    "keeps a newer native CLI version through Combo to the %s upstream request", async (model) => {
      const [major, minor, patch] = CLAUDE_CLI_VERSION.split(".").map(Number);
      const clientVersion = `${major}.${minor}.${patch + 2}`;
      const userAgent = `claude-cli/${clientVersion} (external, cli)`;
      const attribution = `x-anthropic-billing-header: cc_version=${clientVersion}.fixture; cc_entrypoint=cli;`;
      const body = {
        model: "9-orchestrator", stream: false, max_tokens: 64,
        metadata: { user_id: JSON.stringify({ session_id: "fixture-session" }) },
        system: [{ type: "text", text: attribution }],
        messages: [{ role: "user", content: "Reply with OK." }],
      };
      const log = { debug: vi.fn(), info: vi.fn(), warn: vi.fn() };
      await handleComboChat({
        body, models: [`cc/${model}`], comboName: "9-orchestrator", log,
        handleSingleModel: async (request) => {
          const result = await handleChatCore({
            body: request, modelInfo: { provider: "claude", model }, log,
            credentials: { accessToken: "sk-ant-oat-upstream-fixture", providerSpecificData: {} },
            connectionId: "fixture", sourceFormatOverride: "claude",
            rtkEnabled: false, headroomEnabled: false, cavemanEnabled: false,
            ponytailEnabled: false, pxpipeEnabled: false,
            clientRawRequest: {
              endpoint: "/v1/messages", body: request,
              headers: {
                "user-agent": userAgent, "x-app": "cli", "anthropic-beta": "claude-code-20250219",
                authorization: "Bearer gateway-fixture",
              },
            },
          });
          return result.response;
        },
      });
      const calls = fetchMock.mock.calls.filter(([url]) => new URL(url).pathname.startsWith("/v1/messages"));
      expect(calls).toHaveLength(1);
      const [url, init] = calls[0];
      expect(new URL(url).hostname).toBe("api.anthropic.com");
      expect(new Headers(init.headers).get("authorization")).toBe("Bearer sk-ant-oat-upstream-fixture");
      expect(getClaudeCliVersion()).toBe(clientVersion);
      expect(JSON.parse(init.body).system[0].text)
        .toMatch(new RegExp(`^x-anthropic-billing-header: cc_version=${clientVersion.replace(/\./g, "\\.")}\\.`));
    }
  );

  it.each([undefined, "curl/8.0.0"])("retains the default for a non-Claude client (%s)", (userAgent) => {
    const executor = new DefaultExecutor("claude");
    const headers = executor.buildHeaders({ apiKey: "fixture", rawHeaders: { "user-agent": userAgent } });
    expect(headers["User-Agent"]).toBe(executor.config.headers["User-Agent"]);
  });

  it.each([["openai", "gpt-5"], ["anthropic-compatible-custom", "kimi-k3"]])(
    "does not add Claude identity when routing to %s / %s", (provider, model) => {
      const headers = new DefaultExecutor(provider).buildHeaders({
        apiKey: "fixture", rawHeaders: { "user-agent": "claude-cli/2.1.280 (external, cli)" },
      }, true, undefined, model);
      expect(new Headers(headers).get("user-agent")).toBeNull();
    }
  );
});
