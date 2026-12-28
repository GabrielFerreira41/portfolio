import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { allProjects, getProject } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  allProjects.filter((p) => p.kind === "perso").map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject("perso", (await params).slug);
  return { title: project?.title, description: project?.subtitle };
}

export default async function Page({ params }: Props) {
  const project = getProject("perso", (await params).slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
