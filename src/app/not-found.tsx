import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <main>
      <PageHeader title="Cette page n’existe pas">Le lien est peut-être incorrect, ou la page a été déplacée.</PageHeader>
      <div className="section flex flex-wrap gap-3">
        <Link href="/" className="btn btn-blue">
          Retour à l’accueil
        </Link>
        <Link href="/projets" className="btn btn-line">
          Voir mes projets
        </Link>
      </div>
    </main>
  );
}
