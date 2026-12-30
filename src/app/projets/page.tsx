import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { allProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projets",
  description: "Projets IA, NLP, machine learning et data de Gabriel Ferreira.",
};

export default function ProjetsPage() {
  return (
    <main>
      <PageHeader title="Projets">
        Projets personnels, hackathon et travaux de maîtrise. Chaque fiche détaille le problème, l’approche et les
        résultats.
      </PageHeader>
      <div className="shell pb-16 pt-2 md:pb-24">
        <ProjectsExplorer projects={allProjects} />
      </div>
    </main>
  );
}
