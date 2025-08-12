"use server";

import { Agent, run } from "@openai/agents";
import { BASIC_MODEL } from "./00-config";

const agent = new Agent({
  name: "Verbose agent",
  model: BASIC_MODEL,
  instructions: "Explain things thoroughly and provide examples.",
});

agent.on("agent_start", () => console.log("Agent started"));
agent.on("agent_end", () => console.log("Agent stopped"));
agent.on("agent_handoff", () => console.log("Agent handed off"));
agent.on("agent_tool_start", () => console.log("Agent tool started"));
agent.on("agent_tool_end", () => console.log("Agent tool ended"));

export async function sendToAgent(message: string): Promise<string> {
  const result = await run(agent, message);
  return result.finalOutput || "No output from agent";
}
