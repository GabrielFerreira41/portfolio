import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Sport",
  description: "Tennis, judo et boxe : ce que le sport apporte à Gabriel Ferreira.",
};

const SPORTS = [
  {
    value: "9 ans",
    title: "Tennis",
    text: "Régularité, stratégie et gestion du stress.",
    points: ["Analyser vite et décider en plein match", "Rester constant à l’entraînement", "Rebondir après une erreur"],
  },
  {
    value: "7 ans",
    title: "Judo",
    text: "Discipline, respect et maîtrise de soi.",
    points: ["Répéter, corriger, automatiser", "Gérer l’effort sous pression", "Apprendre des autres, avec humilité"],
  },
  {
    value: "En cours",
    title: "Boxe",
    text: "Cardio, coordination et concentration.",
    points: ["Progresser grâce aux retours", "Alterner intensité et récupération", "Rester lucide dans l’effort"],
  },
];

export default function SportPage() {
  return (
    <main>
      <PageHeader title="Sport">
        Le sport m’aide à garder un bon équilibre et une routine. J’essaie de transposer ça dans mes projets.
      </PageHeader>
      <div className="section">
        {SPORTS.map((s) => (
          <section
            key={s.title}
            className="grid gap-x-10 gap-y-3 border-t border-udem-navy/10 py-8 first:border-0 first:pt-0 md:grid-cols-[200px_minmax(0,1fr)_minmax(0,1fr)]"
          >
            <p className="text-4xl font-semibold leading-none tracking-tight text-udem-blue">{s.value}</p>
            <div>
              <h2 className="text-2xl font-semibold leading-none tracking-tight">{s.title}</h2>
              <p className="mt-3 text-lg text-udem-navy/80">{s.text}</p>
            </div>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed text-udem-navy/85 marker:text-udem-blue">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ))}
        <section className="mt-6 rounded-2xl bg-udem-pale p-6 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">Ce que j’en garde au travail</h2>
          <p className="lead mt-3">
            Rester constant même quand la motivation varie, me fixer des objectifs simples et les ajuster, et prendre du
            recul pour mieux gérer le stress.
          </p>
        </section>
      </div>
    </main>
  );
}
