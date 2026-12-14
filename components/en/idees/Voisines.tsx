/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/idees/Voisines.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import { ArrowRight, GitFork, PencilRuler, Workflow, type LucideIcon } from "lucide-react";
import { LIEN_AUDIT } from "@/components/en/espace2/portail";
import "@/components/secteurs/se-combine.css";
import "@/components/idees/voisines.css";

/* ══════════════════════════════════════════════════════════════════════
   « Pour aller plus loin » — le dernier bloc des trois pages d'idée
   (12/12/2026) : /erx, /garder-ou-remplacer, /sur-mesure.

   Teo : « avoir une page spécialement pour un truc ». Chaque page tient
   une seule idée ; ce bloc mène aux deux autres, au moment où le visiteur
   a fini de lire la sienne.

   Même dessin que « Se combine avec » des pages métier (SeCombine.tsx),
   dont il prend la place : mêmes classes `.scb`, même feuille. Seul le
   signe change : une icône au trait à la place du signe d'une offre
   (voisines.css). Posé hors de l'enveloppe scopée de la page, comme lui.
   ══════════════════════════════════════════════════════════════════════ */

export type PageIdee = "erx" | "garder-ou-remplacer" | "sur-mesure";

const PAGES: Record<PageIdee, { href: string; nom: string; raison: string; lien: string; icone: LucideIcon }> = {
  erx: {
    href: "/en/erx",
    nom: "An ERP stores. An ERX executes.",
    raison:
      "Your business software brings your data together. The agents placed on top prepare the tasks that were still done by hand, and you approve.",
    lien: "Understand the ERX",
    icone: Workflow,
  },
  "garder-ou-remplacer": {
    href: "/en/garder-ou-remplacer",
    nom: "Keep your software, or replace it.",
    raison:
      "Omega connects to the software you already have, or takes its place. The two paths can be combined, and you choose at your own pace.",
    lien: "See both paths",
    icone: GitFork,
  },
  "sur-mesure": {
    href: "/en/sur-mesure",
    nom: "The way you work becomes your software.",
    raison:
      "You describe what you do by hand today. We set it up, add it or build it into your software.",
    lien: "See custom work",
    icone: PencilRuler,
  },
};

export default function Voisines({ page }: { page: PageIdee }) {
  const autres = (Object.keys(PAGES) as PageIdee[]).filter((cle) => cle !== page);

  return (
    <section data-monde="clair" className="scb" aria-labelledby="scb-titre">
      <div className="scb-wrap">
        <div className="scb-tete">
          <p className="scb-etiquette">Going further</p>
          <h2 id="scb-titre" className="scb-titre">
             Two more questions you&apos;re probably asking yourself. </h2>
          <p className="scb-chapo">A single audit covers it all.</p>
        </div>

        <div className="scb-cartes">
          {autres.map((cle) => {
            const { href, nom, raison, lien, icone: Icone } = PAGES[cle];
            return (
              <Link key={href} href={href} className="scb-carte">
                <span aria-hidden className="scb-signe scb-signe-trait">
                  <Icone size={22} strokeWidth={1.6} />
                </span>
                <h3 className="scb-nom">{nom}</h3>
                <p className="scb-raison">{raison}</p>
                <span className="scb-lien">
                  {lien}
                  <ArrowRight aria-hidden size={15} strokeWidth={1.75} />
                </span>
              </Link>
            );
          })}
        </div>

        <Link href={LIEN_AUDIT} className="scb-tout">
           Book an audit <ArrowRight aria-hidden size={15} strokeWidth={1.75} />
        </Link>
      </div>
    </section>
  );
}
