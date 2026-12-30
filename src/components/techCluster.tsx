import Image from "next/image";

export type TechItem = {
  name: string;
  logoSrc: string; // chemin dans /public, ex. "/stacks/Python.png"
};

// Ces logos sont des mots : illisibles à 20 px, et ils répètent le nom écrit à côté.
const WORDMARKS = new Set([
  "XGBoost", "LightGBM", "spaCy", "Weights & Biases", "TensorFlow", "SQLite", "MySQL", "MariaDB", "Oracle", "Neo4j", "Swagger", "VMware",
]);

export default function TechCluster({ title, items }: { title?: string; items: TechItem[] }) {
  return (
    <div>
      {title ? <h3 className="mb-3 font-semibold">{title}</h3> : null}
      <ul className="flex flex-wrap gap-x-6 gap-y-3 text-udem-navy/85">
        {items.map((t) => (
          <li key={t.name} className="inline-flex items-center gap-2">
            {t.logoSrc && !WORDMARKS.has(t.name) ? (
              <Image src={t.logoSrc} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
            ) : null}
            {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
