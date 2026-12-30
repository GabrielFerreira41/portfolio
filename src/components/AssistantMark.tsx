export type MarkState = "idle" | "checking" | "writing" | "blocked";

const HEIGHTS = ["h-[34%]", "h-[62%]", "h-[46%]"];
const SPEED = { idle: "2.8s", checking: "1.4s", writing: "0.7s" };

/** Symbole de l’assistant : ses barres et son anneau montrent ce qu’il est en train de faire. */
export default function AssistantMark({ state, large = false }: { state: MarkState; large?: boolean }) {
  return (
    <span aria-hidden className={`relative inline-flex flex-none ${large ? "h-14 w-14" : "h-9 w-9"}`}>
      {state === "checking" ? (
        <span className="absolute -inset-1 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      ) : null}
      <span
        className={`flex h-full w-full items-center justify-center rounded-full transition-colors duration-300 ${
          state === "blocked" ? "bg-[#FFD2C9] text-[#8C1D13]" : "bg-gradient-to-br from-white to-[#A9D4FF] text-[#004A96]"
        } ${large ? "gap-1" : "gap-[3px]"}`}
      >
        {state === "blocked" ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="h-1/2 w-1/2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          HEIGHTS.map((h, i) => (
            <span
              key={h}
              className={`rounded-full bg-current ${h} ${large ? "w-1.5" : "w-1"}`}
              style={{ animation: `bar ${SPEED[state]} ease-in-out ${i * 0.16}s infinite` }}
            />
          ))
        )}
      </span>
    </span>
  );
}
