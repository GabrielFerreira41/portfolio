import type { InstitutionId } from "@/data/institutions";

export type ParcoursItem = {
  period: string;
  title: string;
  place: string;
  institution: InstitutionId;
  text?: string;
  missions?: { title: string; text: string }[];
  /** Noms pris dans `stack` pour le logo ; un nom inconnu s’affiche sans logo. */
  stack?: string[];
  /** Même chose, mais rangé par famille (poste actuel). */
  stackGroups?: { title: string; names: string[] }[];
  link?: { label: string; href: string };
};

export type Jalon = {
  period: string;
  title: string;
  text: string;
  institution?: InstitutionId;
  /** Affiché à la place du logo quand il n’y en a pas. */
  initials?: string;
};

export const profile = {
    name: "Gabriel Ferreira",
    headline: "Je rends les chatbots IA plus fiables et plus sûrs.",
    /** Seul endroit à modifier quand ta disponibilité change. */
    availability: "Recherche un emploi permanent en IA / data science, dès avril 2027",
    location: "Montréal, QC",
    pitch: "J’évalue leurs réponses, je corrige leurs failles et je teste les nouveaux modèles avant leur mise en service.",
    /** Les trois infos qu’un recruteur cherche en premier. */
    facts: [
      { label: "Aujourd’hui", value: "Stagiaire AI Scientist", detail: "Banque Nationale du Canada" },
      { label: "Formation", value: "Maîtrise en IA, en cours", detail: "Université de Montréal" },
      { label: "Disponible", value: "Dès avril 2027", detail: "Emploi permanent" },
    ],
    contact: {
      phone: "+1 438 364 7987",
      email: "gabriel.ferreira@umontreal.ca",
      address: "Montréal",
    },
    ctas: [
      { label: "Voir mes projets", href: "/projets" },
      { label: "Télécharger mon CV", href: "/cv.pdf" },
    ],
    links: [
      // Mets tes vrais liens ici (GitHub/LinkedIn)
      { label: "GitHub", href: "https://github.com/GabrielFerreira41" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/gabriel-ferreira-udem/" },
    ],
    /** La première étape est mise en avant sur l’accueil. */
    parcours: [
      {
        period: "Septembre 2026 – mars 2027, stage de 6 mois",
        title: "Stagiaire AI Scientist",
        place: "Banque Nationale du Canada, équipe AI Factory",
        institution: "bnc",
        text: "L’AI Factory livre des solutions d’IA aux lignes d’affaires. J’évalue les chatbots destinés aux employés et aux clients de l’application bancaire, pour dire ce qui fonctionne et corriger le reste.",
        missions: [
          { title: "Évaluer", text: "Tester les modèles et les nouvelles fonctionnalités avant leur intégration." },
          { title: "Formaliser", text: "Documenter ce qui fonctionne ou non et le transmettre aux équipes." },
          { title: "Améliorer", text: "Faire évoluer les prompts : ajout, modification, retrait." },
          { title: "Fiabiliser", text: "Créer et corriger les datasets, pour la qualité et la sécurité (guardrails)." },
          { title: "Anticiper", text: "Suivre les nouveaux modèles et les nouvelles pratiques." },
        ],
        stackGroups: [
          { title: "Modèles, évaluation et cloud", names: ["Python", "DeepEval", "AWS", "Amazon Bedrock", "Bedrock AgentCore", "OpenAI", "Anthropic"] },
          { title: "Suivi et travail d’équipe", names: ["Datadog", "QuickSight", "Jira", "Confluence"] },
        ],
      },
      {
        period: "2025–2027",
        title: "Maîtrise en informatique, orientation IA",
        place: "Université de Montréal",
        institution: "udem",
        text: "Apprentissage machine, science des données, traitement du langage, deep learning, cryptologie. GPA : 3.767.",
        stack: ["Python", "pandas", "scikit-learn", "XGBoost", "Hugging Face", "spaCy", "SQLite", "Weights & Biases"],
        link: { label: "Projets de maîtrise", href: "/projets" },
      },
      {
        period: "2022–2024",
        title: "Développeur logiciel en apprentissage",
        place: "Atempo, Paris",
        institution: "atempo",
        text: "Fonctionnalités de gestion de systèmes de fichiers, travaux liés au Crédit d’Impôt Recherche, mise en place de l’hyperviseur KVM Proxmox.",
        stack: ["Python", "React", "JavaScript", "Swagger", "Postman", "GitLab", "VMware", "Unix", "Jira", "Figma"],
      },
      {
        period: "2021–2024",
        title: "BUT Informatique",
        place: "Université d’Orléans",
        institution: "orleans",
        text: "Parcours réalisation d’applications : conception, développement, validation. Projet : l’application du festival AR[t]CHIPEL, avec cartes, lieux touristiques et événements.",
      },
    ] as ParcoursItem[],
    jalons: [
      { period: "2026", title: "Hackathon Mila x Bell AI Fabric", text: "Une IA plus sûre pour la santé mentale des jeunes", institution: "mila" },
      { period: "2022 et 2023", title: "Startup Weekend", text: "Création d’entreprise en 54 h, prix du jury en 2022", institution: "startupWeekend" },
      { period: "2019–2022", title: "Lycée Augustin Thierry", text: "Baccalauréat STI2D", institution: "augustinThierry" },
      { period: "2019", title: "Brevet d’initiation aéronautique", text: "Aérodrome du Breuil", initials: "BIA" },
      { period: "2016", title: "Certification Cambridge", text: "Anglais, Collège Notre Dame", initials: "EN" },
    ] as Jalon[],
    /** Noms à prendre dans `stack`, regroupés pour l’accueil. */
    stackGroups: [
      { title: "IA et machine learning", names: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "LightGBM", "Hugging Face", "spaCy", "Weights & Biases", "DeepEval", "Amazon Bedrock", "OpenAI", "Anthropic", "Mistral AI", "Gemini"] },
      { title: "Données", names: ["Python", "pandas", "NumPy", "matplotlib", "SQL", "SQLite", "MySQL", "MariaDB", "Oracle", "Neo4j", "Looker Studio", "QuickSight"] },
      { title: "Développement", names: ["React", "Next.js", "TypeScript", "JavaScript", "FastAPI", "Tailwind", "PHP", "Symfony", "Java", "C", "HTML", "CSS"] },
      { title: "Outils", names: ["AWS", "Docker", "GitHub", "Datadog", "Postman", "Swagger", "Unix", "VMware", "Jira", "Confluence", "Figma"] },
    ],
    stack: [
      { name: "Python", logoSrc: "/stacks/Python.png" },
      { name: "PyTorch", logoSrc: "/stacks/Pytorch.png" },
      { name: "TensorFlow", logoSrc: "/stacks/TensorFlow.png" },
      { name: "scikit-learn", logoSrc: "/stacks/ScikitLearn.png" },
      { name: "NumPy", logoSrc: "/stacks/numpy.svg" },
      { name: "pandas", logoSrc: "/stacks/pandas.svg" },
      { name: "matplotlib", logoSrc: "/stacks/matplotlib.png" },
      { name: "Hugging Face", logoSrc: "/stacks/huggingface.png" },
      { name: "spaCy", logoSrc: "/stacks/spacy.webp" },
      { name: "Weights & Biases", logoSrc: "/stacks/W&B.svg" },

      { name: "XGBoost", logoSrc: "/stacks/xgboost.png" },
      { name: "LightGBM", logoSrc: "/stacks/lightgbm.svg" },
      { name: "FastAPI", logoSrc: "/stacks/fastapi.svg" },
      { name: "TypeScript", logoSrc: "/stacks/typescript.svg" },
      { name: "Tailwind", logoSrc: "/stacks/tailwindcss.svg" },

      { name: "React", logoSrc: "/stacks/React.png" },
      { name: "Next.js", logoSrc: "/stacks/nextjs.png" },
      { name: "JavaScript", logoSrc: "/stacks/JavaScript.png" },
      { name: "HTML", logoSrc: "/stacks/html.png" },
      { name: "CSS", logoSrc: "/stacks/CSS.webp" },
      { name: "PHP", logoSrc: "/stacks/Php.png" },
      { name: "Symfony", logoSrc: "/stacks/symphonie.png" },

      { name: "SQL", logoSrc: "/stacks/sql.jpg" },
      { name: "SQLite", logoSrc: "/stacks/SQLite.png" },
      { name: "MySQL", logoSrc: "/stacks/mysql.png" },
      { name: "MariaDB", logoSrc: "/stacks/mariadb.png" },
      { name: "Oracle", logoSrc: "/stacks/Oracle.png" },
      { name: "Neo4j", logoSrc: "/stacks/neo4j.png" },

      { name: "GitHub", logoSrc: "/stacks/Github.png" },
      { name: "Postman", logoSrc: "/stacks/Postman.svg" },
      { name: "Docker", logoSrc: "/stacks/docker.png" },
      { name: "Swagger", logoSrc: "/stacks/Swagger.png" },
      { name: "AWS", logoSrc: "/stacks/aws.svg" },
      { name: "Amazon Bedrock", logoSrc: "/stacks/bedrock.svg" },
      { name: "Bedrock AgentCore", logoSrc: "/stacks/bedrock.svg" },
      { name: "OpenAI", logoSrc: "/stacks/Chatgpt.png" },
      { name: "Anthropic", logoSrc: "/stacks/anthropic.svg" },
      { name: "DeepEval", logoSrc: "/stacks/deepeval.svg" },
      { name: "QuickSight", logoSrc: "/stacks/quicksight.svg" },
      { name: "Datadog", logoSrc: "/stacks/datadog.svg" },
      { name: "Confluence", logoSrc: "/stacks/confluence.svg" },
      { name: "Jira", logoSrc: "/stacks/Jira.png" },
      { name: "Figma", logoSrc: "/stacks/Figma.svg" },

      { name: "Looker Studio", logoSrc: "/stacks/lookerStudio.png" },
      { name: "Google Docs", logoSrc: "/stacks/googleDocs.png" },
      { name: "Google Sheets", logoSrc: "/stacks/googleSheet.png" },
      { name: "Google Slides", logoSrc: "/stacks/googleSlide.png" },

      { name: "ChatGPT", logoSrc: "/stacks/Chatgpt.png" },
      { name: "Gemini", logoSrc: "/stacks/gemini.png" },
      { name: "Mistral AI", logoSrc: "/stacks/Mistralai.png" },

      { name: "Unix", logoSrc: "/stacks/Unix.png" },
      { name: "VMware", logoSrc: "/stacks/Vmware.png" },
      { name: "C", logoSrc: "/stacks/C.png" },
      { name: "Java", logoSrc: "/stacks/java.png" },
    ],
  };