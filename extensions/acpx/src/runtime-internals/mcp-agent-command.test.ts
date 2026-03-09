import { describe, expect, it, vi } from "vitest";

vi.mock("./process.js", () => ({
  spawnAndCollect: vi.fn().mockResolvedValue({ code: 1, stdout: "", stderr: "", error: undefined }),
}));

import { resolveAcpxAgentCommand } from "./mcp-agent-command.js";

const defaultParams = { acpxCommand: "acpx", cwd: "/tmp" };

describe("built-in agent commands", () => {
  it("gemini includes --experimental-acp flag", async () => {
    const cmd = await resolveAcpxAgentCommand({ ...defaultParams, agent: "gemini" });
    expect(cmd).toBe("gemini --experimental-acp");
  });

  it("resolves all built-in agents to non-empty commands", async () => {
    const agents = ["codex", "claude", "gemini", "opencode", "pi"];
    for (const agent of agents) {
      const cmd = await resolveAcpxAgentCommand({ ...defaultParams, agent });
      expect(cmd).not.toBe(agent);
      expect(cmd.length).toBeGreaterThan(0);
    }
  });

  it("returns raw agent string for unknown agents", async () => {
    const cmd = await resolveAcpxAgentCommand({ ...defaultParams, agent: "unknown-agent" });
    expect(cmd).toBe("unknown-agent");
  });

  it("normalizes agent name case", async () => {
    const cmd = await resolveAcpxAgentCommand({ ...defaultParams, agent: "Gemini" });
    expect(cmd).toBe("gemini --experimental-acp");
  });
});
