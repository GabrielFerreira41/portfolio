import Link from "next/link";
import InstitutionLogo from "@/components/InstitutionLogo";
import { getInstitution } from "@/data/institutions";
import type { SiteProject } from "@/lib/projects";

export default function ProjectCard({ project: p }: { project: SiteProject }) {
  return (
    <article className="relative flex flex-col rounded-xl border border-udem-navy/15 bg-white p-6 transition-colors hover:border-udem-blue">
      <div className="flex min-h-9 items-center justify-between gap-4">
        <p className="text-sm text-udem-navy/70">
          {p.theme} · {p.course ?? "Projet personnel"} · {p.year}
        </p>
        {p.institution ? (
          <InstitutionLogo id={p.institution} className={p.institution === "udem" ? "h-9" : "h-6"} />
        ) : null}
      </div>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">
        {/* Le lien couvre toute la carte */}
        <Link href={p.href} className="after:absolute after:inset-0 after:rounded-xl">
          {p.title}
        </Link>
      </h3>
      <p className="mt-2 text-udem-navy/80">{p.subtitle}</p>
      {p.metric ? (
        <p className="mt-4 text-sm">
          <span className="mr-2 text-2xl font-semibold"
            style={{ color: p.institution ? getInstitution(p.institution).color : undefined }}
          >{p.metric.value}</span>
          {p.metric.label}
        </p>
      ) : null}
      <p className="mt-auto pt-4 text-sm text-udem-navy/70">{p.tags.slice(0, 5).join(", ")}</p>
    </article>
  );
}
