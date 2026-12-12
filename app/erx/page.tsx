import type { Metadata } from "next";
import { NOM_SITE, titreSite } from "@/components/espace2/portail";
import PageShell from "@/components/PageShell";
import Voisines from "@/components/idees/Voisines";
import Heros from "@/components/erx/Heros";
import Enonce from "@/components/erx/Enonce";
import Demonstration from "@/components/erx/Demonstration";
import Survol from "@/components/erx/Survol";
import Carrousel from "@/components/erx/Carrousel";
import Accordeon from "@/components/erx/Accordeon";
import { ENONCE_0, ENONCE_1, ENONCE_2 } from "@/components/erx/textes";
import "./erx.css";
import "./mobile.css";

/* ══════════════════════════════════════════════════════════════════════
   /erx — « Un ERP range. Un ERX exécute. » (12/12/2026)

   Une des trois pages d'idée (avec /garder-ou-remplacer et /sur-mesure).
   Teo : « avoir une page spécialement pour un truc […] on reprend juste
   exactement leur design et on change tout le contenu ». Celle-ci tient
   ce qu'est un ERX : un logiciel de gestion, et des agents posés
   par-dessus qui préparent le travail, que la personne valide.

   Le dessin est celui de /secteurs/groupes, bloc pour bloc : la feuille
   (./erx.css, ./mobile.css) et les composants (components/erx/) en sont
   des copies, portée `.p-groupes` renommée `.p-erx`. Les textes et les
   écrans sont neufs (components/erx/textes.ts, outils/ecrans-erx/).

   Les blocs, dans l'ordre :
    1  le héros          le verre animé, le texte, deux écrans     Heros
    1b le constat        trois paragraphes                         Enonce
    2  le principe       trois paragraphes, un écran               Enonce
    2b le schéma         avec un ERP / avec un ERX                 Demonstration
    3  le survol         quatre scènes, l'écran de la scène        Survol
    4  le carrousel      huit situations types                     Carrousel
    5  l'accordéon       quatre garanties, l'écran de l'ouverte    Accordeon
    6  le commencement   l'audit, deux boutons                     Enonce
   puis « Pour aller plus loin » (components/idees/Voisines), hors de la
   portée, à la place du « Se combine avec » des pages métier.

   Écarts au modèle : le bloc 2b, qui n'existe pas chez lui ; aucune
   ancre (elles servaient la barre du site dédié à Varelo) ; aucun
   réglage de site dédié dans les métadonnées (la page n'existe que sur
   omegaai.fr).
   ══════════════════════════════════════════════════════════════════════ */

const TITRE = "Un ERP range. Un ERX exécute.";
const DESCRIPTION =
  "Un ERP réunit vos données dans un seul logiciel. Il reste à y faire le travail : relancer, saisir, classer. Omega pose des agents par-dessus votre logiciel de gestion : ils préparent ces tâches, disent pourquoi, et vous validez. Rien ne part sans vous.";

export const metadata: Metadata = {
  title: titreSite(TITRE),
  description: DESCRIPTION,
  alternates: { canonical: "/erx" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: NOM_SITE,
    title: TITRE,
    description: DESCRIPTION,
    url: "/erx",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION },
};

export default function PageErx() {
  return (
    <PageShell>
      <div className="p-erx">
        <Heros />
        <Enonce titre={ENONCE_0.titre} paragraphes={ENONCE_0.paragraphes} />
        <Enonce titre={ENONCE_1.titre} paragraphes={ENONCE_1.paragraphes} ecran={ENONCE_1.ecran} />
        <Demonstration />
        <Survol />
        <Carrousel />
        <Accordeon />
        <Enonce
          titre={ENONCE_2.titre}
          paragraphes={ENONCE_2.paragraphes}
          renvoi={ENONCE_2.renvoi}
          boutons={ENONCE_2.boutons}
        />
      </div>
      <Voisines page="erx" />
    </PageShell>
  );
}
