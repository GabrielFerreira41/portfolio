import Link from "next/link";
import CurrentJob from "@/components/CurrentJob";
import InstitutionLogo from "@/components/InstitutionLogo";
import TechCluster from "@/components/techCluster";
import { getInstitution } from "@/data/institutions";
import { profile, type ParcoursItem } from "@/data/profile";
import { toTech } from "@/lib/projects";

const LOGO_HEIGHT: Partial<Record<ParcoursItem["institution"], string>> = {
  atempo: "h-7",
  orleans: "h-16",
  udem: "h-14",
};

/** Une étape passée : identité sur la couleur de l’institution, texte sur blanc. */
function Step({ item: e }: { item: ParcoursItem }) {
  return (
    <article className="panel grid overflow-hidden md:grid-cols-[320px_minmax(0,1fr)]">
      <div className="p-6 text-white md:p-8" style={{ backgroundColor: getInstitution(e.institution).color }}>
        <p>{e.period}</p>
        <h3 className="mt-2 text-balance text-2xl font-semibold leading-tight tracking-tight">{e.title}</h3>
        <p className="mt-2">{e.place}</p>
      </div>
      <div className="flex flex-col-reverse justify-end gap-x-10 gap-y-5 p-6 md:flex-row md:justify-between md:p-8">
        <div className="min-w-0 max-w-xl">
          <p className="leading-relaxed text-udem-navy/85">{e.text}</p>
          {e.link ? (
            <Link href={e.link.href} className="link mt-2 inline-block py-1">
              {e.link.label}
            </Link>
          ) : null}
          {e.stack?.length ? (
            <div className="mt-5">
              <TechCluster items={e.stack.map(toTech)} />
            </div>
          ) : null}
        </div>
        <div className="flex-none">
          <InstitutionLogo id={e.institution} className={LOGO_HEIGHT[e.institution]} />
        </div>
      </div>
    </article>
  );
}

export default function Parcours() {
  const [current, ...past] = profile.parcours;

  return (
    <>
      <CurrentJob item={current} />

      <div className="mt-5 space-y-5">
        {past.map((e) => (
          <Step key={e.title} item={e} />
        ))}
      </div>

      <h3 className="mt-16 text-2xl font-semibold tracking-tight">Autres étapes</h3>
      <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {profile.jalons.map((j) => (
          <li key={j.title} className="flex items-start gap-4">
            {j.institution ? (
              <span className="flex h-16 w-16 flex-none items-center justify-center overflow-hidden rounded-xl border border-udem-navy/10 bg-white p-1">
                <InstitutionLogo id={j.institution} className="h-auto max-h-full" />
              </span>
            ) : (
              <span className="flex h-16 w-16 flex-none items-center justify-center rounded-xl bg-udem-navy font-semibold text-white">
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
