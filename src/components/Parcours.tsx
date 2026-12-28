import Link from "next/link";
import CurrentJob from "@/components/CurrentJob";
import InstitutionLogo from "@/components/InstitutionLogo";
import TechCluster from "@/components/techCluster";
import { getInstitution } from "@/data/institutions";
import { profile, type ParcoursItem } from "@/data/profile";
import { toTech } from "@/lib/projects";

const LOGO_HEIGHT: Partial<Record<ParcoursItem["institution"], string>> = {
  atempo: "h-9",
  orleans: "h-20",
  udem: "h-16",
};

/** Contenu d’une étape, sur la couleur de l’institution. */
function Details({ item: e }: { item: ParcoursItem }) {
  return (
    <div
      className="flex flex-1 flex-col p-6 text-white"
      style={{ backgroundColor: getInstitution(e.institution).color }}
    >
      <p className="font-medium">{e.period}</p>
      <h3 className="mt-1 text-balance text-2xl font-semibold tracking-tight">
        {e.title}
      </h3>
      <p className="mt-1">{e.place}</p>
      {e.text ? <p className="mt-4 max-w-2xl leading-relaxed">{e.text}</p> : null}
      {e.link ? (
        <Link href={e.link.href} className="mt-2 self-start py-1 font-medium underline underline-offset-4">
          {e.link.label}
        </Link>
      ) : null}
      {e.stack?.length ? (
        <div className="mt-auto pt-6">
          <TechCluster items={e.stack.map(toTech)} />
        </div>
      ) : null}
    </div>
  );
}

export default function Parcours() {
  const [current, ...past] = profile.parcours;

  return (
    <>
      <CurrentJob item={current} />

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {past.map((e) => (
          <article key={e.title} className="flex flex-col overflow-hidden rounded-xl border border-udem-navy/15">
            <div className="flex h-32 items-center justify-center bg-white p-5">
              <InstitutionLogo id={e.institution} className={LOGO_HEIGHT[e.institution]} />
            </div>
            <Details item={e} />
          </article>
        ))}
      </div>

      <h3 className="mt-14 text-2xl font-semibold tracking-tight">Autres étapes</h3>
      <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {profile.jalons.map((j) => (
          <li key={j.title} className="flex items-start gap-4">
            {j.institution ? (
              <span className="flex h-16 w-16 flex-none items-center justify-center overflow-hidden rounded-lg border border-udem-navy/15 bg-white p-1">
                <InstitutionLogo id={j.institution} className="h-auto max-h-full" />
              </span>
            ) : (
              <span className="flex h-16 w-16 flex-none items-center justify-center rounded-lg bg-udem-navy font-semibold text-white">
                {j.initials}
              </span>
            )}
            <div>
              <p
                className="text-sm font-medium"
                style={j.institution ? { color: getInstitution(j.institution).color } : undefined}
              >
                {j.period}
              </p>
              <p className="font-semibold">{j.title}</p>
              <p className="text-udem-navy/75">{j.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
