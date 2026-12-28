import { institutions } from "@/data/institutions";

const BARS = [
  { name: "Classifieur encoder", f1: 0.66, label: "0,66" },
  { name: "LLM-as-a-Judge calibré", f1: 0.908, label: "0,908" },
];

/** Score F1 des approches testées au hackathon Mila. */
export default function GuardrailBars() {
  return (
    <figure>
      <figcaption className="text-sm text-udem-navy/70">Score F1 maximal par approche (1 = parfait)</figcaption>
      {BARS.map((b, i) => (
        <div key={b.name} className="mt-3">
          <div className="flex justify-between gap-4 text-sm font-medium">
            <span>{b.name}</span>
            <span>{b.label}</span>
          </div>
          <div className="mt-1 h-4 rounded bg-udem-navy/10">
            <div
              className="h-full rounded bg-udem-navy/40"
              style={{ width: `${b.f1 * 100}%`, backgroundColor: i ? institutions.mila.color : undefined }}
            />
          </div>
        </div>
      ))}
    </figure>
  );
}
