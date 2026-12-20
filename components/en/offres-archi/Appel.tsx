/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/Appel.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — Appel.tsx, l'appel final

   Le dessin : l'appel final de /secteurs/architectes (Appel.tsx) —
   rayons, façades au trait posées en bas comme une rue, bande d'icônes qui
   avance d'un cran à la fois sous une tuile centrale qui respire, grand
   titre, bouton étoilé et bouton secondaire. Le contenu : le pied d'appel
   de l'ancienne page /offres, mot pour mot (« Prix », « Un prix écrit
   avant tout engagement. », « Commencer », « Découvrir le sur-mesure »).

   Les neuf icônes de la bande : les six modules du chapô du héros et trois
   des agents, au trait, à la place des pièces d'une opération
   d'architecte. Neuf, comme à la source : les dix arrêts de la bande
   (`oa-pas`, archi.css) sont calés sur ce nombre. La tuile centrale porte
   le signe d'Omega (marque.tsx).
   ══════════════════════════════════════════════════════════════════════ */
/* eslint-disable @next/next/no-img-element -- façades décoratives : pas d'optimiseur. */
import {
  Bell,
  Calculator,
  FileText,
  FolderOpen,
  Landmark,
  MessageSquare,
  Package,
  ShoppingCart,
  Truck,
} from "lucide-react";
import Rays from "@/components/offres-archi/rayons";
import StarButton from "@/components/offres-archi/bouton-etoile";
import BoutonFilet from "@/components/offres-archi/bouton-filet";
import { TuileSigne } from "@/components/offres-archi/marque";
import { APPEL, HERO, LIENS, SUR_MESURE } from "@/components/en/offres-archi/textes";

const ICONES = [ShoppingCart, Truck, Package, Landmark, Calculator, FolderOpen, Bell, MessageSquare, FileText];

/* « 01 — En ligne » → « En ligne » : la pastille de la charte ne porte pas de numéro (19/12) */
const sansNumero = (t: string) => t.replace(/^\d+\s*—\s*/, "");

export default function Appel({ charte = false }: { charte?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#ffffff] py-20 md:py-[120px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-35">
        <Rays backgroundColor="#ffffff" lineColor="rgb(10, 10, 10)" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-white/75" />
      {charte ? null : (
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex justify-center">
        <img
          alt=""
          loading="lazy"
          decoding="async"
          width={1498}
          height={718}
          src="/offres/plans/facades.webp"
          className="h-auto w-[min(62%,820px)] max-w-none select-none opacity-[0.2] [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)] max-md:w-[125%] max-md:opacity-[0.14]"
        />
      </div>
      )}
      <div className="relative z-10 mx-[30px]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <div
              aria-hidden="true"
              className="relative mx-auto mb-14 w-[396px] max-w-full translate-y-8 overflow-hidden py-3 md:w-[464px]"
            >
              <div className="oa-pas relative left-1/2 flex w-max items-center gap-2.5 motion-reduce:animate-none md:gap-3">
                {[0, 1, 2].map((copie) => (
                  <div key={copie} className="flex items-center gap-2.5 md:gap-3">
                    {ICONES.map((Icone, i) => (
                      <div key={`${copie}-${i}`} className="flex size-12 shrink-0 items-center justify-center md:size-14">
                        <Icone className="size-[26px] text-[#0a0a0a]/70" strokeWidth={1.5} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 flex -translate-x-1/2 items-center px-3">
                <div className="oa-marque-centre flex size-[60px] items-center justify-center rounded-2xl border-2 border-transparent p-2">
                  <TuileSigne className="size-10" />
                </div>
              </div>
            </div>
            {charte ? (
              <span className="ch-pastille">{sansNumero(APPEL.etiquette)}</span>
            ) : (
              <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
                {APPEL.etiquette}
              </span>
            )}
            <h2 className="text-balance text-4xl font-semibold tracking-tight text-[#0a0a0a] lg:text-5xl xl:text-6xl">
              {APPEL.titre}
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <StarButton href={LIENS.audit}>{HERO.commencer}</StarButton>
              {charte ? null : <BoutonFilet href={LIENS.surMesure}>{SUR_MESURE.bouton}</BoutonFilet>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
