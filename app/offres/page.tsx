import type { Metadata } from "next";
import { metaPage } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import SxBande from "@/components/accueil-sx/gen/SxBande";
import Heros from "@/components/logiciel/Heros";
import { Definition, Garanties, QuestionsErx, Situations } from "@/components/logiciel/Erx";
import Question from "@/components/logiciel/Question";
import Modules from "@/components/logiciel/Modules";
import Pourquoi from "@/components/logiciel/Pourquoi";
import { Appel, Parole } from "@/components/logiciel/Fin";
import "./logiciel.css";

/* ══════════════════════════════════════════════════════════════════════
   /offres — LA PAGE « LOGICIEL »

   24/12/2026 — Teo : « la page logiciel, copie une page du site où on a
   récupéré la police ». L'ordre des blocs, les proportions et la peinture
   derrière les écrans viennent de vesence.com/platform.

   26/12/2026 — Teo : « c'est pas le même design que les autres pages, il
   faut que tu l'adaptes à Omega, tu remplaces pas, tu adaptes ; les photos
   de fond style tableau bleu, j'aime bien ». Même contenu, même ordre, même
   peinture ; le dessin passe à la charte : marges hachurées, sections à
   filet, pastilles, titres en deux tons, bouton blanc, scènes arrondies
   (components/charte). Les cotes propres à la page sont dans logiciel.css.

   27/12/2026 — Teo : « pourquoi on ferait pas une et même page ? ». La page
   /erx, « ce qu'est un ERX », entre ici : quatre blocs, marqués (erx), dans
   components/logiciel/Erx.tsx. /erx mène à #erx (next.config.ts).

     Heros      l'en-tête, puis trois vues du logiciel qui se relaient
     Definition ce qu'est un ERX, et le tableau ERP / ERX (erx)
     Question   une question posée avec ses mots, la réponse dessous
     Modules    un module par case, sommaire collant (#catalogue = agents)
     SxBande    la trame en pointillés de l'accueil
     Pourquoi   dix outils qui se rangent autour d'une seule base
     Situations huit situations types, poste par poste (erx)
     Garanties  ce que vous réglez, ce qui est validé, où sont les données (erx)
     QuestionsErx  trois questions repliées (erx)
     Parole     la peinture seule, et notre phrase
     Appel      la fin de page de la charte

   Les écrans viennent d'outils/ecrans-erx, la peinture est une marine de
   Renoir du domaine public (public/offres/CREDITS.txt).
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = metaPage({
  chemin: "/offres",
  titre: "ERX : définition, modules et différence avec un ERP",
  description:
    "Un ERX est un logiciel de gestion qui fait une partie du travail, là où un ERP l'enregistre. Ventes, achats, stock, banque et comptabilité réunis.",
  court: true,
});

export default function OffresPage() {
  return (
    <PageShell>
      <Cadre>
        <div className="lg">
          <Heros />
          <Definition />
          <Question />
          <Modules />
          <div className="lg-trame">
            <SxBande />
          </div>
          <Pourquoi />
          <Situations />
          <Garanties />
          <QuestionsErx />
          <Parole />
          <Appel />
        </div>
      </Cadre>
    </PageShell>
  );
}
