import Image from "next/image";
import Link from "next/link";
import GuardrailBars from "@/components/GuardrailBars";
import InstitutionLogo from "@/components/InstitutionLogo";
import { getInstitution } from "@/data/institutions";
import TechCluster from "@/components/techCluster";
import { allProjects, getDetail, type SiteProject } from "@/lib/projects";

export default function ProjectDetail({ project: p }: { project: SiteProject }) {
  const d = getDetail(p);
  // Couleur de l’institution ; bleu nuit du site pour les projets personnels
  const color = p.institution ? getInstitution(p.institution).color : "#0B113A";
  const next = allProjects[(allProjects.findIndex((x) => x.href === p.href) + 1) % allProjects.length];

  return (
    <main>
      <header className="text-white" style={{ backgroundColor: color }}>
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 md:flex-row md:items-center md:justify-between md:py-14">
          <div>
          <Link href="/projets" className="inline-block py-2 text-white/90 underline underline-offset-4 hover:text-white">
            Tous les projets
          </Link>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">{p.subtitle}</p>
          <p className="mt-4 text-white/90">
            {p.kind === "univ" ? `Maîtrise UdeM, ${p.course}` : (p.course ?? "Projet personnel")} · {p.year}
          </p>
          {p.links?.length ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 font-medium text-udem-navy hover:underline"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ) : null}
          </div>
          {p.institution ? (
            <div className="self-start rounded-xl bg-white p-5 md:flex-none md:self-center md:p-7">
              <InstitutionLogo id={p.institution} className="h-12 md:h-20" />
            </div>
          ) : null}
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">En bref</h2>
            <p className="mt-3 text-lg leading-relaxed text-udem-navy/85">{d.summary}</p>
          </div>
          {p.impact ? (
            <div className="self-start rounded-xl border-2 p-6" style={{ borderColor: color }}>
              <h2 className="font-semibold">Résultat clé</h2>
              {p.metric ? (
                <p className="mt-2">
                  <span className="mr-2 text-4xl font-semibold" style={{ color }}>{p.metric.value}</span>
                  {p.metric.label}
                </p>
              ) : null}
              <p className="mt-2 text-udem-navy/85">{p.impact}</p>
            </div>
          ) : null}
        </div>

        {p.image ? (
          <Image
            src={p.image}
            alt={`Aperçu : ${p.title}`}
            width={1600}
            height={855}
            sizes="(min-width: 1024px) 992px, 100vw"
            className="mt-10 max-h-[520px] w-full rounded-xl border border-udem-navy/10 object-cover"
          />
        ) : null}

        {p.slug === "hackathon-mila-sante-mentale" ? (
          <div className="mt-10 max-w-2xl">
            <GuardrailBars />
          </div>
        ) : null}

        {d.sections.map((s) => (
          <section
            key={s.title}
            className="mt-10 grid gap-3 border-t border-udem-navy/15 pt-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8"
          >
            <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
            <ul className="max-w-2xl list-disc space-y-3 pl-5 leading-relaxed text-udem-navy/85 marker:text-udem-blue">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mt-10 border-t border-udem-navy/15 pt-6">
          <h2 className="text-xl font-semibold tracking-tight">Technologies</h2>
          <div className="mt-4 space-y-6">
            {d.stacks.map((s) => (
              <TechCluster key={s.title} title={s.title} items={s.items} />
            ))}
          </div>
        </section>

        {d.partners?.length ? (
          <section className="mt-10 border-t border-udem-navy/15 pt-6">
            <h2 className="text-xl font-semibold tracking-tight">Organisé par</h2>
            <div className="mt-4 flex flex-wrap items-center gap-8">
              {d.partners.map((x) => (
                <Image key={x.name} src={x.logoSrc} alt={x.name} width={130} height={44} className="h-10 w-auto object-contain" />
              ))}
            </div>
          </section>
        ) : null}

        <Link
          href={next.href}
          className="mt-14 block rounded-xl border border-udem-navy/15 p-6 hover:border-udem-blue"
        >
          <span className="text-sm text-udem-navy/70">Projet suivant</span>
          <span className="mt-1 block text-xl font-semibold text-udem-blue">{next.title}</span>
        </Link>
      </div>
    </main>
  );
}
