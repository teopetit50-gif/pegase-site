/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/garder-ou-remplacer/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { NOM_SITE } from "@/components/en/espace2/portail";
import PageShell from "@/components/en/PageShell";
import Voisines from "@/components/en/idees/Voisines";
import Heros from "@/components/en/garder/Heros";
import Bandeau from "@/components/en/garder/Bandeau";
import Chemins from "@/components/en/garder/Chemins";
import Pourquoi from "@/components/en/garder/Pourquoi";
import Engagements from "@/components/en/garder/Engagements";
import Garder from "@/components/en/garder/Garder";
import Remplacer from "@/components/en/garder/Remplacer";
import Situations from "@/components/en/garder/Situations";
import Comparer from "@/components/en/garder/Comparer";
import Donnees from "@/components/en/garder/Donnees";
import Outils from "@/components/en/garder/Outils";
import Questions from "@/components/en/garder/Questions";
import { META } from "@/components/en/garder/textes";
import "@/app/garder-ou-remplacer/garder.css";

/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — « Gardez votre logiciel, ou remplacez-le. »
   (12/12/2026)

   Teo : les pages d'Omega ne disaient pas « le fait d'avoir deux choix,
   soit on se branche, soit on remplace tout ». Trois pages d'idée
   reprennent chacune le dessin d'une page métier et changent tout son
   contenu : /erx, /sur-mesure, et celle-ci, AU DESSIN DE /secteurs/avocats
   (Tamila sur le modèle Radius, 11/11/2026). Titre validé par Teo.

   LE DESSIN EST COPIÉ, LES MOTS SONT NEUFS. Composants, classes, CSS et
   animations sont recopiés de components/secteurs/avocats et
   d'avocats.css dans components/garder et garder.css, à la portée près
   (`.p-avocats` → `.p-garder`) : la page tient debout sans les fichiers
   de la page métier. Ce qui était propre au site dédié Tamila (marque,
   titre de site, adresse canonique de secteur) n'est pas repris : la page
   est celle d'Omega. Tous les textes sont dans components/garder/
   textes.ts, qui dit d'où vient chaque phrase sur l'hébergement.

   LES SECTIONS, dans l'ordre du modèle, et ce qu'elles portent ici :
     1. héros          — le titre, le chapô, l'écran « À valider » ;
     2. bandeau        — les neuf tâches que les agents préparent ;
     +  schéma         — EN PLUS du modèle : « Aujourd'hui / Vous gardez /
                         Vous remplacez » (components/schema/Schema.tsx),
                         le schéma des comptes rendus de rendez-vous ;
     3. « pourquoi »   — votre point de départ : l'investissement déjà
                         fait, et les deux chemins en trois cartes ;
     4. grille de six  — six engagements valables pour les deux chemins ;
     5. « plan »       — chemin 1, vous gardez : ce qu'Omega ajoute ;
     6. « rapport »    — chemin 2, vous remplacez : ce que cela demande ;
     7. « matières »   — trois situations de départ, en cartes photo ;
     8. formules       — les deux chemins côte à côte (bascule), sans prix ;
     9. bloc sombre    — vos données, avec les mots de /vos-donnees ;
    10. intégrations   — « Vos outils restent en place » ;
    11. accordéon      — les questions posées en rendez-vous.
   Puis « Pour aller plus loin » (components/idees/Voisines.tsx), hors de
   l'enveloppe, à la place du « Se combine avec » des pages métier.

   LES VISUELS. Aucune photo du Palais de justice : le fond passé en
   caractères est refait sur une façade vitrée (public/garder/fond-facade.jpg,
   voir public/garder/LICENCES.txt) ; l'écran du héros est peint sur
   des données d'exemple (public/erx/ecrans/enonce-logiciel.webp, atelier
   outils/ecrans-erx) ; les trois cartes
   photo viennent de public/photos.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: `${META.titre} | ${NOM_SITE}`,
  description: META.description,
  alternates: { canonical: "/en/garder-ou-remplacer" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: NOM_SITE,
    title: META.titre,
    description: META.description,
    url: "/en/garder-ou-remplacer",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: META.titre, description: META.description },
};

export default function PageGarderOuRemplacer() {
  return (
    <PageShell>
      <div className="p-garder">
        <Heros />
        <Bandeau />
        <Chemins />
        <Pourquoi />
        <Engagements />
        <Garder />
        <Remplacer />
        <Situations />
        <Comparer />
        <Donnees />
        <Outils />
        <Questions />
      </div>
      <Voisines page="garder-ou-remplacer" />
    </PageShell>
  );
}
