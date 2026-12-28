import type { Metadata } from "next";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { allProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projets",
  description: "Projets IA, NLP, machine learning et data de Gabriel Ferreira.",
};

export default function ProjetsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Projets</h1>
      <p className="mt-3 max-w-2xl text-lg text-udem-navy/80">
        Projets personnels, hackathon et travaux de maîtrise. Chaque fiche détaille le problème, l’approche et les
        résultats.
      </p>
      <ProjectsExplorer projects={allProjects} />
    </main>
  );
}
