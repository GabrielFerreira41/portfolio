import type { Project } from "@/data/projects.univ";

export const projectsPerso: Project[] = [
  {
    slug: "airl",
    title: "AirI : prédire les retards de vols",
    theme: "ML prédictif",
    metric: { value: "2", label: "modèles servis par une API" },
    image: "/projets/airi.webp",
    subtitle: "Tu entres un vol, l'app te dit si tu vas être retardé — et combien de temps.",
    description:
      "J'ai construit AirI de A à Z : carte interactive des aéroports canadiens, données de vol en temps réel, météo live et deux modèles ML (LightGBM + XGBoost) pour prédire si ton vol sera retardé et estimer la durée. Frontend Next.js, backend FastAPI, déployé sur Vercel + Railway.",
    tags: ["Next.js", "FastAPI", "Python", "LightGBM", "XGBoost", "TypeScript", "Tailwind"],
    year: "2025",
    impact: "Deux modèles ML : un pour savoir si ton vol sera retardé, un autre pour estimer de combien.",
    links: [
      { label: "Code", href: "https://github.com/GabrielFerreira41/AirI" },
      { label: "Démo", href: "https://gabrielferreiraairl.vercel.app/" },
    ],
  },
  {
    slug: "portfolio-react",
    title: "Ce portfolio et son assistant IA",
    theme: "Web",
    subtitle: "Un site Next.js avec un assistant LLM qui répond aux questions sur mon parcours.",
    description:
      "Conception et développement du site : pages dynamiques, composants réutilisables, et un assistant IA branché sur un LLM via l’API Groq, en français et en anglais.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "LLM", "Groq"],
    year: "2026",
    impact: "Assistant IA intégré : pose-lui une question depuis n’importe quelle page.",
    links: [{ label: "Code", href: "https://github.com/GabrielFerreira41/portfolio" }],
  },
  {
    slug: "apprentissage-looker-studio",
    title: "Dashboard F1 sur Looker Studio",
    theme: "Data viz",
    subtitle: "Dashboards interactifs (data viz & storytelling) sur un dataset F1 (Kaggle).",
    description:
      "Exploration de Looker Studio à partir d’un dataset F1 récupéré sur Kaggle : connexion de sources, modélisation légère, création de charts, filtres et interactions, puis travail du design (layout, typographie, couleurs) pour produire des tableaux de bord clairs orientés décision.",
    tags: ["Looker Studio", "Data Viz", "Dashboard", "Storytelling"],
    year: "2026",
    impact: "Dashboard F1 lisible et pro : filtres, interactions, pages thématiques et storytelling.",
    links: [{ label: "Démo", href: "https://" }],
  },
  {
    slug: "hackathon-mila-sante-mentale",
    title: "Guardrail IA pour la santé mentale",
    theme: "LLM et NLP",
    course: "Hackathon Mila",
    metric: { value: "0,908", label: "score F1" },
    image: "/logos/hackathon-cover.jpg.webp",
    subtitle: "Système de détection de messages à haut risque pour un chatbot de soutien aux jeunes — F1 : 0.908.",
    description:
      "Dans ce hackathon Mila autour de Kids Help Phone (KHP), mon équipe et moi avons red-teamé leur chatbot, généré 6 037 conversations synthétiques bilingues et comparé trois architectures de guardrail. Solution finale : LLM-as-a-Judge (Cohere) avec seuil calibré à 0.36.",
    tags: ["AI Safety", "LLM", "NLP", "Guardrail", "Python", "Hackathon"],
    year: "2026",
    impact: "LLM-as-a-Judge → F1 : 0.908 sur 6 037 conversations bilingues (EN/FR/mix).",
    links: [{ label: "Rapport PDF", href: "/hackathon-mila-rapport.pdf" }],
  },
];