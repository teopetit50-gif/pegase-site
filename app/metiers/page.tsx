import type { Metadata } from "next";
import { metaPage } from "@/lib/seo";
import PageMetiers from "@/components/metiers/PageMetiers";
import "@/components/accueil-sx/sx.css";
import "./metiers.css";

export const metadata: Metadata = metaPage({
  chemin: "/metiers",
  titre: "Logiciel de gestion par métier : BTP, grossistes, architectes",
  court: true,
  description:
    "BTP, commerce de gros, architectes, cabinets dentaires, loueurs de voitures, avocats, hôtels, groupes : les mêmes modules, plus ce que votre métier demande.",
});

export default function MetiersPage() {
  return <PageMetiers />;
}
