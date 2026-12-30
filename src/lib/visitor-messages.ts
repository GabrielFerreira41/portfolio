import { MAX_HISTORY, MAX_QUESTION_CHARS, MAX_REPLY_CHARS } from "@/lib/chat-limits";

export type VisitorMessage = { role: "user" | "assistant"; content: string };

function isVisitorMessage(m: unknown): m is VisitorMessage {
  if (typeof m !== "object" || m === null) return false;
  const { role, content } = m as Record<string, unknown>;
  // Seuls ces deux rôles : un visiteur ne doit pas pouvoir envoyer de consigne "system"
  return (role === "user" || role === "assistant") && typeof content === "string" && content.trim() !== "";
}

/** Valide la conversation reçue et la réduit aux derniers messages. */
export function parseConversation(input: unknown): { messages: VisitorMessage[] } | { problem: string } {
  if (!Array.isArray(input) || !input.length || !input.every(isVisitorMessage) || input.at(-1)?.role !== "user") {
    return { problem: "Requête invalide." };
  }
  if (input.some((m) => m.role === "user" && m.content.length > MAX_QUESTION_CHARS)) {
    return { problem: `Question trop longue (${MAX_QUESTION_CHARS} caractères maximum).` };
  }
  return {
    messages: input
      .slice(-MAX_HISTORY)
      .map(({ role, content }) => ({ role, content: content.slice(0, MAX_REPLY_CHARS) })),
  };
}
