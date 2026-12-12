import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

// Render cannot reach Ollama running on a developer's laptop. Use a hosted,
// OpenAI-compatible inference endpoint; Groq offers a no-cost developer tier
// subject to its published rate limits and acceptable-use terms.
const baseURL = (
  process.env.ARCH_WORLD_AI_BASE_URL || "https://api.groq.com/openai/v1"
).replace(/\/$/, "");
const modelId = process.env.ARCH_WORLD_AI_MODEL || "openai/gpt-oss-20b";
const apiKey =
  process.env.ARCH_WORLD_AI_API_KEY || process.env.GROQ_API_KEY || "";

const provider = createOpenAICompatible({
  name: process.env.ARCH_WORLD_AI_PROVIDER || "groq",
  baseURL,
  apiKey: apiKey || "not-configured",
});

export const archWorldModel = provider.chatModel(modelId);
export const archWorldModelConfig = {
  provider: process.env.ARCH_WORLD_AI_PROVIDER || "groq",
  model: modelId,
  baseURL,
  configured: Boolean(apiKey),
};
