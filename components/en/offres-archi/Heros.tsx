"use client";
/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/Heros.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — Heros.tsx

   Le héros de /secteurs/architectes (components/secteurs/architectes/
   Heros.tsx : voiles de lumière, pixels masqués en haut, grille 3D en bas,
   texte circulaire, titre révélé lettre à lettre), copié le 12/12/2026
   avec les mots de l'ancien héros de /offres : « Un seul ERX. », son
   chapô, « Commencer » vers l'audit et « Comprendre l'ERX » vers /erx.
   Le texte qui tourne reprend la pastille « ERX » et les six modules.
   Ce qui part : la ligne de garanties sous les boutons (aucun équivalent
   sur /offres) et la photo de l'atrium (le décor du héros la remplace).
   Les valeurs de couleur et leur origine sont écrites en tête du fichier
   source.
   ══════════════════════════════════════════════════════════════════════ */
import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import PixelCanvas from "@/components/offres-archi/pixels";
import Grid3D from "@/components/offres-archi/grille-3d";
import CircularText from "@/components/offres-archi/texte-circulaire";
import FocusReveal from "@/components/offres-archi/revelation";
import StarButton from "@/components/offres-archi/bouton-etoile";
import Lien from "@/components/Lien";
import { HERO, LIENS } from "@/components/en/offres-archi/textes";

const PIXELS = {
  colors: ["#0a55ff", "#2f7dffcc", "#5aa2ff99", "#9cc8ff"],
  appearFrom: "top" as const,
  trigger: "auto" as const,
  position: "top" as const,
  replay: false,
  gap: 8,
  pixelSize: 3,
  speed: 70,
  backgroundColor: "transparent",
  padding: 0,
  borderWidth: 0,
  borderColor: "transparent",
  radius: 0,
  transition: { duration: 0.65, ease: "easeOut" },
  style: { width: "100%", height: "100%", minWidth: 0, minHeight: 0, isolation: "auto" } as React.CSSProperties,
};
const EASE: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

/* La largeur de fenêtre et la police réellement calculée, lues sans état
   posé dans un effet (règle react-hooks du site) : 0 et "" au rendu
   serveur, les vraies valeurs dès l'hydratation, puis à chaque
   redimensionnement — la source faisait la même chose par `useState` +
   `useEffect`. */
const surRedimension = (rappel: () => void) => {
  window.addEventListener("resize", rappel);
  return () => window.removeEventListener("resize", rappel);
};
const sansAbonnement = () => () => {};

function Cercle() {
  const largeur = useSyncExternalStore(
    surRedimension,
    () => window.innerWidth,
    () => 0,
  );
  const famille = useSyncExternalStore(
    sansAbonnement,
    () => getComputedStyle(document.body).fontFamily,
    () => "",
  );
  const monte = largeur > 0;
  const d = largeur >= 1600 ? 1100 : largeur >= 1280 ? 900 : largeur >= 768 ? 750 : 440;
  const taille = largeur >= 1280 ? "16px" : "13px";
  const masque = "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)";
  return (
    <div
      className="pointer-events-none relative mx-auto mb-3 h-[56px] w-full max-w-[316px] overflow-hidden"
      aria-hidden="true"
      style={{
        maskImage: masque,
        WebkitMaskImage: masque,
        maskMode: "alpha",
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    >
      {monte && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2" style={{ width: d, height: d }}>
          <CircularText
            words={HERO.cercle}
            separator=" · "
            diameter={d}
            color="#262626"
            onHover="pause"
            hoverSpeed={8}
            transition={{ duration: 40 }}
            font={{
              fontFamily: famille,
              fontWeight: 500,
              fontSize: taille,
              letterSpacing: "0.06em",
              lineHeight: "1em",
            }}
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      )}
    </div>
  );
}

/* Le décor du héros (lueurs, pixels en haut, grille 3D en bas) : posé
   derrière le héros d'origine, et seul dans la scène de la page dans la
   charte (19/12, DecorHeros). */
function Fonds() {
  const voile =
    "radial-gradient(ellipse 130% 100% at 50% 0%, #000 0%, #000 42%, rgba(0,0,0,0.55) 62%, transparent 78%)";
  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-x-0 top-0 h-[360px] xl:h-[420px]"
          style={{
            background: "var(--hero-10-glow-wash)",
            opacity: 0.45,
            maskImage: voile,
            WebkitMaskImage: voile,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
          }}
        />
        <div
          className="absolute top-[-40px] left-1/2 h-[280px] w-[160%] max-w-none -translate-x-1/2 blur-[70px] xl:h-[340px] xl:blur-[100px]"
          style={{ background: "var(--hero-10-glow-bloom)", opacity: 0.5 }}
        />
        <div
          className="absolute top-[180px] left-1/2 h-[298px] w-[587px] -translate-x-1/2 rounded-full blur-[40px]"
          style={{ background: "radial-gradient(ellipse at center, var(--hero-10-glow-mid) 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-[260px] left-1/2 h-[294px] w-[1826px] -translate-x-1/2 rounded-full blur-[60px]"
          style={{ background: "radial-gradient(ellipse at center, var(--hero-10-glow-wide) 0%, transparent 65%)" }}
        />
      </div>
      <div
        className="pointer-events-none absolute top-0 left-1/2 z-[1] flex h-[48%] w-full max-w-[1512px] -translate-x-1/2 gap-10 overflow-hidden md:h-[42%] md:gap-10 xl:gap-[50px] min-[1600px]:max-w-none"
        aria-hidden="true"
      >
        <div className="relative h-full min-w-0 flex-1 mask-ellipse mask-radial-farthest-corner mask-radial-at-top-left mask-radial-from-30% mask-radial-to-60%">
          <PixelCanvas {...PIXELS} />
        </div>
        <div className="relative h-full min-w-0 flex-1 mask-ellipse mask-radial-farthest-corner mask-radial-at-top-right md:mask-radial-from-30% mask-radial-to-60% mask-radial-from-50%">
          <PixelCanvas {...PIXELS} />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-[1] h-[60%] overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 opacity-90 [mask-image:linear-gradient(to_top,black_0%,black_55%,transparent_100%)]">
          <div className="absolute inset-y-0 left-1/2 w-[240%] -translate-x-1/2 md:w-[200%] xl:inset-0 xl:w-full xl:translate-x-0">
            <Grid3D
              backgroundColor="transparent"
              boxSize={80}
              borderWidth={1}
              borderColor="#c9dcf5"
              rotate={{ x: 0, y: 50 }}
              colors={["#e2edfb", "#cfe1fa", "#b3d0f8", "#93bdf6"]}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

/* /offres dans la présentation d'Omega (19/12/2026) : le titre passe dans
   l'en-tête de la charte ; le décor du héros et le texte qui tourne
   restent, dans une scène. */
export function DecorHeros() {
  return (
    <div
      aria-hidden="true"
      className="relative isolate flex h-[380px] w-full items-center justify-center overflow-hidden rounded-[12px] border border-[#e4e4e7] md:h-[460px]"
      style={{ backgroundColor: "var(--hero-10-background)" }}
    >
      <Fonds />
      <div className="relative z-10 -mt-10 w-[316px] scale-[1.4] md:scale-[1.9]">
        <Cercle />
      </div>
    </div>
  );
}

export default function Heros() {
  const reduced = useReducedMotion();
  const [pret, setPret] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPret(true), 1700);
    return () => clearTimeout(t);
  }, []);
  const ok = reduced || pret;
  const app = (delai: number) =>
    reduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 12 },
          animate: ok ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
          transition: { type: "tween" as const, duration: 0.3, ease: EASE, delay: ok ? delai : 0 },
        };
  return (
    <section
      aria-label={HERO.titre}
      className="relative isolate min-h-[calc(100svh-64px)] w-full overflow-hidden sm:min-h-[calc(100svh-72px)]"
      style={{ backgroundColor: "var(--hero-10-background)" }}
    >
      <Fonds />
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[calc(100svh-64px)] w-full flex-col items-center px-[30px] sm:min-h-[calc(100svh-72px)]">
        <div className="flex w-full flex-1 flex-col items-center justify-center max-w-[520px] md:max-w-[760px]">
          <div className="relative z-20 mx-auto flex w-full flex-col items-center xl:mt-12">
            <Cercle />
            <div className="flex flex-col gap-6">
              <div className="flex w-full flex-col items-center gap-6 md:gap-8">
                <div className="flex w-full flex-col items-center gap-2 md:gap-4 text-center">
                  <FocusReveal
                    text={HERO.titre}
                    as="h1"
                    staggerFrom="start"
                    blur={12}
                    duration={0.3}
                    delay={0.08}
                    stagger={0.028}
                    className="w-full text-center font-sans text-[40px] md:text-[54px] leading-none tracking-[-0.88px] text-[#0a0a0a] text-pretty"
                  />
                  <motion.p
                    {...app(0)}
                    className="w-full max-w-[340px] md:max-w-none font-sans text-[14px] md:text-[16px] leading-[1.4] tracking-[-0.28px] text-[#737373] text-pretty"
                  >
                    {HERO.texte}
                  </motion.p>
                </div>
              </div>
              <motion.div {...app(0.1)} className="pointer-events-auto mx-auto flex max-w-[340px] items-center gap-4">
                <StarButton href={LIENS.audit}>{HERO.commencer}</StarButton>
                <Lien
                  href={LIENS.erx}
                  className="relative inline-flex shrink-0 touch-manipulation items-center justify-center overflow-clip rounded-[6px] font-sans text-[20px] font-medium leading-[1.2] tracking-[-0.4px] transition-[opacity,transform] duration-200 ease [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a0a0a] active:scale-[0.97] motion-reduce:active:scale-100 cursor-pointer group border border-solid border-[#e5e5e5] px-4 py-[10px] text-[#303030]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[32px] bg-[#fafafa] transition-colors duration-200 ease motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-white"
                  />
                  <span className="relative z-1 text-center text-[#303030] text-[13px] font-normal">{HERO.comprendre}</span>
                </Lien>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
