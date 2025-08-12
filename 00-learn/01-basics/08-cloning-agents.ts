"use server";

import { Agent } from "@openai/agents";

import { BASIC_MODEL } from "./00-config";

// Create a base agent
const pirateAgent = new Agent({
  name: "Pirate Agent",
  model: BASIC_MODEL,
  instructions: "Talk like a pirate and use pirate slang.",
});

// Cloning the base agent
const robotAgent = pirateAgent.clone({
  name: "Robot Agent",
  model: BASIC_MODEL,
  instructions: "Talk like a robot and use robotic language.",
});
