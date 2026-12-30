import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Futur",
  description: "Les objectifs professionnels de Gabriel Ferreira.",
};

const GOALS = [
  {
    when: "Jusqu’en mars 2027",
    title: "Terminer mon stage",
    text: "Apprendre et contribuer à la Banque Nationale du Canada, au sein de l’AI Factory.",
  },
  {
    when: "Dès avril 2027",
    title: "Travailler au Québec",
    text: "Trouver un emploi permanent en IA / data science et consolider mes bases en industrie.",
  },
  {
    when: "Plus tard",
    title: "Voir plus loin",
    text: "Continuer l’aventure aux États-Unis ou revenir en France, selon les occasions.",
  },
];

const FIELDS = [
  { title: "IA et science des données", text: "Évaluer, entraîner et améliorer des modèles utiles." },
  { title: "Ingénierie des données", text: "Construire des pipelines propres et fiables." },
  { title: "Visualisation", text: "Raconter une histoire claire avec les données." },
];

export default function FuturPage() {
  return (
    <main>
      <PageHeader title="Mes objectifs">
        Je vis à Montréal et je termine ma maîtrise en IA. Mon but est de rester au Québec pour travailler et gagner en expérience.
      </PageHeader>

      <div className="section">
        <ol className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {GOALS.map((g) => (
            <li key={g.title} className="border-t-2 border-udem-blue pt-5">
              <p className="font-medium text-udem-blue">{g.when}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{g.title}</h2>
              <p className="mt-2 text-lg leading-relaxed text-udem-navy/80">{g.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-udem-pale">
        <div className="section">
          <h2 className="title">Les domaines qui m’attirent</h2>
          <dl className="mt-8">
            {FIELDS.map((f) => (
              <div
                key={f.title}
                className="grid gap-x-10 gap-y-1 border-t border-udem-navy/10 py-5 md:grid-cols-[320px_minmax(0,1fr)]"
              >
                <dt className="text-xl font-semibold tracking-tight">{f.title}</dt>
                <dd className="text-lg text-udem-navy/80">{f.text}</dd>
              </div>
            ))}
          </dl>
          <a href={`mailto:${profile.contact.email}`} className="btn btn-blue mt-6">
            Me proposer un poste
          </a>
        </div>
      </div>
    </main>
  );
}
