"use client";
/* ══════════════════════════════════════════════════════════════════════
   /metiers — Heros.tsx (19/12/2026)
   Le premier écran du gabarit Nivara, repris tel quel : cadre qui grandit
   depuis le centre, photo qui se pose, titre sur deux lignes qui montent,
   chapô qui se fond, cadre qui suit le défilement à 45 %.
   Photo : un bureau le soir, écran allumé (Teo, 19/12 : « des photos plus
   startup ») — public/photos/payd.jpg, Unsplash, crédit dans CREDITS.txt.
   ══════════════════════════════════════════════════════════════════════ */
import Image from "next/image";
import { COMMUN } from "./textes";
import { useParallaxe } from "./parallaxe";

export default function Heros() {
  const cadre = useParallaxe<HTMLDivElement>((el, _p, scrollY) => {
    el.style.transform = `translateY(${Math.round(scrollY * 0.45)}px)`;
  });

  return (
    <section aria-labelledby="hero-title" className="relative h-[calc(100svh-64px)] min-h-[600px] bg-paper">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 animate-frame-grow bg-paper"
          onAnimationEnd={(e) => {
            if (e.animationName === "frame-grow") e.currentTarget.dataset.ouvert = "";
          }}
        >
          <div ref={cadre} className="absolute inset-0">
            <Image
              alt="Un bureau le soir, un homme au travail devant son ordinateur"
              src="/photos/payd.jpg"
              fill
              priority
              sizes="100vw"
              className="animate-frame-settle object-cover object-[50%_40%]"
            />
          </div>
          <div className="absolute inset-0 scrim" />
        </div>
      </div>

      <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end gap-10 px-4 pb-8 text-paper min-[810px]:px-8 min-[810px]:pb-12 min-[1200px]:flex-row min-[1200px]:items-end min-[1200px]:justify-between">
        <h1 id="hero-title" className="font-headline text-hero leading-[1]">
          {COMMUN.lignes.map((ligne, i) => (
            <span key={ligne} className="-mb-[0.14em] block pb-[0.14em] [clip-path:inset(-50%_-10%_0_-10%)]">
              <span className="block animate-hero-name" style={{ "--name-delay": `${1.85 + 0.1 * i}s` } as React.CSSProperties}>
                {ligne}
              </span>
            </span>
          ))}
        </h1>
        <div className="max-w-[26ch] animate-hero-fade [--fade-delay:2.1s] min-[1200px]:mb-[1.2vw] min-[1200px]:max-w-[28ch]">
          <p className="text-small uppercase tracking-[0.08em] text-paper/70">{COMMUN.sourcil}</p>
          <p className="mt-4 text-pretty text-lead leading-[1.3] tracking-[-0.02em]">{COMMUN.texte}</p>
        </div>
      </div>
    </section>
  );
}
