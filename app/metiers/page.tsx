import type { Metadata } from "next";
import PageMetiers from "@/components/metiers/PageMetiers";
import { COMMUN, METIERS } from "@/components/metiers/textes";
import "@/components/accueil-sx/sx.css";
import "./metiers.css";

export const metadata: Metadata = {
  title: "Omega, réglé pour votre métier | Omega.AI",
  description: COMMUN.texte,
  alternates: { canonical: "/metiers" },
};

export default function MetiersPage() {
  return <PageMetiers metier={METIERS[0]} />;
}
