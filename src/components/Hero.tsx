import Image from "next/image";
import Link from "next/link";
import Assistant from "@/components/Assistant";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="hero-bg text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
        <div>
          <div className="rise flex items-center gap-4">
            <div className="h-16 w-16 flex-none overflow-hidden rounded-full border-2 border-white/80">
              <Image
                src="/profile.jpeg"
                alt="Portrait de Gabriel Ferreira"
                width={256}
                height={384}
                priority
                className="h-full w-full origin-[46%_22%] scale-[1.7] object-cover object-top"
              />
            </div>
            <p className="text-lg leading-snug">
              Bonjour, je suis Gabriel.
              <span className="block text-white/85">{profile.location}</span>
            </p>
          </div>

          <h1 className="rise mt-6 text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] [animation-delay:60ms] md:text-6xl lg:text-5xl xl:text-6xl">
            {profile.headline}
          </h1>
          <p className="rise mt-5 max-w-lg text-pretty text-lg leading-relaxed text-white/90 [animation-delay:120ms]">
            {profile.pitch}
          </p>

          <dl className="rise mt-6 max-w-lg border-t border-white/20 [animation-delay:180ms]">
            {profile.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[104px_minmax(0,1fr)] gap-x-4 border-b border-white/20 py-2.5">
                <dt className="text-white/80">{f.label}</dt>
                <dd className="sm:flex sm:flex-wrap sm:gap-x-2 lg:block xl:flex">
                  <span className="block font-semibold">{f.value}</span>
                  <span className="block text-white/80">{f.detail}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="rise mt-7 flex flex-wrap gap-3 [animation-delay:240ms]">
            <Link href="/projets" className="btn btn-white">
              Voir mes projets
            </Link>
            <a href="#offre-emploi" className="btn border border-white/60 hover:bg-white hover:text-udem-blue">
              Comparer avec ton offre
            </a>
          </div>
        </div>
        <div id="assistant-accueil">
          <Assistant id="assistant" className="max-h-[560px] lg:h-[560px]" />
        </div>
      </div>
    </section>
  );
}
