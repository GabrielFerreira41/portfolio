import { useEffect, useState } from "react";

/** Écrit des exemples l’un après l’autre. Affiche `rest` à l’arrêt ou si les animations sont réduites. */
export function useTypedPlaceholder(examples: string[], active: boolean, rest: string) {
  const [step, setStep] = useState({ example: 0, length: 0, erasing: false });

  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = examples[step.example].length;
    const done = !step.erasing && step.length === full;
    const timer = setTimeout(
      () =>
        setStep((s) => {
          if (done) return { ...s, erasing: true };
          if (!s.erasing) return { ...s, length: s.length + 1 };
          if (s.length > 0) return { ...s, length: s.length - 1 };
          return { example: (s.example + 1) % examples.length, length: 0, erasing: false };
        }),
      done ? 2200 : step.erasing ? 18 : 45,
    );
    return () => clearTimeout(timer);
  }, [active, examples, step]);

  return active && step.length > 0 ? examples[step.example].slice(0, step.length) : rest;
}
