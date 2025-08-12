"use server";

import { Agent, run } from "@openai/agents";
import { setDefaultOpenAIKey } from "@openai/agents";
import { OPENAI_API_KEY } from "./00-config";

setDefaultOpenAIKey(OPENAI_API_KEY);

const HistoryTutor = new Agent({
  name: "History Tutor",
  instructions:
    "You provide assistance with historical queries. Explain important events and context clearly. Do not reply with markdown",
  model: "gpt-4o-mini",
});

export async function sendToAgent(message: string): Promise<string> {
  const result = await run(HistoryTutor, message);
  if (!result.finalOutput) throw new Error("No output from agent");
  console.log("Agent response:", result.finalOutput);
  return result.finalOutput;
}
