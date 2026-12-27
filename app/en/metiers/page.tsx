/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/metiers/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { metaPage } from "@/lib/seo";
import PageMetiers from "@/components/en/metiers/PageMetiers";
import "@/components/accueil-sx/sx.css";
import "@/app/metiers/metiers.css";

export const metadata: Metadata = metaPage({
  chemin: "/en/metiers",
  titre: "Management software by industry: construction, wholesale, architects",
  court: true,
  description:
    "Construction, wholesale, architects, dental practices, car rental, lawyers, hotels, groups: the same modules, plus what your industry needs.",
});

export default function MetiersPage() {
  return <PageMetiers />;
}
