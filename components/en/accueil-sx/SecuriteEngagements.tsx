/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/SecuriteEngagements.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* 26/11/2026 — LES QUATRE ENGAGEMENTS, en carte à liseré balayé (Teo :
   « Shine Border Security Card », shadcnspace/shine-border-02, via
   21st.dev). Remplace les quatre pastilles TLS / 30 J / UE / journal de la
   carte « Quatre engagements écrits » (SxSecurite).

   Le mécanisme (un dégradé masqué qui balaie le cadre de haut en bas) est
   celui du composant ; le contenu est le nôtre et ne dit que ce que la page
   dit déjà : Paris, en France (Teo, 09/12/2026), le chiffrement TLS en transit et au repos,
   30 jours de rétention chez le fournisseur, aucun entraînement de modèle.
   Les trois couleurs du balayage sont celles des barres que la carte
   voisine portait (#2d00f7, #f06a00, #16a34a). Pas de shadcn Card / Badge /
   Avatar : du balisage simple, sur la palette de l'accueil.

   24/12/2026 (Teo : « ça lague ») — le balayage était un masque déplacé sur
   un calque flouté : repeint à chaque image, il occupait à lui seul 40 ms du
   moteur graphique de l'iPhone, même loin de l'écran, et ralentissait toute
   la page. Même lumière, même vitesse, sans masque ni flou : une fenêtre
   aux bords fondus monte (`transform`), et le dégradé qu'elle découvre fait
   le chemin inverse, donc reste en place. Ses couleurs sont celles d'avant,
   déjà mêlées à moitié au gris du cadre, comme le flou les rendait. */

import { Fingerprint, Lock, Server, ShieldCheck, Ban } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const LIGNES: { Icone: LucideIcon; libelle: string; valeur: string }[] = [
  { Icone: Server, libelle: "Hosting", valeur: "Paris, France" },
  { Icone: Lock, libelle: "Encryption", valeur: "TLS, in transit and at rest" },
  { Icone: Fingerprint, libelle: "Vendor retention", valeur: "30 days max" },
  { Icone: Ban, libelle: "AI training", valeur: "Never" },
];

export default function SecuriteEngagements() {
  return (
    <div
      className="sx-shine relative w-[min(100%,340px)] overflow-hidden rounded-2xl p-[2px]"
      data-vif=""
      style={{ background: "#ebebed" }}
    >
      <style>{`
        .sx-shine-scan, .sx-shine-scan > i, .sx-shine-scan::after { position: absolute; left: 0; right: 0; top: 0; pointer-events: none; }
        .sx-shine-scan { height: 120%; overflow: hidden; animation: sx-shine-monte 1.6s linear infinite; }
        .sx-shine-scan > i { height: 83.3333%; background: linear-gradient(to bottom, #8c76f2, #eeab77, #81c79c); animation: sx-shine-reste 1.6s linear infinite; }
        .sx-shine-scan::after { content: ""; bottom: 0; background: linear-gradient(to bottom, #ebebed, rgb(235 235 237 / 0) 37.5%, rgb(235 235 237 / 0) 62.5%, #ebebed); }
        @keyframes sx-shine-monte { from { transform: translateY(83.3333%); } to { transform: translateY(-166.6667%); } }
        @keyframes sx-shine-reste { from { transform: translateY(-100%); } to { transform: translateY(200%); } }
        @media (prefers-reduced-motion: reduce) { .sx-shine-scan { display: none; } }
      `}</style>
      {/* le balayage, sous le contenu : seul le liseré de 2 px le laisse voir */}
      <div className="sx-shine-scan" aria-hidden="true">
        <i />
      </div>

      <div className="relative z-10 flex flex-col gap-4 rounded-[14px] bg-white p-5 text-[#171717]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#f4f4f5]">
              <ShieldCheck className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[13.5px] font-semibold leading-tight">Your data</span>
              <span className="block text-[12px] text-[#84877f]">Four written commitments</span>
            </span>
          </div>
          <span className="text-[12px] font-medium text-[#171717]">Protected</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {LIGNES.map(({ Icone, libelle, valeur }) => (
            <div key={libelle} className="rounded-lg bg-[#f4f4f5] p-3">
              <span className="flex items-center gap-1.5 text-[11px] text-[#84877f]">
                <Icone className="size-3" strokeWidth={2} aria-hidden="true" />
                {libelle}
              </span>
              <span className="mt-1 block text-[13px] font-medium leading-tight">{valeur}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-[#ebebed] px-3.5 py-2.5">
          <ShieldCheck className="size-4 shrink-0 text-[#16a34a]" strokeWidth={2} aria-hidden="true" />
          <span className="text-[12.5px] font-medium">No replication outside the European Union</span>
        </div>
      </div>
    </div>
  );
}
