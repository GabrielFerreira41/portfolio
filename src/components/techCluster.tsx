import Image from "next/image";

export type TechItem = {
  name: string;
  logoSrc: string; // chemin dans /public, ex. "/stacks/Python.png"
};

export default function TechCluster({ title, items }: { title?: string; items: TechItem[] }) {
  return (
    <div>
      {title ? <h3 className="mb-3 font-semibold">{title}</h3> : null}
      <ul className="flex flex-wrap gap-2">
        {items.map((t) => (
          <li
            key={t.name}
            className="inline-flex items-center gap-2 rounded-lg border border-udem-navy/15 bg-white px-2.5 py-1.5 text-sm text-udem-navy"
          >
            {t.logoSrc ? (
              <Image src={t.logoSrc} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
            ) : null}
            {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
