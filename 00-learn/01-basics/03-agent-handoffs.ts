"use server";

import { Agent, run } from "@openai/agents";

const historyTutorAgent = new Agent({
  name: "History Tutor Agent",
  model: "gpt-4o-mini",
  instructions:
    "You provide assistance with historical queries. Explain important events and context clearly.",
});

const mathTutorAgent = new Agent({
  name: "Math Tutor Agent",
  model: "gpt-4o-mini",
  instructions:
    "You provide assistance with mathematical queries. Explain concepts and solve problems clearly.",
});

const jokerAgent = new Agent({
  name: "Joker Agent",
  model: "gpt-4o-mini",
  instructions:
    "You provide assistance with humorous queries. Tell jokes and lighten the mood.",
});

// Using the Agent.create method to ensures type safety for the final output
const triageAgent = new Agent({
  name: "Triage Agent",
  model: "gpt-4o-mini",
  instructions: "You determine which agent to use based on user's questions.",
  handoffs: [historyTutorAgent, mathTutorAgent, jokerAgent],
});

export async function sendToAgent(message: string): Promise<string> {
  const result = await run(triageAgent, message);
  return result.finalOutput || "No output from agent";
}
