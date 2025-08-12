"use server";

import { Agent, tool, run } from "@openai/agents";
import { z } from "zod";

const historyFunFact = tool({
  name: "History Fun Fact",
  description: "Provides a fun fact about history.",
  parameters: z.object({
    topic: z.string().min(2).max(100),
  }),
  // Explicitly type the parameter and return type for clarity
  execute: async ({ topic }: { topic: string }): Promise<string> => {
    // Simulate fetching a fun fact about the specified topic
    return `Did you know? The topic of ${topic} has a rich history!`;
  },
});

const agent = new Agent({
  name: "History Tutor",
  instructions:
    "You provide assistance with historical queries. Explain important events and context clearly. Do not reply with markdown and only sentence and paragraphs only.",
  tools: [historyFunFact],
  model: "gpt-4o-mini",
});

export async function sendToAgent(message: string): Promise<string> {
  const result = await run(agent, message);
  return result.finalOutput || "No output from agent";
}
