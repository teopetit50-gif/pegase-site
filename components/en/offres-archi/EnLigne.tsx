"use client";
/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/EnLigne.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — EnLigne.tsx, « 01 — En ligne »

   Le dessin : la bande des compteurs de /secteurs/architectes
   (components/secteurs/architectes/Compteurs.tsx) — grille 3D de fond,
   titre en deux tons et bouton étoilé, quatre cellules pleines et vides,
   puis le globe de particules qu'on fait tourner à la souris. Le contenu :
   la section « En ligne » de l'ancienne page /offres, et ses quatre
   arguments dans les quatre cellules (le titre de l'argument à la place
   du chiffre). Le globe de particules remplace le globe à points de
   l'ancienne page : même idée, le dessin de la page modèle.

   Les quatre arguments sont plus longs que les quatre compteurs de la
   source : la cellule la plus haute descendait sous le haut du globe. Le
   globe est donc ancré au BAS de la section (la source l'ancrait en haut,
   à hauteur fixe), et le contenu garde au-dessous une réserve égale à la
   partie visible du globe ; si le texte s'allonge, la section grandit et
   le globe descend avec elle. L'en-tête est resserré dès 1280 (titre plus
   large, 72 px au lieu de 100 au-dessus).

   Le bouton « Commencer » reprend celui du héros. Valeurs claires de la
   grille, des cellules et du halo : voir l'en-tête du fichier source.
   ══════════════════════════════════════════════════════════════════════ */
import React, { useEffect, useRef, useState } from "react";
import Grid3D from "@/components/offres-archi/grille-3d";
import StarButton from "@/components/offres-archi/bouton-etoile";
import ParticleSphere from "@/components/offres-archi/sphere";
import { EN_LIGNE, HERO, LIENS } from "@/components/en/offres-archi/textes";

const T = "rgba(255,255,255,0)";
const G1 = `linear-gradient(to right, #e5e5e5 16.8%, ${T} 36.9%, ${T} 63.3%, #e5e5e5 83.2%)`;
const G2 = `linear-gradient(to bottom, ${T} 0%, #d4d4d4 44.5%)`;
const G3 = `linear-gradient(to bottom, ${T} 0%, #c4c4c4 63.6%)`;
const PLEIN = "absolute inset-y-0 left-1/2 w-full -translate-x-1/2";

function Globe() {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const e = ref.current;
    if (!e) return;
    const ro = new ResizeObserver(([x]) => setW(Math.round(x.contentRect.width)));
    ro.observe(e);
    return () => ro.disconnect();
  }, []);
  const rayon = Math.min(600, Math.round((75 * Math.max(w, 760)) / 760));
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 xl:[--globe:min(calc((100vw-96px)*0.6419),calc((min(var(--section-h),1020px)-452px)*2))]"
    >
      <div className="absolute bottom-[-133px] left-1/2 h-[281px] w-[526px] -translate-x-1/2 md:bottom-[-51px] md:h-[474px] md:w-[886px] xl:bottom-0 xl:aspect-[1278/684] xl:h-auto xl:w-[calc(var(--globe)*1.6816)] xl:translate-y-1/2">
        <span className="absolute inset-0 rounded-[50%] opacity-70 blur-[100px]" style={{ backgroundImage: G1 }} />
        <span
          className="absolute top-[calc(50%+25px)] left-1/2 h-[308px] w-[726px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-[75px]"
          style={{ backgroundImage: G2 }}
        />
        <span
          className="absolute top-1/2 left-1/2 h-[169px] w-[314px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-[50px]"
          style={{ backgroundImage: G3 }}
        />
      </div>
      <div className="absolute inset-y-0 right-[46px] left-[46px] overflow-hidden md:right-[78px] md:left-[78px]">
        <div className="pointer-events-auto absolute bottom-[-184px] left-1/2 -translate-x-1/2 overflow-hidden md:bottom-[-181px] xl:bottom-[calc(var(--globe)/-2)] aspect-[1/1.1] w-[min(370px,100%)] md:w-[min(650px,100%)] xl:w-[var(--globe)]">
          <div ref={ref} className="absolute inset-x-0 bottom-0 aspect-square">
            <ParticleSphere
              particlesCount={10000}
              particleScale={5}
              rotationDirection="clockwise"
              speed={20}
              scale={10}
              drag
              smoothing={7}
              dragSpeed={5}
              cursorOn
              cursorRadiusUI={rayon}
              cursorStrengthUI={10}
              sphereColor="#737373"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EnLigne({ charte = false }: { charte?: boolean }) {
  return (
    <section className="relative isolate flex min-h-dvh w-full flex-col overflow-hidden bg-[#ffffff] [--section-h:clamp(832px,100dvh,1141px)]">
      <div className={PLEIN}>
        <Grid3D
          backgroundColor="#ffffff"
          boxSize={62}
          borderWidth={1}
          borderColor="rgba(10,10,10,0.08)"
          colors={["rgba(10,10,10,0.10)", "rgba(10,10,10,0.07)", "rgba(10,10,10,0.045)", "rgba(10,10,10,0.025)"]}
        />
      </div>
      <div className="pointer-events-none relative z-10 mx-auto flex w-full flex-col px-[30px] pb-[220px] min-h-[874px] md:pb-[500px] md:min-h-[1133px] xl:pb-[470px] xl:min-h-[var(--section-h)]">
        <div className="mx-[16px] flex flex-1 flex-col md:mx-[48px]">
          {charte ? null : (
          <header className="pointer-events-auto flex flex-col items-start gap-[24px] px-[4px] pt-[48px] md:px-[8px] md:pt-[72px] xl:flex-row xl:items-end xl:justify-between xl:gap-0 xl:pt-[72px]">
            <div>
              <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
                {EN_LIGNE.etiquette}
              </span>
              <h2 className="max-w-[340px] font-sans text-[35px] leading-[1.1] tracking-[-0.04em] text-[#0a0a0a] md:max-w-[560px] md:text-[36px] xl:max-w-[760px]">
                {EN_LIGNE.titre}
                <span className="block text-[#737373]">{EN_LIGNE.sous}</span>
              </h2>
            </div>
            <StarButton href={LIENS.audit}>{HERO.commencer}</StarButton>
          </header>
          )}
          <dl className="pointer-events-auto mt-[25px] grid w-full grid-cols-1 md:mt-[48px] md:grid-cols-2 xl:mt-[40px] xl:grid-cols-4">
            {EN_LIGNE.arguments.map((a) => (
              <div
                key={a.titre}
                className={`flex flex-col items-start gap-[8px] border border-[#e5e5e5]/70 p-[20px] md:self-stretch md:px-[24px] md:py-[16px] ${a.plein ? "bg-[#f5f5f5]" : "bg-[#fafafa]"} ${a.ordre}`}
              >
                <dt className="w-full font-sans text-[22px] leading-[1.1] font-medium tracking-[-0.02em] text-[#0a0a0a] md:text-[28px]">
                  {a.titre}
                </dt>
                <dd className="font-sans text-[16px] leading-[1.3] text-[#737373]">{a.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 mx-auto h-[874px] w-full md:h-[1133px] xl:h-[max(var(--section-h),100dvh)]">
        <Globe />
      </div>
    </section>
  );
}
