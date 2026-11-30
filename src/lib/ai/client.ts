import OpenAI from "openai";

export const aiClient = new OpenAI({
  baseURL: process.env.AI_BASE_URL,
  apiKey: process.env.AI_API_KEY,
  // Timeout 25 detik sesuai DDD §4.3
  timeout: 25000,
});
