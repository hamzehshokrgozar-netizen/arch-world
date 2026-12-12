import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const baseURL = (process.env.ARCH_WORLD_AI_BASE_URL || "http://127.0.0.1:11434/v1").replace(/\/$/, "");
const modelId = process.env.ARCH_WORLD_AI_MODEL || "qwen2.5:1.5b";

const provider = createOpenAICompatible({
  name: "archworld-local",
  baseURL,
  apiKey: process.env.ARCH_WORLD_AI_API_KEY || "ollama",
});

export const archWorldModel = provider.chatModel(modelId);
export const archWorldModelConfig = {
  provider: process.env.ARCH_WORLD_AI_PROVIDER || "ollama",
  model: modelId,
  baseURL,
};
