/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — les briques communes (12/12/2026)

   COPIÉES de components/secteurs/avocats/ui.tsx (le dessin Radius),
   classe pour classe. Deux choses changent : le fond (`Fond`, une teinte) et
   l'avatar, qui porte le signe d'Omega.
   · `Conteneur` : la colonne de 1500 px des sections (px 16 / 24 / 32 /
     48) ; `large` donne celle de 1280 px du héros et du bandeau ;
   · `Amorce`, `Titre`, `Chapo` : le trio de tête de chaque section (un
     écart : `text-balance` sur le titre, pour qu'aucun mot ne reste seul
     sur sa ligne quand un titre passe à la ligne) ;
   · `Halo` : les deux anneaux qui entourent chaque fenêtre d'exemple ;
   · `Visuel` : la vignette 4:3 des cartes, sur un gris uni ;
   · `Trait` : une ligne icône + titre + texte ; `Pastille` : le carré
     d'icône des grilles ;
   · `Avatar`, `Fil` : le fil de messages d'une fenêtre d'exemple.
   ══════════════════════════════════════════════════════════════════════ */
import type { CSSProperties, ReactNode } from "react";
import { Glyphe } from "./marque";
import { Reduit } from "@/components/ui/Reduit";

/* Le fond des panneaux. Jusqu'au 24/12, une photo de façade passée en
   caractères : Teo ne veut ni photo de banque d'images, ni photo derrière un
   écran. Les trois grands panneaux prennent la teinte du site (.ch-teinte,
   charte.css), les petites vignettes un gris uni. */
export function Fond() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(84% 112% at 100% 0%, #cbe1fd 0%, rgba(203, 225, 253, 0.56) 34%, rgba(203, 225, 253, 0.17) 66%, rgba(203, 225, 253, 0) 100%), #f1f5fa",
      }}
    />
  );
}

export function Conteneur({ children, large = false, className = "" }: { children: ReactNode; large?: boolean; className?: string }) {
  return (
    <div className={`${large ? "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" : "mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12"} ${className}`}>
      {children}
    </div>
  );
}

/* la section standard du modèle : filet haut, fond #fafaf9, respiration 64 → 112 px */
export const SECTION = "border-t border-[#e5e5e3] bg-[#ffffff] py-16 sm:py-20 md:py-24 lg:py-28 scroll-mt-16 sm:scroll-mt-[72px]";

export function Amorce({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm font-normal text-[#524f49] sm:text-base ${className}`}>{children}</p>;
}

export function Titre({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`text-balance text-2xl font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d] sm:text-3xl md:text-4xl lg:text-[2.4rem] ${className}`}>
      {children}
    </h2>
  );
}

export function Chapo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm leading-normal text-[#524f49] sm:text-base ${className}`}>{children}</p>;
}

export function Halo({ rayon = "0.5rem", sombre = false }: { rayon?: string; sombre?: boolean }) {
  const r = `calc(${rayon} + 8px)`;
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute -inset-2 border-[8px] border-white/25" style={{ borderRadius: r }} />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-2 border ${sombre ? "border-[#71717b]/50" : "border-white"}`}
        style={{ borderRadius: r, WebkitMaskImage: "linear-gradient(90deg, #fff, transparent)", maskImage: "linear-gradient(90deg, #fff, transparent)" }}
      />
    </>
  );
}

export function Visuel({ children }: { children: ReactNode }) {
  return (
    <Reduit ecran={416} marges={68}>
    <div className="pointer-events-none relative aspect-[4/3] select-none overflow-hidden rounded-md bg-[#f4f4f5]">
      {children}
    </div>
    </Reduit>
  );
}

export function Pastille({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-md bg-[#f4f4f5] text-[#0f0e0d] sm:h-10 sm:w-10 ${className}`}>{children}</div>;
}

export function Trait({ icone, titre, texte, premier = false }: { icone: ReactNode; titre: string; texte: string; premier?: boolean }) {
  return (
    <div className={`flex items-start gap-4 py-5 sm:py-6 ${premier ? "" : "border-t border-[#e5e5e3]"}`}>
      <Pastille>{icone}</Pastille>
      <div className="flex min-w-0 flex-col gap-2 sm:gap-3">
        <h3 className="text-base font-medium leading-[1.3] text-[#0f0e0d] sm:text-lg">{titre}</h3>
        <p className="text-sm leading-relaxed text-[#524f49]">{texte}</p>
      </div>
    </div>
  );
}

/* l'avatar d'un fil : le signe pour Omega, deux lettres pour un rôle */
export function Avatar({ de, className = "h-7 w-7 rounded-md" }: { de: string; className?: string }) {
  const omega = de === "Omega";
  return (
    <div className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#f4f4f5] ${className}`}>
      {omega ? <Glyphe className="size-4 text-[#0f0e0d]" /> : <span className="text-[10px] font-medium text-[#524f49]">{de.slice(0, 2).toUpperCase()}</span>}
    </div>
  );
}

export type Message = { de: string; heure: string; texte: string; mention?: string };

/* le fil de messages du modèle (fenêtre « diagnostics » / « ask-radius »). Un écart : la fenêtre
   déborde de 1.5rem sous le bord droit de sa vignette, et le modèle y laissait filer la fin des
   lignes ; ici la marge droite des messages (pr-9) les fait revenir avant le bord. */
export function Fil({ titre, messages, icone }: { titre: string; messages: Message[]; icone: ReactNode }) {
  return (
    <div className="grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-tl-lg bg-white shadow-sm ring-1 ring-black/[0.06]">
      <div className="flex items-center gap-1.5 border-b border-[#e5e5e3] px-3 py-2">
        {icone}
        <span className="font-medium text-[#0f0e0d] text-sm">{titre}</span>
      </div>
      <div className="flex flex-col gap-3 py-3">
        {messages.map((m, i) => (
          <div key={i} className="flex flex-row items-start gap-2 pl-3 pr-9">
            <Avatar de={m.de} />
            <div className="flex min-w-0 flex-col">
              <div className="flex items-baseline gap-1.5 font-medium text-[#0f0e0d] text-sm">
                {m.de}
                <span className="font-normal text-[#6e6a65] text-[11px]">{m.heure}</span>
              </div>
              <p className="leading-normal text-[#524f49] text-sm">
                {m.mention ? <span className="font-medium text-[#0f0e0d]">{m.mention} </span> : null}
                {m.texte}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const STYLE_PLEIN: CSSProperties = { position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0 };
