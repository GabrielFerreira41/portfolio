import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { MAX_HISTORY, MAX_QUESTION_CHARS, MAX_REPLY_CHARS } from "@/lib/chat-limits";
import { GABRIEL_SYSTEM_PROMPT } from "@/lib/gabriel-prompt";
import { checkRateLimit } from "@/lib/rate-limit";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY, timeout: 20_000, maxRetries: 1 });

const MAX_BODY_CHARS = 40_000;

type ChatMessage = { role: "user" | "assistant"; content: string };

const fail = (status: number, error: string, headers?: HeadersInit) =>
  NextResponse.json({ error }, { status, headers });

function isChatMessage(m: unknown): m is ChatMessage {
  if (typeof m !== "object" || m === null) return false;
  const { role, content } = m as Record<string, unknown>;
  // Seuls ces deux rôles : un visiteur ne doit pas pouvoir envoyer de consigne "system"
  return (role === "user" || role === "assistant") && typeof content === "string" && content.trim() !== "";
}

export async function POST(req: NextRequest) {
  const visitor =
    req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "inconnu";
  const wait = checkRateLimit(visitor);
  if (wait) {
    return fail(429, "Trop de questions d’affilée. Réessaie un peu plus tard, ou écris directement à Gabriel.", {
      "Retry-After": String(wait),
    });
  }

  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_CHARS * 2) return fail(413, "Conversation trop longue.");
  const raw = await req.text();
  if (raw.length > MAX_BODY_CHARS) return fail(413, "Conversation trop longue.");

  let messages: unknown;
  try {
    messages = JSON.parse(raw)?.messages;
  } catch {
    return fail(400, "Requête invalide.");
  }
  if (!Array.isArray(messages) || !messages.length || !messages.every(isChatMessage)) {
    return fail(400, "Requête invalide.");
  }
  if (messages.at(-1)?.role !== "user") return fail(400, "Requête invalide.");
  if (messages.some((m) => m.role === "user" && m.content.length > MAX_QUESTION_CHARS)) {
    return fail(400, `Question trop longue (${MAX_QUESTION_CHARS} caractères maximum).`);
  }

  try {
    const response = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      reasoning_effort: "low",
      // Le raisonnement du modèle compte dans cette limite.
      max_tokens: 1200,
      messages: [
        { role: "system", content: GABRIEL_SYSTEM_PROMPT },
        ...messages
          .slice(-MAX_HISTORY)
          .map(({ role, content }) => ({ role, content: content.slice(0, MAX_REPLY_CHARS) })),
      ],
    });
    const reply = response.choices[0]?.message?.content || "Désolé, je n’ai pas pu générer une réponse.";
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat API error:", err);
    return fail(503, "L’assistant est indisponible pour le moment. Réessaie plus tard, ou écris directement à Gabriel.");
  }
}
