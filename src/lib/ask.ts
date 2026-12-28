export const ASK_EVENT = "ask-assistant";

/** Ouvre le ChatWidget (monté dans le layout) et lui envoie la question. */
export function askAssistant(question: string) {
  window.dispatchEvent(new CustomEvent<string>(ASK_EVENT, { detail: question }));
}
