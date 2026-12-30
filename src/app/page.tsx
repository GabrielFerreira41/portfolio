import Image from "next/image";
import Link from "next/link";
import GuardrailBars from "@/components/GuardrailBars";
import Hero from "@/components/Hero";
import InstitutionLogo from "@/components/InstitutionLogo";
import JobMatch from "@/components/JobMatch";
import Parcours from "@/components/Parcours";
import ProjectCard from "@/components/ProjectCard";
import TechCluster from "@/components/techCluster";
import { getInstitution, type InstitutionId } from "@/data/institutions";
import { profile } from "@/data/profile";
import { allProjects, toTech } from "@/lib/projects";

const SKILLS: {
  value: string;
  unit: string;
  title: string;
  text: string;
  tools: string;
  institution?: InstitutionId;
  link: { label: string; href: string };
}[] = [
  {
    value: "LLM",
    unit: "en production",
    title: "Faire évoluer des chatbots déployés",
    text: "Évaluation de modèles, création de datasets et gestion des prompts pour améliorer la qualité et la sécurité des chatbots de la banque.",
    tools: "DeepEval, AWS Bedrock, OpenAI, Anthropic",
    institution: "bnc",
    link: { label: "Mon stage", href: "/#parcours" },
  },
  {
    value: "0,908",
    unit: "score F1",
    title: "Rendre les LLM plus sûrs",
    text: "Red-teaming d’un chatbot, génération de 6 037 conversations synthétiques et LLM-as-a-Judge calibré pour repérer les messages à haut risque.",
    institution: "mila",
    tools: "Cohere, Hugging Face, PyTorch",
    link: { label: "Guardrail santé mentale", href: "/projets-personnels/hackathon-mila-sante-mentale" },
  },
  {
    value: "0,847",
    unit: "ROC-AUC en test",
    title: "Entraîner des modèles prédictifs",
    text: "Probabilité qu’un tir devienne un but en NHL : collecte par API, création de variables, optimisation, calibration et suivi des expériences.",
    institution: "udem",
    tools: "XGBoost, Optuna, Weights & Biases",
    link: { label: "NHL Analytics", href: "/projets-universitaires/ift6758-nhl" },
  },
  {
    value: "14 000",
    unit: "articles analysés",
    title: "Extraire l’information de textes",
    text: "Entités, acronymes et relations sur le corpus CNN/DailyMail, en comparant outils classiques, Transformers et LLM.",
    institution: "udem",
    tools: "spaCy, OpenIE, Transformers",
    link: { label: "Extraction d’information", href: "/projets-universitaires/ift6285-projet2" },
  },
  {
    value: "2",
    unit: "modèles dans une app",
    title: "Livrer un produit IA complet",
    text: "AirI prédit les retards de vols : pipeline de données, API qui sert les modèles, interface cartographique et déploiement.",
    tools: "LightGBM, FastAPI, Next.js, Railway",
    link: { label: "AirI", href: "/projets-personnels/airl" },
  },
];

const LOGOS: [InstitutionId, string][] = [
  ["bnc", "h-10"],
  ["udem", "h-14"],
  ["mila", "h-9"],
  ["atempo", "h-7"],
  ["orleans", "h-14"],
];

const [guardrail, airi, ...others] = allProjects;

export default function HomePage() {
  return (
    <main>
      <Hero />

      <div className="border-b border-udem-navy/10">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4 py-7 md:justify-between">
          {LOGOS.map(([id, size]) => (
            <li key={id}>
              <InstitutionLogo id={id} className={size} />
            </li>
          ))}
        </ul>
      </div>

      <section id="offre-emploi" className="bg-udem-pale">
        <div className="section">
          <JobMatch />
        </div>
      </section>

      <section id="ia" className="section">
        <h2 className="title">Ce que je sais faire en IA</h2>
        <div className="mt-8">
          {SKILLS.map((s) => (
            <div
              key={s.title}
              className="grid gap-x-10 gap-y-3 border-t border-udem-navy/10 py-8 md:grid-cols-[200px_minmax(0,1fr)_250px]"
            >
              <p>
                <span
                  className="block text-5xl font-semibold leading-none tracking-tight"
                  style={{ color: s.institution ? getInstitution(s.institution).color : undefined }}
                >
                  {s.value}
                </span>
                <span className="mt-2 block text-udem-navy/75">{s.unit}</span>
              </p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-udem-navy/80">{s.text}</p>
              </div>
              <div className="text-udem-navy/75">
                {s.institution ? (
                  <p className="font-medium text-udem-navy">{getInstitution(s.institution).name}</p>
                ) : null}
                <p>{s.tools}</p>
                <Link href={s.link.href} className="link mt-1 inline-block py-1">
                  {s.link.label}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="parcours" className="bg-udem-pale">
        <div className="section">
          <h2 className="title">Parcours</h2>
          <Parcours />
        </div>
      </section>

      <section id="projets">
        <div className="section">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="title">Projets</h2>
            <Link href="/projets" className="link">
              Voir les {allProjects.length} projets
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="relative flex flex-col panel p-6 md:p-8">
              <InstitutionLogo id="mila" className="mb-5 h-8 self-start" />
              <h3 className="text-2xl font-semibold tracking-tight">
                <Link href={guardrail.href} className="after:absolute after:inset-0 after:rounded-2xl hover:text-udem-blue">
                  {guardrail.title}
                </Link>
              </h3>
              <p className="mt-2 text-udem-navy/80">
                Hackathon Mila, en équipe, pour Kids Help Phone : détecter la détresse d’un jeune avant que le chatbot
                réponde.
              </p>
              <p className="mt-3 text-udem-navy/80">
                6 037 conversations synthétiques en anglais et en français, trois architectures comparées, et un seuil
                calibré pour éviter de manquer les cas graves.
              </p>
              <div className="mt-auto pt-8">
                <GuardrailBars />
              </div>
            </article>

            <article className="panel relative overflow-hidden">
              <Image
                src="/projets/airi.webp"
                alt="AirI affiche un retard probable de 20 minutes pour un vol Montréal–Calgary"
                width={1600}
                height={855}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="w-full border-b border-udem-navy/10"
              />
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-semibold tracking-tight">
                  <Link href={airi.href} className="after:absolute after:inset-0 after:rounded-2xl hover:text-udem-blue">
                    {airi.title}
                  </Link>
                </h3>
                <p className="mt-2 text-udem-navy/80">
                  Tu choisis un vol, l’app estime le risque de retard et sa durée. Conçue et déployée seul.
                </p>
              </div>
            </article>

            {others.slice(0, 4).map((p) => (
              <ProjectCard key={p.href} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-udem-pale">
        <div className="section">
          <h2 className="title">Outils et langages</h2>
          <div className="mt-10">
          {profile.stackGroups.map((g) => (
            <div
              key={g.title}
              className="grid gap-x-10 gap-y-4 border-t border-udem-navy/10 py-6 md:grid-cols-[200px_minmax(0,1fr)]"
            >
              <h3 className="font-semibold">{g.title}</h3>
              <TechCluster items={g.names.map(toTech)} />
            </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-udem-navy/10">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-[260px_minmax(0,1fr)] md:gap-14">
          <Image
            src="/passions.webp"
            alt="Illustration de mes passions : tennis, boxe, Formule 1, IA et Montréal"
            width={1000}
            height={1492}
            sizes="260px"
            className="w-52 rounded-xl md:w-full"
          />
          <div>
            <h2 className="title">En dehors du code</h2>
            <p className="lead mt-4">
              Neuf ans de tennis, sept ans de judo, et maintenant la boxe. Je suis aussi la Formule 1, au point d’en
              faire un dashboard.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
              <Link href="/sport" className={"link py-1"}>
                Le sport et moi
              </Link>
              <Link href="/futur" className={"link py-1"}>
                Mes objectifs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
