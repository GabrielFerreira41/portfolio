"use client";

import { useState } from "react";
import { askAssistant } from "@/lib/ask";
import { MAX_QUESTION_CHARS } from "@/lib/chat-limits";

const QUESTIONS = ["Quelle est son expérience avec les LLM ?", "Quel est son meilleur projet ML ?", "Quand est-il disponible ?"];

/** Pose une question à l’assistant IA, qui répond dans le ChatWidget. */
export default function AskBox() {
  const [value, setValue] = useState("");

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!value.trim()) return;
          askAssistant(value);
          setValue("");
        }}
        className="flex gap-2 rounded-xl bg-white p-1.5"
      >
        <label htmlFor="ask" className="sr-only">
          Question à l’assistant IA de Gabriel
        </label>
        <input
          id="ask"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          maxLength={MAX_QUESTION_CHARS}
          placeholder="Interroge mon assistant IA"
          className="min-h-11 min-w-0 flex-1 rounded-lg px-3 text-base text-udem-navy placeholder:text-udem-navy/60"
        />
        <button type="submit" className="min-h-11 rounded-lg bg-udem-navy px-4 font-medium text-white hover:bg-black">
          Demander
        </button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => askAssistant(q)}
            className="min-h-9 rounded-lg border border-white/40 px-3 py-1.5 text-left text-sm text-white hover:bg-white hover:text-udem-blue"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
