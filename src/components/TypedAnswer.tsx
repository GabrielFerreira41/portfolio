"use client";

import { useEffect, useState } from "react";
import RichText from "@/components/RichText";

/** Pour fond bleu. Texte écrit au fil de sa réception, lissé : le modèle l’envoie par paquets irréguliers. */
export default function TypedAnswer({ text, complete }: { text: string; complete: boolean }) {
  const [shown, setShown] = useState(complete ? text.length : 0); // déjà lu : pas de nouvelle frappe
  const typing = !complete || shown < text.length;

  useEffect(() => {
    if (shown >= text.length) return;
    const frame = requestAnimationFrame(() => {
      const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Accélère quand du retard s’accumule, pour ne jamais faire attendre
      const step = Math.max(2, Math.ceil((text.length - shown) / 60));
      setShown(instant ? text.length : Math.min(text.length, shown + step));
    });
    return () => cancelAnimationFrame(frame);
  }, [shown, text]);

  // Un lien [texte](adresse) reste caché tant qu’il n’est pas complet
  const visible = text.slice(0, shown);
  return (
    <>
      <RichText onBlue text={typing ? visible.replace(/\[[^\]]*(\](\([^)]*)?)?$/, "").replace(/\*+$/, "") : visible} />
      {typing ? (
        <span aria-hidden className="ml-0.5 inline-block h-[1.1em] w-[3px] translate-y-[0.2em] animate-pulse bg-white" />
      ) : null}
    </>
  );
}
