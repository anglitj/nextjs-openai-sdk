"use server";

import { Agent, run } from "@openai/agents";

// Sample product list
const sampleProducts: Product[] = [
  { id: "1", name: "Smartphone", price: 699 },
  { id: "2", name: "Laptop", price: 1299 },
  { id: "3", name: "Headphones", price: 199 },
];

interface Product {
  id: string;
  name: string;
  price: number;
}

interface Purchase {
  id: string;
  uid: string;
  deliveryStatus: string;
}

interface UserContext {
  uid: string;
  isProUser: boolean;

  // this function can be use within tools
  fetchPurchases(): Promise<Purchase[]>;
}

// Create the agent with the user context
const agent = new Agent<UserContext>({
  name: "Personal shopper",
  model: "gpt-4o-mini",
  instructions:
    "You will recommend a products the user will likely to purchase. Do not reply with markdown.",
});

export async function sendToAgent(message: string): Promise<string> {
  const result = await run(agent, message, {
    context: {
      uid: "12abc",
      isProUser: true,
      fetchPurchases: async () => sampleProducts,
    },
  });
  return result.finalOutput || "No output from agent";
}
