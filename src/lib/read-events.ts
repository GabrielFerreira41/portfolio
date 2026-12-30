/** Lit une réponse NDJSON et appelle `onEvent` pour chaque ligne dès son arrivée. */
export async function readEvents<T>(res: Response, onEvent: (event: T) => void) {
  if (!res.body) throw new Error("Réponse vide");
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) if (line) onEvent(JSON.parse(line));
  }
}
