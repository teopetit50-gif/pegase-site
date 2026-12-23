import type { Metadata } from "next";
import { estAnglais, existeEnAnglais, versAnglais, versFrancais } from "@/lib/langues";

/* ══════════════════════════════════════════════════════════════════════
   Le titre et le résumé qu'affichent Google et les IA (23/12/2026)

   Teo : « un bête de référencement ». Chaque page passe par ici : le titre
   de l'onglet dit d'abord ce que la personne cherche, puis la marque ;
   l'adresse canonique et les deux langues (hreflang) sont écrites dans la
   page, plus seulement dans le plan du site ; le partage (LinkedIn,
   WhatsApp) reprend le même titre et le même résumé.

   Le GRAND TITRE affiché dans la page ne vient pas d'ici.

   `court` : « | Omega » au lieu de « | Omega ERX », quand le titre est déjà
   long. Les titres et leur raison sont dans le document « Être recommandé
   par les IA », onglet « Sur le site ».
   ══════════════════════════════════════════════════════════════════════ */

const MARQUE = "Omega";

export function langues(chemin: string): NonNullable<Metadata["alternates"]> {
  const fr = versFrancais(chemin);
  if (!existeEnAnglais(fr)) return { canonical: chemin };
  return {
    canonical: chemin,
    languages: { fr, en: versAnglais(fr), "x-default": fr },
  };
}

export function metaPage(p: {
  chemin: string;
  titre: string;
  description: string;
  court?: boolean;
}): Metadata {
  return {
    title: `${p.titre} | ${MARQUE}${p.court ? "" : " ERX"}`,
    description: p.description,
    alternates: langues(p.chemin),
    openGraph: {
      type: "website",
      locale: estAnglais(p.chemin) ? "en_US" : "fr_FR",
      siteName: MARQUE,
      title: p.titre,
      description: p.description,
      url: p.chemin,
      /* Déclarer un bloc openGraph remplace celui que Next déduit, image
         comprise : sans cette ligne la page part sans visuel. */
      images: [estAnglais(p.chemin) ? "/en/opengraph-image" : "/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title: p.titre, description: p.description },
  };
}
