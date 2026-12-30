/** Appelle une API du site. L’erreur levée porte un message affichable tel quel. */
export async function postJson<T>(url: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Connexion impossible. Vérifie ton réseau et réessaie.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error ?? "Une erreur est survenue. Réessaie dans un instant.");
  return data;
}
