// LP-004: the real Claude Code client version must reach Anthropic. Since
// v0.5.128 (85e9243f) every Claude OAuth request carries one gateway
// fingerprint: User-Agent and the billing line's cc_version both come from
// getClaudeCliVersion() (npm "latest", 6h cache, 2.1.337 floor). A client on
// the `next` channel, or one that updated inside the cache window, runs a newer
// version than that, and a model gated on it answers
// "claude_code_version_too_old". A confirmed native client therefore raises the
// version the gateway presents (UA and billing together), within sane bounds.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { fetchMock } = vi.hoisted(() => ({ fetchMock: vi.fn() }));
vi.mock("../../open-sse/utils/proxyFetch.js", () => ({ proxyAwareFetch: fetchMock }));

const bump = (version, { major = 0, minor = 0, patch = 0 } = {}) => {
  const [a, b, c] = version.split(".").map(Number);
  return `${a + major}.${b + minor}.${c + patch}`;
};

// Fresh module state per test: the raised version is process-wide.
async function load() {
  vi.resetModules();
  const cli = await import("../../open-sse/utils/claudeCliVersion.js");
  const { DefaultExecutor } = await import("../../open-sse/executors/default.js");
  return { ...cli, DefaultExecutor };
}

function nativeRequest(version) {
  return {
    rawHeaders: {
      "user-agent": `claude-cli/${version} (external, cli)`,
      "x-app": "cli",
      "anthropic-beta": "claude-code-20250219,oauth-2025-04-20",
    },
    body: {
      model: "claude-opus-5-5",
      max_tokens: 64,
      metadata: { user_id: JSON.stringify({ session_id: "fixture-session" }) },
      system: [{ type: "text", text: `x-anthropic-billing-header: cc_version=${version}.abc; cc_entrypoint=cli; cch=00000;` }],
      messages: [{ role: "user", content: "Reply with OK." }],
    },
  };
}

async function send(DefaultExecutor, { rawHeaders, body }) {
  await new DefaultExecutor("claude").execute({
    model: "claude-opus-5-5", body, stream: false,
    credentials: { accessToken: "sk-ant-oat-fixture", rawHeaders, providerSpecificData: {} },
    log: { debug: vi.fn(), info: vi.fn(), warn: vi.fn() },
  });
  const call = fetchMock.mock.calls.find(([url]) => String(url).includes("/v1/messages"));
  return JSON.parse(call[1].body).system[0].text;
}

describe("raiseClaudeCliVersion (LP-004)", () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    fetchMock.mockReset();
    fetchMock.mockImplementation(async () => new Response("{}", { status: 404 }));
  });
  afterEach(() => vi.unstubAllEnvs());

  it("raises the gateway version to a newer client's", async () => {
    const { raiseClaudeCliVersion, getClaudeCliVersion } = await load();
    const newer = bump(getClaudeCliVersion(), { patch: 3 });
    raiseClaudeCliVersion(newer);
    expect(getClaudeCliVersion()).toBe(newer);
  });

  it("accepts the next minor line", async () => {
    const { raiseClaudeCliVersion, getClaudeCliVersion } = await load();
    const [a, b] = getClaudeCliVersion().split(".").map(Number);
    raiseClaudeCliVersion(`${a}.${b + 1}.2`);
    expect(getClaudeCliVersion()).toBe(`${a}.${b + 1}.2`);
  });

  it("never lowers the version for an older client", async () => {
    const { raiseClaudeCliVersion, getClaudeCliVersion } = await load();
    const live = getClaudeCliVersion();
    raiseClaudeCliVersion("2.0.1");
    expect(getClaudeCliVersion()).toBe(live);
  });

  it("ignores versions no real client would send", async () => {
    const { raiseClaudeCliVersion, getClaudeCliVersion } = await load();
    const live = getClaudeCliVersion();
    for (const forged of [
      bump(live, { major: 1 }),
      bump(live, { minor: 2 }),
      bump(live, { patch: 500 }),
      "not-a-version",
      undefined,
    ]) raiseClaudeCliVersion(forged);
    expect(getClaudeCliVersion()).toBe(live);
  });

  it("measures the bound from npm/bundled, so repeated requests cannot ratchet it", async () => {
    const { raiseClaudeCliVersion, getClaudeCliVersion } = await load();
    const base = getClaudeCliVersion();
    for (let i = 1; i <= 10; i++) raiseClaudeCliVersion(bump(base, { patch: 50 * i }));
    expect(getClaudeCliVersion()).toBe(bump(base, { patch: 50 }));
    const [a, b] = base.split(".").map(Number);
    raiseClaudeCliVersion(`${a}.${b + 1}.0`);
    raiseClaudeCliVersion(`${a}.${b + 2}.0`);
    expect(getClaudeCliVersion()).toBe(`${a}.${b + 1}.0`);
  });

  it("leaves a pinned CLAUDE_CLI_VERSION alone", async () => {
    vi.stubEnv("CLAUDE_CLI_VERSION", "2.1.300");
    const { raiseClaudeCliVersion, getClaudeCliVersion } = await load();
    raiseClaudeCliVersion("2.1.399");
    expect(getClaudeCliVersion()).toBe("2.1.300");
  });
});

describe("Claude OAuth request from a native client (LP-004)", () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    fetchMock.mockReset();
    fetchMock.mockImplementation(async (url) => (String(url).includes("/v1/messages")
      ? new Response("{}", { headers: { "content-type": "application/json" } })
      : new Response("{}", { status: 404 })));
  });

  it("bills and identifies as the newer client version", async () => {
    const { DefaultExecutor, getClaudeCliVersion, applyClaudeCliVersion } = await load();
    const newer = bump(getClaudeCliVersion(), { patch: 3 });
    const billing = await send(DefaultExecutor, nativeRequest(newer));
    expect(billing).toMatch(new RegExp(`^x-anthropic-billing-header: cc_version=${newer.replace(/\./g, "\\.")}\\.`));
    // proxyAwareFetch stamps the same version onto the gateway User-Agent.
    const ua = new DefaultExecutor("claude").buildHeaders({ accessToken: "sk-ant-oat-fixture" })["User-Agent"];
    expect(applyClaudeCliVersion({ "User-Agent": ua })["User-Agent"]).toMatch(new RegExp(`^claude-cli/${newer.replace(/\./g, "\\.")} `));
  });

  it("does not take the version from a client that is not confirmed native", async () => {
    const { DefaultExecutor, getClaudeCliVersion } = await load();
    const live = getClaudeCliVersion();
    const request = nativeRequest(bump(live, { patch: 3 }));
    delete request.rawHeaders["x-app"];
    const billing = await send(DefaultExecutor, request);
    expect(billing).toMatch(new RegExp(`cc_version=${live.replace(/\./g, "\\.")}\\.`));
    expect(getClaudeCliVersion()).toBe(live);
  });
});
