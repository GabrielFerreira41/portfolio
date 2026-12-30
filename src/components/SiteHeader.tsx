"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { label: "Compétences IA", href: "/#ia" },
  { label: "Parcours", href: "/#parcours" },
  { label: "Projets", href: "/projets" },
  { label: "Sport", href: "/sport" },
  { label: "Futur", href: "/futur" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-udem-navy/10 bg-white"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" onClick={close} className="text-lg font-semibold tracking-tight">
          Gabriel Ferreira
        </Link>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu"
          className="min-h-11 rounded-lg border border-udem-navy/20 px-4 text-sm font-medium md:hidden"
        >
          {open ? "Fermer" : "Menu"}
        </button>

        <nav
          id="menu"
          aria-label="Navigation principale"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-1 border-b border-udem-navy/10 bg-white p-4 md:static md:flex md:flex-row md:items-center md:border-0 md:p-0`}
        >
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={close}
              aria-current={pathname === n.href ? "page" : undefined}
              className="rounded-lg px-3 py-3 text-udem-navy/80 hover:bg-udem-mist hover:text-udem-navy aria-[current=page]:font-medium aria-[current=page]:text-udem-blue md:py-2 md:text-[15px]"
            >
              {n.label}
            </Link>
          ))}
          <a
            href="/cv.pdf"
            download="Gabriel_Ferreira_CV.pdf"
            onClick={close}
            className="rounded-lg bg-udem-blue px-4 py-3 text-center font-medium text-white hover:bg-udem-navy md:ml-2 md:py-2 md:text-[15px]"
          >
            Télécharger le CV
          </a>
        </nav>
      </div>
    </header>
  );
}
