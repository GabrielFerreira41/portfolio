export const MIN_OFFER_CHARS = 80;
export const MAX_OFFER_CHARS = 5000;

export type MatchResult = {
  isOffer: boolean;
  title: string;
  matches: { requirement: string; evidence: string; source: { label: string; href: string } }[];
  gaps: { requirement: string; comment: string }[];
};

export const EXAMPLE_OFFER = `Exemple fictif : Scientifique de données, IA générative
Entreprise de services numériques, Montréal (hybride), poste permanent

Vos responsabilités
- Évaluer et améliorer des assistants conversationnels basés sur des LLM
- Mettre en place des guardrails et des tests de sécurité
- Construire des jeux de données d'évaluation
- Déployer des modèles derrière une API

Profil recherché
- Maîtrise en informatique, IA ou domaine connexe
- Python, bibliothèques de ML, expérience du cloud AWS
- 5 ans d'expérience en science des données
- Kubernetes et Terraform
- Français et anglais`;
