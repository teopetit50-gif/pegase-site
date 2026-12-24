/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/Controle.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — Controle.tsx, « 03 — Contrôle humain »

   Le dessin : le « 01 — Le produit » de /secteurs/architectes
   (Produit.tsx) — la capture du logiciel à gauche, dans son cadre à 14 px
   d'arrondi, l'étiquette, le titre en deux tons et le texte à droite.
   Le contenu : le bloc « Contrôle humain » de l'ancienne page /offres,
   mot pour mot, et ses deux boutons (« Commencer », « Vérifier la
   compatibilité »).

   La capture : la vue « Aujourd'hui » du tableau de bord actuel
   (public/produit/tableau-de-bord.webp, 2880 × 1800, données d'exemple), qui
   montre ce que dit le texte — les décisions qui attendent l'accord et ce
   qui est parti pendant la nuit. Elle remplace la fenêtre animée « À
   valider » de l'ancienne page. Les quatre cellules numérotées de la
   page modèle passent à la section suivante, où elles portent les quatre
   temps du cycle.
   ══════════════════════════════════════════════════════════════════════ */
import type React from "react";
import EcranLogiciel from "@/components/ui/EcranLogiciel";
import StarButton from "@/components/offres-archi/bouton-etoile";
import BoutonFilet from "@/components/offres-archi/bouton-filet";
import { CONTROLE, HERO, LIENS } from "@/components/en/offres-archi/textes";

export default function Controle({ charte = false }: { charte?: boolean }) {
  return (
    <section className="bg-[#ffffff] pt-20 pb-6 font-sans md:pb-14">
      <div className="mx-[30px]">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
            <div
              className="relative flex items-center justify-center py-6"
              data-reveal="1"
              style={{ "--reveal-y": "16px" } as React.CSSProperties}
            >
              <div className="w-full overflow-hidden rounded-[14px] bg-[#ffffff] shadow-lg shadow-black/[0.06] ring-1 ring-[#0a0a0a]/[0.08]">
                <EcranLogiciel
                  src={CONTROLE.capture.src}
                  width={2880}
                  height={1800}
                  alt={CONTROLE.capture.alt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            <div data-reveal="1" style={{ "--reveal-y": "20px" } as React.CSSProperties}>
              {charte ? null : (
              <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
                {CONTROLE.etiquette}
              </span>
              )}
              {charte ? null : (
              <h2 className="text-balance text-4xl font-semibold text-[#0a0a0a]">
                <span className="block">{CONTROLE.titre}</span>{" "}
                <span className="block text-[#737373]">{CONTROLE.sous}</span>
              </h2>
              )}
              <h3 className="mt-6 text-lg font-medium text-[#0a0a0a]">
                {CONTROLE.trace} <span className="font-normal text-[#737373]">{CONTROLE.traceSous}</span>
              </h3>
              <p className="mt-3 text-pretty text-[15px] leading-[1.6] text-[#737373]">{CONTROLE.corps}</p>
              {/* 19/12 : la page n'a qu'un bouton, en haut et au pied ; la
                  charte retire ceux de ce bloc */}
              {charte ? null : (
              <div className="mt-8 flex flex-wrap gap-3">
                <StarButton href={LIENS.audit}>{HERO.commencer}</StarButton>
                <BoutonFilet href={LIENS.integrations}>{CONTROLE.compatibilite}</BoutonFilet>
              </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
