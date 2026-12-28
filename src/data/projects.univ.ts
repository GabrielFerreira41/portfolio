export type Theme = "LLM et NLP" | "ML prédictif" | "Data viz" | "Web" | "Éthique de l’IA";

export type Project = {
    slug: string;
    title: string;
    subtitle: string;
    description?: string;
    tags: string[];
    year?: string;
    impact?: string;
    links?: { label: string; href: string }[];
    /** Cours associé, pour les projets universitaires. */
    course?: string;
    theme: Theme;
    /** Chiffre clé affiché sur les cartes. */
    metric?: { value: string; label: string };
    image?: string;
  };
  
  export const projectsUniv: Project[] = [
    {
      slug: "ift6758-nhl",
      title: "NHL Analytics : prédire les buts",
      course: "IFT 6758",
      theme: "ML prédictif",
      metric: { value: "0,847", label: "ROC-AUC en test" },
      subtitle:
        "API NHL → cache/SQLite → nettoyage SHOT/GOAL → visualisations → modèle xG (XGBoost/Optuna).",
      description:
        "Projet end-to-end : ingestion play-by-play, pipeline reproductible, outil interactif, visualisations (heatmaps), puis modélisation de P(goal|shot).",
      tags: ["Python", "API", "SQLite", "Pandas", "EDA", "Data Viz", "XGBoost"],
      year: "Automne 2025",
      impact: "xG XGBoost : ROC-AUC test 0.8472 (saison régulière 2020–2021).",
      links: [
        { label: "Code", href: "https://github.com/..." },
        { label: "W&B", href: "https://wandb.ai/..." },
      ],
    },
    {
      slug: "ift6285-projet1",
      title: "Cartographie de la recherche en NLP",
      course: "IFT 6285",
      theme: "LLM et NLP",
      subtitle:
        "Extraction/filtrage ACL Anthology + analyse des tendances + classification (Transformers/LLM).",
      description:
        "Cartographie de la littérature TALN à partir de métadonnées ACL puis expérimentations de classification sur datasets publics.",
      tags: ["NLP", "Data Analysis", "Text Classification", "Transformers", "LLM"],
      year: "Automne 2025",
      links: [
        { label: "Code", href: "https://github.com/..." },
        { label: "Rapport", href: "https://..." },
      ],
    },
    {
      slug: "ift6285-projet2",
      title: "Extraction d’information sur CNN/DailyMail",
      course: "IFT 6285",
      theme: "LLM et NLP",
      metric: { value: "14 000", label: "articles analysés" },
      subtitle:
        "Comparer spaCy/OpenIE/Transformers/LLM pour NER, acronymes et relations à grande échelle.",
      description:
        "Extraction d’entités et triplets (sujet-relation-objet) sur ~14k articles CNN/DailyMail avec post-traitements (confidence, coréférence, filtre NER).",
      tags: ["NLP", "Information Extraction", "OpenIE", "spaCy", "CoreNLP", "LLM"],
      year: "Automne 2025",
      impact:
        "Post-traitement : coréférence + filtre NER → ~49% relations rejetées pour améliorer la lisibilité.",
      links: [
        { label: "Code", href: "https://github.com/..." },
        { label: "Rapport", href: "https://..." },
      ],
    },
    {
      slug: "ift6390",
      title: "Prévision de consommation CVAC",
      course: "IFT 6390",
      theme: "ML prédictif",
      metric: { value: "4 h", label: "d’horizon de prévision" },
      subtitle:
        "Prévision multi-horizon (jusqu’à 4h / 16 pas) avec météo + historique de consommation.",
      description:
        "Projet de séries temporelles sur 1 an de données (températures, humidité, vent, ensoleillement) pour prédire la consommation CVAC à court terme.",
      tags: ["Time Series", "Forecasting", "Machine Learning"],
      year: "Hiver 2025",
      links: [{ label: "Notebook", href: "https://github.com/..." }],
    },
    {
      slug: "ift6261",
      title: "Biais cognitifs et IA",
      course: "IFT 6261",
      theme: "Éthique de l’IA",
      subtitle: "Synthèse : définitions, expériences clés et impacts modernes (dont IA).",
      description:
        "Travail de synthèse structuré sur les biais cognitifs et leurs implications dans la prise de décision et les systèmes d’IA.",
      tags: ["AI Ethics", "Cognitive Bias", "Scientific Writing"],
      year: "2025",
      links: [{ label: "Texte", href: "https://..." }],
    },
  ];