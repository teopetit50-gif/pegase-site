import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageMetiers from "@/components/metiers/PageMetiers";
import { METIERS, trouverMetier } from "@/components/metiers/textes";
import "../metiers.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return METIERS.map((m) => ({ metier: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ metier: string }> }): Promise<Metadata> {
  const { metier } = await params;
  const m = trouverMetier(metier);
  if (!m) return {};
  return {
    title: `${m.titre} | Omega.AI`,
    description: `${m.texte} ${m.enPlus.items.join(", ")}.`,
    alternates: { canonical: `/metiers/${m.slug}` },
  };
}

export default async function MetierPage({ params }: { params: Promise<{ metier: string }> }) {
  const { metier } = await params;
  const m = trouverMetier(metier);
  if (!m) notFound();
  return <PageMetiers metier={m} />;
}
