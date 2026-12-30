"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Assistant from "@/components/Assistant";
import AssistantMark from "@/components/AssistantMark";

/** Déroulé du petit message : durée de chaque étape, puis étape suivante. */
const GREETING = {
  waiting: { ms: 500, next: "typing" },
  typing: { ms: 1100, next: "shown" },
  shown: { ms: 14000, next: "done" },
} as const;
type GreetingStep = keyof typeof GREETING | "done";

/** Bulle en bas à droite, dès que l’assistant de l’accueil a quitté l’écran et sur les autres pages. */
export default function FloatingAssistant() {
  const pathname = usePathname();
  const [passed, setPassed] = useState(false);
  const [open, setOpen] = useState(false);
  const [greeting, setGreeting] = useState<GreetingStep>("waiting");
  const [muted, setMuted] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const visible = pathname !== "/" || passed;

  useEffect(() => {
    const target = document.getElementById("assistant-accueil");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const gone = !entry.isIntersecting;
        setPassed(gone);
        if (!gone) {
          setOpen(false);
          // Le message ressortira la prochaine fois que l’assistant quittera l’écran
          setGreeting("waiting");
        }
      },
      // Zone prolongée loin vers le bas : l’assistant n’en sort que par le haut, une fois dépassé
      // (sur mobile, il est sous l’écran au chargement). En haut, 64 px sont cachés par le menu.
      { rootMargin: "-64px 0px 100000px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!visible || open || muted || greeting === "done") return;
    const { ms, next } = GREETING[greeting];
    const timer = setTimeout(() => setGreeting(next), ms);
    return () => clearTimeout(timer);
  }, [visible, open, muted, greeting]);

  if (!visible) return null;

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3 md:bottom-6 md:right-6"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) close();
      }}
    >
      {open ? (
        <div
          role="dialog"
          aria-label="Assistant IA de Gabriel"
          className="hero-bg pop flex h-[min(600px,calc(100dvh-11rem))] w-[min(410px,calc(100vw-2rem))] origin-bottom-right flex-col rounded-3xl p-4 text-white shadow-[0_24px_70px_rgba(3,20,55,0.45)]"
        >
          <div className="flex items-center justify-between gap-4 pb-1 pl-1">
            <p className="font-semibold">L’assistant de Gabriel</p>
            <button
              type="button"
              onClick={close}
              aria-label="Fermer l’assistant"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="h-5 w-5">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <Assistant id="assistant-flottant" autoFocus className="min-h-0 flex-1" />
        </div>
      ) : null}

      <div className="flex items-end gap-3">
        {!open && !muted && greeting === "typing" ? (
          <div aria-hidden className="pop flex origin-bottom-right gap-1.5 rounded-2xl rounded-br-md bg-white px-4 py-4 shadow-[0_12px_36px_rgba(3,20,55,0.22)]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full bg-udem-blue"
                style={{ animation: `bar 0.9s ease-in-out ${i * 0.15}s infinite` }}
              />
            ))}
          </div>
        ) : null}
        {!open && !muted && greeting === "shown" ? (
          <div className="pop flex max-w-[270px] origin-bottom-right items-start gap-1 rounded-2xl rounded-br-md border border-udem-navy/10 bg-white py-1 pl-4 pr-1 text-udem-navy shadow-[0_12px_36px_rgba(3,20,55,0.22)]">
            <button
              type="button"
              onClick={() => {
                setOpen(true);
                setGreeting("done");
              }}
              className="py-2 text-left font-medium leading-snug">
              Coucou ! Je suis ici si tu as une question.
            </button>
            <button
              type="button"
              onClick={() => setMuted(true)}
              aria-label="Masquer ce message"
              className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-udem-navy/60 hover:bg-udem-mist hover:text-udem-navy"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden className="h-3.5 w-3.5">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        ) : null}
        <button
          ref={launcher}
          type="button"
          aria-expanded={open}
          aria-label={open ? "Fermer l’assistant" : "Ouvrir l’assistant IA de Gabriel"}
          onClick={() => {
            setOpen((o) => !o);
            setGreeting("done");
          }}
          className="hero-bg pop flex-none rounded-full p-1.5 shadow-[0_12px_36px_rgba(3,20,55,0.35)] transition-transform hover:scale-105 active:scale-95"
        >
          <span className="block">
            <AssistantMark state="idle" large />
          </span>
        </button>
      </div>
    </div>
  );
}
