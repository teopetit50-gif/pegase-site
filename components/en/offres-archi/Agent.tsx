/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/Agent.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — Agent.tsx, « 04 — Ce que fait un agent »

   Le dessin : l'en-tête de section de /secteurs/architectes (étiquette,
   titre en deux tons, planche au trait en fond), un cadre gris à 14 px
   d'arrondi pour le schéma, puis les quatre cellules numérotées du
   « Produit » de la page modèle (cellules.tsx), filets sur toute la
   fenêtre. Le contenu : la section « Ce que fait un agent » de l'ancienne
   page /offres — son schéma du cycle (components/offres/Cycle.tsx, mis à
   l'échelle par `Ajuste`), sa note d'astérisque, et les quatre temps du
   cycle dans les quatre cellules.

   Le schéma garde son propre dessin : il vit sous `.ofd`
   (app/offres/nos-offres.css). Cette classe pose aussi une pleine largeur
   (`100vw`, marges négatives) et un fond blanc, faits pour la racine de
   l'ancienne page : rendus ici à la largeur du cadre, en style en ligne.
   ══════════════════════════════════════════════════════════════════════ */
/* eslint-disable @next/next/no-img-element -- planche décorative à 22 % d'opacité, masquée en CSS : pas d'optimiseur. */
import Ajuste from "@/components/surmesure/Ajuste";
import Cycle from "@/components/en/offres/Cycle";
import Cellules from "@/components/offres-archi/cellules";
import { AGENT } from "@/components/en/offres-archi/textes";

/* « 01 — En ligne » → « En ligne » : la pastille de la charte ne porte pas de numéro (19/12) */
const sansNumero = (t: string) => t.replace(/^\d+\s*—\s*/, "");

export default function Agent({ charte = false }: { charte?: boolean }) {
  return (
    <section className="relative isolate pt-16 md:pt-20">
      {charte ? null : (
      <div
        aria-hidden="true"
        data-reveal="1"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[300px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_62%,transparent)] md:h-[290px] lg:h-[260px]"
      >
        <img
          alt=""
          loading="lazy"
          decoding="async"
          width="1600"
          height="1000"
          src="/offres/plans/cafe-restaurant.webp"
          className="absolute -top-[90px] right-[-2%] w-[min(66%,940px)] max-w-none select-none opacity-[0.22] [mask-image:radial-gradient(ellipse_62%_62%_at_58%_46%,black_32%,transparent_80%)] max-md:top-0 max-md:right-[-42%] max-md:w-[118%] max-md:opacity-[0.13]"
        />
      </div>
      )}
      <div className="mx-[30px]">
        <div className="mx-auto max-w-7xl px-6">
          {charte ? null : (
            <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
              {AGENT.etiquette}
            </span>
          )}
          {charte ? null : (
          <h2 className="max-w-4xl text-balance text-4xl font-medium tracking-tight text-[#737373]">
            <span className="text-[#0a0a0a]">{AGENT.titre}</span>{" "}
 <br className="br-titre" /> {AGENT.sous}
          </h2>
          )}
          <div className="mt-12 overflow-hidden rounded-[14px] border border-[#e5e5e5] bg-[#f5f5f5] p-1 md:p-4">
            <div
              className="ofd"
              style={{ width: "auto", marginInline: 0, background: "transparent", overflowX: "visible" }}
            >
              <Ajuste largeur={1408}>
                <Cycle />
              </Ajuste>
            </div>
          </div>
          <p className="mt-4 text-[13px] leading-[1.45] text-[#737373]">{AGENT.note}</p>
          {charte ? (
            <span className="ch-pastille mt-14 mb-6">{sansNumero(AGENT.rangee)}</span>
          ) : (
            <span className="mt-14 mb-6 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
              {AGENT.rangee}
            </span>
          )}
        </div>
      </div>
      <Cellules items={AGENT.cycle} />
    </section>
  );
}
