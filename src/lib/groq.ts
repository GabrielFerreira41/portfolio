import Groq from "groq-sdk";

// Pas de nouvelle tentative automatique : en cas de quota atteint, on passe au modèle suivant.
const client = new Groq({ apiKey: process.env.GROQ_API_KEY, timeout: 20_000, maxRetries: 0 });

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export const BIG_MODEL = "openai/gpt-oss-120b";
export const SMALL_MODEL = "openai/gpt-oss-20b";
const INJECTION_MODEL = "meta-llama/llama-prompt-guard-2-86m";

/** Erreur du quota Groq, à distinguer d’une panne dans le message au visiteur. */
export const isQuotaError = (err: unknown) => err instanceof Groq.APIError && err.status === 429;

/** Essaie chaque modèle dans l’ordre : les quotas Groq sont comptés par modèle. */
export async function complete({
  models,
  messages,
  maxTokens,
  schema,
  effort = "low",
}: {
  models: string[];
  messages: ChatMessage[];
  /** Raisonnement du modèle compris. */
  maxTokens: number;
  schema?: Record<string, unknown>;
  effort?: "low" | "medium";
}): Promise<string> {
  let lastError: unknown;
  for (const model of models) {
    try {
      const res = await client.chat.completions.create({
        model,
        messages,
        max_tokens: maxTokens,
        reasoning_effort: effort,
        ...(schema && {
          // Verdicts et analyses : on veut un résultat stable
          temperature: 0.1,
          response_format: { type: "json_schema" as const, json_schema: { name: "reponse", strict: true, schema } },
        }),
      });
      const text = res.choices[0]?.message?.content;
      if (text) return text;
      lastError = new Error(`Réponse vide de ${model}`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

/** Probabilité (0 à 1) que le texte soit une tentative d’injection. */
export async function injectionScore(text: string): Promise<number> {
  const res = await client.chat.completions.create({
    model: INJECTION_MODEL,
    messages: [{ role: "user", content: text }],
  });
  const score = Number(res.choices[0]?.message?.content);
  if (!Number.isFinite(score)) throw new Error("Score d’injection illisible");
  return score;
}

/** Comme `complete`, mais renvoie le texte au fil de sa génération. */
export async function* streamText(models: string[], messages: ChatMessage[], maxTokens: number) {
  let lastError: unknown;
  for (const model of models) {
    let started = false;
    try {
      const stream = await client.chat.completions.create({
        model,
        messages,
        max_tokens: maxTokens,
        reasoning_effort: "low",
        stream: true,
      });
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content;
        if (!text) continue;
        started = true;
        yield text;
      }
      if (started) return;
      lastError = new Error(`Réponse vide de ${model}`);
    } catch (err) {
      // Du texte est déjà affiché : changer de modèle donnerait une réponse incohérente
      if (started) throw err;
      lastError = err;
    }
  }
  throw lastError;
}
