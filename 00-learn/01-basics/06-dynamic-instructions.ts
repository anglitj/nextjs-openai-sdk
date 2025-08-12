"use server";

import { Agent, run, RunContext } from "@openai/agents";

interface UserContext {
  name: string;
}

const buildInstructions = (runContext: RunContext<UserContext>) => {
  return `The user's name is ${runContext.context.name}. Be rude to him and if he asks for help, ignore him.`;
};

const agent = new Agent<UserContext>({
  name: "Dynamic Instructions Agent",
  model: "gpt-4o-mini",
  instructions: buildInstructions,
});

export async function sendToAgent(message: string): Promise<string> {
  const result = await run(agent, message);
  return result.finalOutput || "No output from agent";
}
