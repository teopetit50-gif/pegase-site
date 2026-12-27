import Link from "next/link";
import { ArrowRight, GitFork, PencilRuler, Workflow, type LucideIcon } from "lucide-react";
import { LIEN_AUDIT } from "@/components/espace2/portail";
import "@/components/secteurs/se-combine.css";
import "./voisines.css";

/* ══════════════════════════════════════════════════════════════════════
   « Pour aller plus loin » — le dernier bloc des pages d'idée (12/12/2026) :
   /erx et /garder-ou-remplacer. La troisième carte mène à /studio, qui
   remplace /sur-mesure depuis le 27/12/2026.

   Teo : « avoir une page spécialement pour un truc ». Chaque page tient
   une seule idée ; ce bloc mène aux deux autres, au moment où le visiteur
   a fini de lire la sienne.

   Même dessin que « Se combine avec » des pages métier (SeCombine.tsx),
   dont il prend la place : mêmes classes `.scb`, même feuille. Seul le
   signe change : une icône au trait à la place du signe d'une offre
   (voisines.css). Posé hors de l'enveloppe scopée de la page, comme lui.
   ══════════════════════════════════════════════════════════════════════ */

export type PageIdee = "erx" | "garder-ou-remplacer" | "studio";

const PAGES: Record<PageIdee, { href: string; nom: string; raison: string; lien: string; icone: LucideIcon }> = {
  erx: {
    href: "/offres#erx",
    nom: "Un ERP range. Un ERX exécute.",
    raison:
      "Votre logiciel de gestion réunit vos données. Les agents posés par-dessus font le travail qui restait à la main.",
    lien: "Comprendre l'ERX",
    icone: Workflow,
  },
  "garder-ou-remplacer": {
    href: "/garder-ou-remplacer",
    nom: "Gardez votre logiciel, ou remplacez-le.",
    raison:
      "Omega s'installe à côté du logiciel que vous avez déjà, ou prend sa place. Vous choisissez à votre rythme.",
    lien: "Voir les deux chemins",
    icone: GitFork,
  },
  studio: {
    href: "/studio",
    nom: "Dites ce qui vous manque. Omega Studio le construit.",
    raison:
      "Vous le dites avec vos mots. Omega Studio vous montre l'écran, puis le construit dans votre logiciel dès que vous dites oui.",
    lien: "Découvrir Omega Studio",
    icone: PencilRuler,
  },
};

export default function Voisines({ page }: { page: PageIdee }) {
  const autres = (Object.keys(PAGES) as PageIdee[]).filter((cle) => cle !== page);

  return (
    <section data-monde="clair" className="scb" aria-labelledby="scb-titre">
      <div className="scb-wrap">
        <div className="scb-tete">
          <p className="scb-etiquette">Pour aller plus loin</p>
          <h2 id="scb-titre" className="scb-titre">
            Deux autres questions à vous poser.
          </h2>
          <p className="scb-chapo">Un seul appel pour en parler.</p>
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
          Réserver un appel
          <ArrowRight aria-hidden size={15} strokeWidth={1.75} />
        </Link>
      </div>
    </section>
  );
}
