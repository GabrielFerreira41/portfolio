import Image from "next/image";
import { getInstitution, type InstitutionId } from "@/data/institutions";

/** Logo officiel, à poser sur fond blanc. La taille vient de `className`. */
export default function InstitutionLogo({ id, className = "h-10" }: { id: InstitutionId; className?: string }) {
  const { name, logo } = getInstitution(id);
  if (!logo) return null;
  return (
    <Image
      src={logo.src}
      alt={name}
      width={logo.width}
      height={logo.height}
      className={`w-auto max-w-full object-contain ${className}`}
    />
  );
}
