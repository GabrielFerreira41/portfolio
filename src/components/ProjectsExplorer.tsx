"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { SiteProject } from "@/lib/projects";

const ALL = "Tous";

export default function ProjectsExplorer({ projects }: { projects: SiteProject[] }) {
  const [theme, setTheme] = useState<string>(ALL);
  const themes = [ALL, ...new Set(projects.map((p) => p.theme))];
  const shown = projects.filter((p) => theme === ALL || p.theme === theme);

  return (
    <>
      <div role="group" aria-label="Filtrer par domaine" className="mt-8 flex flex-wrap gap-2">
        {themes.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={t === theme}
            onClick={() => setTheme(t)}
            className={`min-h-11 rounded-lg border px-4 text-sm font-medium ${
              t === theme
                ? "border-udem-blue bg-udem-blue text-white"
                : "border-udem-navy/20 bg-white hover:border-udem-blue"
            }`}
          >
            {t} ({t === ALL ? projects.length : projects.filter((p) => p.theme === t).length})
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={p.href} project={p} />
        ))}
      </div>
    </>
  );
}
