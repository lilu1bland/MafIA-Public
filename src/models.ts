export type ProviderId = "anthropic" | "openai" | "google" | "deepseek";

export interface ModelEntry {
  id: string;
  label: string;
  provider: ProviderId;
  model: string;
}


// lista dei modelli disponibili per il pubblico
// una cosa che potevo fare meglio e aggiungerlo in un config invece di essere hardcoded
export const MODELS: ModelEntry[] = [
  { id: "deepseek-chat", label: "DeepSeek Chat", provider: "deepseek", model: "deepseek-chat" },
  {
    id: "deepseek-reasoner",
    label: "DeepSeek Reasoner",
    provider: "deepseek",
    model: "deepseek-reasoner",
  },

  { id: "claude-sonnet", label: "Claude Sonnet", provider: "anthropic", model: "claude-sonnet-5-5" },
  { id: "claude-haiku", label: "Claude Haiku", provider: "anthropic", model: "claude-haiku-5-5" },

  { id: "gpt-sol", label: "GPT Sol", provider: "openai", model: "gpt-6.2-sol" },
  { id: "gpt-terra", label: "GPT Terra", provider: "openai", model: "gpt-6.1-terra" },
  { id: "gpt-luna", label: "GPT Luna", provider: "openai", model: "gpt-6-luna" },
];

// il resto e auto esplicativo

export function providerAvailable(p: ProviderId): boolean {
  switch (p) {
    case "anthropic":
      return !!Deno.env.get("ANTHROPIC_API_KEY");
    case "openai":
      return !!Deno.env.get("OPENAI_API_KEY");
    case "google":
      return !!Deno.env.get("GOOGLE_API_KEY");
    case "deepseek":
      return !!Deno.env.get("DEEPSEEK_API_KEY");
  }
}

export function availableModels(): ModelEntry[] {
  return MODELS.filter((m) => providerAvailable(m.provider));
}

export function getModel(id: string): ModelEntry {
  return MODELS.find((m) => m.id === id) ?? MODELS[0];
}

export function randomModel(): ModelEntry {
  const list = availableModels();
  if (list.length === 0) return MODELS[0];
  return list[Math.floor(Math.random() * list.length)];
}
