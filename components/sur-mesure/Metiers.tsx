/* ══════════════════════════════════════════════════════════════════════
   /sur-mesure — Metiers.tsx : les demandes entendues en rendez-vous (12/12/2026)

   COPIÉ le 12/12/2026 de `components/secteurs/btp/Metiers.tsx` (les deux rubans de situations par corps
   d'état de Daliro, portés de la grille de témoignages de Vertex le 24/09). Le modèle était un balisage
   d'une seule ligne où chaque carte était écrite deux fois (la boucle du défilement) ; il est ici RÉÉCRIT
   À LA MAIN, piloté par deux tableaux, avec EXACTEMENT les mêmes classes : deux rubans, cinq cartes puis
   quatre, chaque ruban doublé pour boucler, les deux dégradés de bord, la carte « mise en avant » (fond
   plein, ombre, étiquette) aux mêmes rangs que sur le modèle. Le nom de l'export reste `Testimonials`
   pour que la page se lise comme celle du modèle.

   CE NE SONT PAS DES TÉMOIGNAGES (docs/08 : pas de faux client). Chaque carte est une DEMANDE entendue
   en rendez-vous, mise en scène, sans nom, sans guillemets. La ligne grise dit le service concerné, par
   nature (les frais bancaires relèvent de la comptabilité), jamais une entreprise. La neuvième carte est
   celle du lecteur.

   Défilement : `msr-defile-gauche-lent` / `msr-defile-droite-lent` (app/sur-mesure/sur-mesure.css).
   Images : /sur-mesure/glyphes/.
   ══════════════════════════════════════════════════════════════════════ */
/* eslint-disable @next/next/no-img-element -- les glyphes des cartes sont de petits SVG décoratifs à
   taille fixe (public/sur-mesure/) : next/image n'optimise pas le SVG. Même choix que le modèle. */
import React from "react";

type Demande = { texte: string; titre: string; service: string; glyphe: string; avant?: boolean };

const G = "/sur-mesure/glyphes";

const RUBAN_HAUT: Demande[] = [
  { avant: true, texte: "Chaque matin, quelqu'un copie les ventes de la veille dans un tableur avant la réunion.", titre: "Tableau du matin", service: "Direction", glyphe: `${G}/tableau.svg` },
  { texte: "Un article passe sous son seuil, et personne ne le voit avant la rupture.", titre: "Alerte de stock", service: "Magasin", glyphe: `${G}/stock.svg` },
  { texte: "Les devis partent, puis plus rien : personne n'a le temps de les relancer.", titre: "Relance des devis", service: "Commerce", glyphe: `${G}/relance.svg` },
  { texte: "Les frais bancaires se saisissent ligne à ligne, relevé après relevé.", titre: "Frais bancaires", service: "Comptabilité", glyphe: `${G}/banque.svg` },
  { avant: true, texte: "Chaque document reçu est renommé, puis rangé à la main dans le bon dossier.", titre: "Classement des documents", service: "Administratif", glyphe: `${G}/documents.svg` },
];

const RUBAN_BAS: Demande[] = [
  { texte: "La balance client se refait dans un tableur à chaque fin de mois.", titre: "Balance client", service: "Comptabilité", glyphe: `${G}/balance.svg` },
  { texte: "Entre vos deux sociétés, chaque facture se ressaisit à la main des deux côtés.", titre: "Facturation entre sociétés", service: "Gestion", glyphe: `${G}/societes.svg` },
  { texte: "Une commande passée en ligne ne retire rien du stock : il faut le corriger après coup.", titre: "Commandes en ligne et stock", service: "Vente en ligne", glyphe: `${G}/vente.svg` },
  { avant: true, texte: "Votre demande n'est pas dans cette liste. Racontez-la en rendez-vous : elle devient le sujet suivant de votre récapitulatif.", titre: "La vôtre", service: "À raconter", glyphe: `${G}/vous.svg` },
];

function Carte({ d }: { d: Demande }) {
  return (
    <figure
      className={`flex w-80 shrink-0 flex-col justify-between gap-6 rounded-lg border border-[#e6e6e6] p-6 transition-colors ${d.avant ? "bg-[#ffffff] shadow-md shadow-black/5" : "bg-[#ffffff]/50 hover:bg-[#ffffff]"}`}
    >
      <div className="space-y-4">
        {d.avant ? <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#737373]">Demande</span> : null}
        <p className="text-[#171717] text-sm leading-relaxed text-balance">{d.texte}</p>
      </div>
      <figcaption className="flex items-center gap-3">
        <div className="ring-[#171717]/10 aspect-square size-9 overflow-hidden rounded-lg border border-transparent shadow-md shadow-black/15 ring-1">
          <img alt="" loading="lazy" width="120" height="120" decoding="async" className="h-full w-full object-cover" style={{ color: "transparent" }} src={d.glyphe} />
        </div>
        <div className="space-y-px">
          <p className="text-sm font-medium">{d.titre}</p>
          <p className="text-[#737373] text-xs">{d.service}</p>
        </div>
      </figcaption>
    </figure>
  );
}

/* Un ruban : la même suite de cartes posée deux fois, la seconde cachée aux lecteurs d'écran. */
function Ruban({ cartes, sens }: { cartes: Demande[]; sens: "gauche" | "droite" }) {
  const defile = sens === "gauche" ? "msr-defile-gauche-lent" : "msr-defile-droite-lent";
  return (
    <div className="group relative flex overflow-hidden">
      {[false, true].map((double) => (
        <div key={String(double)} aria-hidden={double} className={`flex shrink-0 items-stretch gap-4 pr-4 group-hover:[animation-play-state:paused] ${defile}`}>
          {cartes.map((d) => (
            <Carte key={d.titre} d={d} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20">
      <section className="bg-[#ffffff]">
        <div className="border-t border-dashed border-[#e6e6e6]" />
        <div className="border-b border-dashed border-[#e6e6e6] px-6 pb-8 md:px-12 md:pb-12 pt-16 text-center">
          <h2 className="text-xl font-medium sm:text-2xl md:text-3xl lg:text-4xl text-[#171717]">Chaque entreprise a ses propres demandes</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#737373]">
            Voici celles que nous entendons en rendez-vous, sans le nom de ceux qui les ont faites. La vôtre y ressemble peut-être.
          </p>
        </div>
        <div className="relative flex flex-col gap-4 py-12 md:py-16">
          <Ruban cartes={RUBAN_HAUT} sens="gauche" />
          <Ruban cartes={RUBAN_BAS} sens="droite" />
          <div className="from-[#ffffff] pointer-events-none absolute inset-y-0 left-0 z-10 w-1/6 bg-gradient-to-r to-transparent" />
          <div className="from-[#ffffff] pointer-events-none absolute inset-y-0 right-0 z-10 w-1/6 bg-gradient-to-l to-transparent" />
        </div>
        <div className="border-t border-dashed border-[#e6e6e6]" />
      </section>
    </section>
  );
}
