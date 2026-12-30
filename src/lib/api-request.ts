import { NextResponse, type NextRequest } from "next/server";
import { isQuotaError } from "@/lib/groq";
import { checkRateLimit } from "@/lib/rate-limit";

export const fail = (status: number, error: string, headers?: HeadersInit) =>
  NextResponse.json({ error }, { status, headers });

/** Applique la limite par visiteur et la taille maximale, puis lit le JSON. */
export async function readRequest(
  req: NextRequest,
  maxChars: number,
): Promise<{ body: Record<string, unknown> } | { error: NextResponse }> {
  const visitor =
    req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "inconnu";
  const wait = checkRateLimit(visitor);
  if (wait) {
    return {
      error: fail(429, "Trop de demandes d’affilée. Réessaie un peu plus tard, ou écris directement à Gabriel.", {
        "Retry-After": String(wait),
      }),
    };
  }

  // Un caractère peut peser plusieurs octets
  if (Number(req.headers.get("content-length") ?? 0) > maxChars * 4) return { error: fail(413, "Texte trop long.") };
  const raw = await req.text();
  if (raw.length > maxChars) return { error: fail(413, "Texte trop long.") };
  try {
    const body = JSON.parse(raw);
    if (typeof body === "object" && body !== null) return { body };
  } catch {}
  return { error: fail(400, "Requête invalide.") };
}

export const failureMessage = (err: unknown) =>
  isQuotaError(err)
    ? "L’IA est très demandée en ce moment. Réessaie dans une minute, ou écris directement à Gabriel."
    : "L’IA est indisponible pour le moment. Réessaie plus tard, ou écris directement à Gabriel.";

export function modelFailure(where: string, err: unknown) {
  console.error(`${where}:`, err);
  return fail(503, failureMessage(err));
}
