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
    "Omega est réglé pour votre métier : BTP, commerce de gros et quincaillerie, architectes. Les mêmes modules de gestion, plus ce que votre métier demande.",
});

export default function MetiersPage() {
  return <PageMetiers />;
}
