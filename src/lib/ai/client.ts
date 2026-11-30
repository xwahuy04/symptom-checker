import OpenAI from "openai";

let client: OpenAI | null = null;

export function getAiClient() {
  if (!client) {
    client = new OpenAI({
      baseURL: process.env.AI_BASE_URL,
      apiKey: process.env.AI_API_KEY,
      // Timeout 25 detik sesuai DDD §4.3
      timeout: 25000,
    });
  }
  return client;
}