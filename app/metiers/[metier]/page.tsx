import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { metaPage } from "@/lib/seo";
import PageMetiers from "@/components/metiers/PageMetiers";
import { METIERS, trouverMetier } from "@/components/metiers/textes";
import "@/components/accueil-sx/sx.css";
import "../metiers.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return METIERS.map((m) => ({ metier: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ metier: string }> }): Promise<Metadata> {
  const { metier } = await params;
  const m = trouverMetier(metier);
  if (!m) return {};
  return metaPage({
    chemin: `/metiers/${m.slug}`,
    titre: m.seo.titre,
    court: m.seo.court,
    description: m.seo.resume,
  });
}

export default async function MetierPage({ params }: { params: Promise<{ metier: string }> }) {
  const { metier } = await params;
  const m = trouverMetier(metier);
  if (!m) notFound();
  return <PageMetiers metier={m} />;
}
