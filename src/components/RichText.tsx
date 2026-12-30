import Link from "next/link";

/** Affiche une réponse de l’IA : seuls les liens [texte](adresse) sont mis en forme. */
export default function RichText({ text, onBlue = false }: { text: string; onBlue?: boolean }) {
  const linkClass = `font-medium underline underline-offset-2 ${
    onBlue ? "text-white hover:no-underline" : "text-udem-blue hover:text-udem-navy"
  }`;
  // Le modèle met parfois du gras ou des listes malgré la consigne
  const parts = text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/^[*-] /gm, "• ").split(/(\[[^\]]*\]\([^)]*\))/g);

  return parts.map((part, i) => {
    const [, label, href] = part.match(/^\[([^\]]*)\]\(([^)]*)\)$/) ?? [];
    if (href?.startsWith("/") && !href.startsWith("//")) {
      return (
        <Link key={i} href={href} className={linkClass}>
          {label}
        </Link>
      );
    }
    if (href && /^(https?:\/\/|mailto:)/.test(href)) {
      return (
        <a key={i} href={href} target="_blank" rel="noreferrer" className={linkClass}>
          {label}
        </a>
      );
    }
    return (
      <span key={i} className="whitespace-pre-line">
        {href ? label : part}
      </span>
    );
  });
}
