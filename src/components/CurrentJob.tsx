import InstitutionLogo from "@/components/InstitutionLogo";
import TechCluster from "@/components/techCluster";
import { getInstitution } from "@/data/institutions";
import type { ParcoursItem } from "@/data/profile";
import { toTech } from "@/lib/projects";

/** Poste actuel : identité sur la couleur de l’institution, puis missions et outils sur blanc. */
export default function CurrentJob({ item: e }: { item: ParcoursItem }) {
  const { color } = getInstitution(e.institution);

  return (
    <article className="mt-8 overflow-hidden rounded-xl border border-udem-navy/15 bg-white">
      <div
        className="grid gap-8 p-6 text-white md:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end lg:gap-14"
        style={{ backgroundColor: color }}
      >
        <div>
          <div className="inline-block rounded-lg bg-white px-5 py-4">
            <InstitutionLogo id={e.institution} className="h-12 md:h-14" />
          </div>
          <h3 className="mt-8 text-balance text-4xl font-semibold leading-none tracking-tight md:text-5xl">{e.title}</h3>
          <p className="mt-4 text-lg">{e.place}</p>
          <p className="text-lg">{e.period}</p>
        </div>
        {e.text ? <p className="text-pretty text-xl leading-relaxed md:text-2xl md:leading-snug">{e.text}</p> : null}
      </div>

      {e.missions?.length ? (
        <ul className="grid gap-x-8 gap-y-7 p-6 sm:grid-cols-2 md:p-10 lg:grid-cols-5">
          {e.missions.map((m) => (
            <li key={m.title}>
              <h4 className="text-xl font-semibold tracking-tight" style={{ color }}>
                {m.title}
              </h4>
              <p className="mt-1.5 leading-relaxed text-udem-navy/80">{m.text}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {e.stackGroups?.length ? (
        <div className="mx-6 grid gap-8 border-t border-udem-navy/15 py-7 md:mx-10 md:grid-cols-2 md:py-8">
          {e.stackGroups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-3 font-semibold">{g.title}</h4>
              <TechCluster items={g.names.map(toTech)} />
            </div>
          ))}
        </div>
      ) : null}
    </article>
  );
}
