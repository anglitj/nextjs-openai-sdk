"use server";

import { Agent, tool, run } from "@openai/agents";
import { z } from "zod";
import { BASIC_MODEL } from "./00-config";

const calculatorTool = tool({
  name: "Calculator",
  description: "Use this tool to answer questions about math problems",
  parameters: z.object({ question: z.string() }),
  execute: async (input) => {
    console.log("Calculator tool invoked with input:", input);
    throw new Error("TODO: implement this");
  },
});

const agent = new Agent({
  name: "Strict tool use",
  instructions: "Always answer using the calculator tool",
  model: BASIC_MODEL,
  tools: [calculatorTool],
  modelSettings: { toolChoice: "auto" },
});

export async function sendToAgent(message: string): Promise<string> {
  const result = await run(agent, message);
  return result.finalOutput || "No output from agent";
}

agent.on("agent_tool_start", () => console.log("Agent started using tool"));
agent.on("agent_tool_end", () => console.log("Agent finished using tool"));
