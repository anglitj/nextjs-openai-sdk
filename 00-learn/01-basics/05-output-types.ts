"use server";

import { Agent, run } from "@openai/agents";
import { z } from "zod";

const CalendarEvent = z.object({
  name: z.string().min(1).max(100),
  date: z.string().min(10).max(10), // YYYY-MM-DD format
  participants: z.array(z.string()).min(1).max(10),
});

const extractor = new Agent({
  name: "Calendar Event Creator",
  model: "gpt-4o-mini",
  instructions: "You will create a sample calendar events in json format",
  outputType: CalendarEvent,
});

export async function sendToAgent(message: string): Promise<string> {
  const result = await run(extractor, message);
  return JSON.stringify(result.finalOutput) || "No output from agent";
}
