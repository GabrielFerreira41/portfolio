import { redirect } from "next/navigation";

// Ancienne adresse : tous les projets sont maintenant sur /projets.
export default function Page() {
  redirect("/projets");
}
