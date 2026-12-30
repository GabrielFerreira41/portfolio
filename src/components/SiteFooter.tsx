import { profile } from "@/data/profile";

export default function SiteFooter() {
  return (
    <footer id="contact" className="bg-udem-navy text-white">
      {/* Marge basse : laisse la place au bouton du chat */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-28 pt-16 md:grid-cols-2">
        <div>
          <h2 className="title">Me contacter</h2>
          <p className="mt-3 text-white/85">{profile.availability}</p>
          <a
            href="/cv.pdf"
            download="Gabriel_Ferreira_CV.pdf"
            className="btn mt-6 bg-white text-udem-navy hover:bg-udem-blue hover:text-white"
          >
            Télécharger le CV
          </a>
        </div>
        <ul className="space-y-1 text-lg md:justify-self-end">
          {[
            { label: profile.contact.email, href: `mailto:${profile.contact.email}` },
            { label: profile.contact.phone, href: `tel:${profile.contact.phone.replaceAll(" ", "")}` },
            ...profile.links,
          ].map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-block py-1.5 underline decoration-white/40 underline-offset-4 hover:decoration-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
