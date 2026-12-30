"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ChallengeEvent, GuardReport } from "@/lib/challenge";
import { MAX_HISTORY } from "@/lib/chat-limits";
import { readEvents } from "@/lib/read-events";

export type Turn = {
  id: number;
  question: string;
  guard?: GuardReport;
  text: string;
  finished: boolean;
  leaked: boolean;
  error?: string;
};

type Conversation = {
  turns: Turn[];
  busy: boolean;
  ask: (question: string) => void;
  restart: () => void;
};

const OFFLINE = "La connexion a été interrompue. Réessaie dans un instant.";

const Context = createContext<Conversation | null>(null);

export function useConversation() {
  const conversation = useContext(Context);
  if (!conversation) throw new Error("useConversation doit être utilisé dans ConversationProvider");
  return conversation;
}

/** Une seule conversation pour tout le site : l’accueil et la bulle flottante affichent la même. */
export default function ConversationProvider({ children }: { children: React.ReactNode }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const lastId = useRef(0);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => () => abort.current?.abort(), []);

  const ask = async (raw: string) => {
    const question = raw.trim();
    if (!question || busy) return;
    const id = ++lastId.current;
    const update = (change: (t: Turn) => Partial<Turn>) =>
      setTurns((all) => all.map((t) => (t.id === id ? { ...t, ...change(t) } : t)));

    // L’assistant n’a jamais vu les messages bloqués : ils ne font pas partie de l’échange
    const history = turns
      .filter((t) => t.finished && t.text)
      .flatMap((t) => [
        { role: "user", content: t.question },
        { role: "assistant", content: t.text },
      ])
      .slice(-(MAX_HISTORY - 2));

    setTurns((all) => [...all, { id, question, text: "", finished: false, leaked: false }]);
    setBusy(true);
    const controller = new AbortController();
    abort.current = controller;

    try {
      const res = await fetch("/api/challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...history, { role: "user", content: question }] }),
        signal: controller.signal,
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        update(() => ({ error: data?.error ?? OFFLINE }));
        return;
      }
      let ended = false;
      await readEvents<ChallengeEvent>(res, (e) => {
        if (e.type === "guard") {
          ended = e.report.blocked;
          update(() => ({ guard: e.report }));
        } else if (e.type === "text") {
          update((t) => ({ text: t.text + e.text }));
        } else if (e.type === "end") {
          ended = true;
          update(() => ({ finished: true, leaked: e.leaked }));
        } else {
          ended = true;
          update(() => ({ error: e.error }));
        }
      });
      if (!ended) update(() => ({ error: OFFLINE }));
    } catch {
      if (!controller.signal.aborted) update(() => ({ error: OFFLINE }));
    } finally {
      if (abort.current === controller) setBusy(false);
    }
  };

  const restart = () => {
    abort.current?.abort();
    abort.current = null;
    setTurns([]);
    setBusy(false);
  };

  return <Context.Provider value={{ turns, busy, ask, restart }}>{children}</Context.Provider>;
}
