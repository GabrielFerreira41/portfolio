import { projectsPerso } from "@/data/projects.perso";
import { projectsPersoDetails } from "@/data/projects.perso.details";
import { projectsUniv, type Project } from "@/data/projects.univ";
import { projectsUnivDetails } from "@/data/projects.univ.details";
import { profile } from "@/data/profile";
import type { InstitutionId } from "@/data/institutions";
import type { TechItem } from "@/components/techCluster";

export type SiteProject = Project & { kind: "perso" | "univ"; href: string; institution?: InstitutionId };

// Les liens pas encore renseignés ("https://github.com/...") restent dans les
// données mais ne sont jamais affichés.
const isRealLink = (href: string) =>
  !href.includes("...") && href !== "https://" && href !== "#";

const prepare = (p: Project, kind: SiteProject["kind"], base: string): SiteProject => ({
  ...p,
  kind,
  institution: kind === "univ" ? "udem" : p.course === "Hackathon Mila" ? "mila" : undefined,
  href: `${base}/${p.slug}`,
  links: p.links?.filter((l) => isRealLink(l.href)),
});

// Ordre d’affichage : les projets IA les plus parlants d’abord.
const ORDER = ["hackathon-mila-sante-mentale", "airl", "ift6758-nhl", "ift6285-projet2", "ift6285-projet1", "ift6390"];
const rank = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);

export const allProjects: SiteProject[] = [
  ...projectsPerso.map((p) => prepare(p, "perso", "/projets-personnels")),
  ...projectsUniv.map((p) => prepare(p, "univ", "/projets-universitaires")),
].sort((a, b) => rank(a.slug) - rank(b.slug));

export const getProject = (kind: SiteProject["kind"], slug: string) =>
  allProjects.find((p) => p.kind === kind && p.slug === slug);

export const toTech = (name: string): TechItem =>
  profile.stack.find((t) => t.name.toLowerCase() === name.toLowerCase()) ?? { name, logoSrc: "" };

export type SiteProjectDetail = {
  summary?: string;
  sections: { title: string; bullets: string[] }[];
  stacks: { title: string; items: TechItem[] }[];
  partners?: { name: string; logoSrc: string }[];
};

/** Les projets sans fiche détaillée retombent sur leur description et leurs tags. */
export function getDetail(p: SiteProject): SiteProjectDetail {
  const perso = p.kind === "perso" ? projectsPersoDetails[p.slug] : undefined;
  if (perso) {
    return {
      summary: perso.tl_dr,
      sections: perso.sections,
      stacks: [
        { title: "Machine learning", items: perso.mlStack },
        { title: "Développement", items: perso.devStack },
        { title: "Déploiement", items: perso.deployStack },
      ],
      partners: perso.partners,
    };
  }
  const univ = p.kind === "univ" ? projectsUnivDetails[p.slug] : undefined;
  return {
    summary: univ?.tl_dr ?? p.description,
    sections: univ?.sections ?? [],
    stacks: [{ title: "", items: (univ?.stack ?? p.tags).map(toTech) }],
  };
}
