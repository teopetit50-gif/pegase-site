"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/HerosOffre.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 1 · le héros coupé en deux (21/12/2026)

   Repris de 21st.dev : wrapcoders · split-hero-pricing (29/11/2026).
   Même ossature : à gauche l'en-tête (5 colonnes sur 12), à droite la
   bascule puis la carte large (7 colonnes) — étiquette, nom, description,
   grille de points sur deux colonnes entre deux filets, pied avec le prix
   et le bouton. Écarts voulus :
   · la bascule « Monthly / Yearly » devient « L'ERX / L'installation » :
     les deux choses qu'on paie, pas deux périodes ;
   · le prix devient un MOT (« Au mois », « Prix fixe ») : aucun montant
     public depuis le 07/12 ;
   · les avatars et les étoiles partent : aucune preuve inventée ;
   · couleurs et police de la charte (encre #121212, gris #84877f, filet
     #dcdcda, Google Sans), le bouton est celui de la charte.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { useState, type ComponentType } from "react";
import {
  CalendarCheck,
  Database,
  Download,
  FolderOpen,
  Gauge,
  LayoutGrid,
  Link2,
  MapPin,
  ShieldCheck,
  Sparkles,
  SquareCheck,
  Users,
  type LucideProps,
} from "lucide-react";
import Pastille from "@/components/charte/Pastille";
import Bouton from "@/components/charte/Bouton";
import { BOUTON, HEROS, OFFRES, RESERVER } from "@/components/en/tarifs/textes";

const ICONES: Record<string, ComponentType<LucideProps>> = {
  utilisateurs: Users,
  modules: LayoutGrid,
  ia: Sparkles,
  lieu: MapPin,
  bouclier: ShieldCheck,
  dossier: FolderOpen,
  trace: SquareCheck,
  export: Download,
  lien: Link2,
  seuil: Gauge,
  test: Database,
  calendrier: CalendarCheck,
};

export default function HerosOffre() {
  const [i, setI] = useState(0);
  const offre = OFFRES[i];

  return (
    <div className="tf-heros grid grid-cols-1 items-center gap-10 min-[1280px]:grid-cols-12 min-[1280px]:gap-12">
      <div className="flex flex-col items-start min-[1280px]:col-span-6">
        <Pastille>{HEROS.pastille}</Pastille>
        <h1 className="ch-titre ch-titre--page">
          {HEROS.titre}
          <br />
          <span>{HEROS.suite}</span>
        </h1>
        <p className="ch-chapo">{HEROS.chapo}</p>
        <p className="mt-8 text-[15px] leading-[1.5] text-[#84877f]">
          {HEROS.note}{" "}
          <Link href={HEROS.lienNote.href} className="ch-lien">
            {HEROS.lienNote.texte}
          </Link>
        </p>
      </div>

      <div className="flex flex-col items-stretch min-[1280px]:col-span-6 min-[1280px]:items-end">
        {/* la bascule : les deux choses qu'on paie */}
        <div
          role="tablist"
          aria-label="What you pay for"
          className="mb-5 inline-flex self-start rounded-[12px] border border-[#dcdcda] bg-[#eeeee7] p-1 min-[1280px]:self-end"
        >
          {OFFRES.map((o, k) => (
            <button
              key={o.cle}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={`h-9 rounded-[9px] px-4 text-[14px] font-medium transition-[background-color,color,box-shadow] duration-200 ${
                k === i ? "bg-white text-[#121212] shadow-[0_1px_2px_rgba(0,0,0,0.08)]" : "text-[#84877f] hover:text-[#121212]"
              }`}
            >
              {o.bascule}
            </button>
          ))}
        </div>

        <article
          key={offre.cle}
          className="tf-carte w-full rounded-[24px] border border-[#e6e6e0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-28px_rgba(0,0,0,0.22)] min-[640px]:p-8"
        >
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#dddcd4] bg-[#f5f5f2] px-3 py-1 text-[13px] font-medium text-[#202322]">
            <Sparkles className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{offre.etiquette}</span>
          </div>

          <h2 className="text-[26px] font-medium tracking-[-0.03em] text-[#121212]">{offre.nom}</h2>
          <p className="mt-1.5 text-[16px] leading-[1.45] text-[#84877f]">{offre.description}</p>

          <ul className="mt-6 grid grid-cols-1 gap-3.5 border-t border-[#ecece8] pt-6 min-[640px]:grid-cols-2">
            {offre.points.map((p) => {
              const Ic = ICONES[p.icone] ?? SquareCheck;
              return (
                <li key={p.texte} className="flex items-center gap-2.5 text-[15px] text-[#202322]">
                  <span className="flex size-4 shrink-0 items-center justify-center text-[#84877f]" aria-hidden="true">
                    <Ic className="size-4" strokeWidth={1.75} />
                  </span>
                  <span className="leading-snug">{p.texte}</span>
                </li>
              );
            })}
          </ul>

          <footer className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#ecece8] pt-6">
            <div className="flex items-baseline gap-2">
              <span className="text-[38px] font-medium leading-none tracking-[-0.04em] text-[#121212] min-[640px]:text-[44px]">
                {offre.mot}
              </span>
              <span className="text-[15px] text-[#84877f]">{offre.precision}</span>
            </div>
            <Bouton href={RESERVER} icone="calendrier">
              {BOUTON}
            </Bouton>
          </footer>
        </article>
      </div>
    </div>
  );
}
