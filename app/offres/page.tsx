import type { Metadata } from "next";
import { metaPage } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import Heros from "@/components/logiciel/Heros";
import Question from "@/components/logiciel/Question";
import Modules from "@/components/logiciel/Modules";
import Pourquoi from "@/components/logiciel/Pourquoi";
import { Appel, Parole } from "@/components/logiciel/Fin";
import "./logiciel.css";

/* ══════════════════════════════════════════════════════════════════════
   /offres — LA PAGE « LOGICIEL », AU DESSIN DE VESENCE.COM/PLATFORM

   24/12/2026 — Teo : « la page logiciel, copie une page du site où on a
   récupéré la police, je n'aime pas trop son design ». La police vient de
   vesence.com (app/_polices, app/finition-texte.css) ; leur page
   équivalente est « Platform Overview ». Elle remplace le dessin de
   /secteurs/architectes, posé le 12/12.

   CE QUI EST REPRIS : l'ordre des blocs, les proportions, les cartes
   claires, la peinture fondue derrière les écrans, le sommaire qui suit.
   CE QUI EST À NOUS : les mots (components/logiciel/textes.ts), les écrans
   d'Omega (outils/ecrans-erx) et la peinture, une marine de Renoir du
   domaine public (public/offres/CREDITS.txt).

     Platform Overview                → Heros, trois vues qui se relaient
     Connected to the tools…          → Question
     Inside the platform              → Modules (#catalogue = les agents)
     Why, « All the context… »        → Pourquoi
     Portrait et mot d'un client      → Parole : une façade et notre phrase,
                                        Omega n'invente aucun client
     In the tools your team…          → Appel

   Partent avec l'ancien dessin : le schéma du cycle, le globe, la rangée
   de logos et les quatre cartes du blog (tout est au commit 22dfa2f).
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = metaPage({
  chemin: "/offres",
  titre: "Les modules : ventes, achats, stock, banque",
  description:
    "Ventes, achats, stock, banque, comptabilité et documents partagent les mêmes données. Des agents IA y relancent, saisissent et répondent.",
});

export default function OffresPage() {
  return (
    <PageShell>
      <Cadre gouttieres={false}>
        <div className="lg">
          <Heros />
          <Question />
          <Modules />
          <Pourquoi />
          <Parole />
          <Appel />
        </div>
      </Cadre>
    </PageShell>
  );
}
