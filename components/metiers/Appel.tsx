"use client";
/* ══════════════════════════════════════════════════════════════════════
   /metiers — Appel.tsx (19/12/2026)
   La clôture plein cadre du gabarit Nivara : photo qui glisse de −12 % à
   +12 % au défilement, lien qui couvre tout, titre sur deux lignes, bouton
   papier. Photo : un ordinateur portable et un café sur une table en bois
   (public/photos/brief.jpg, Unsplash, crédit dans CREDITS.txt).
   ══════════════════════════════════════════════════════════════════════ */
import Image from "next/image";
import Link from "next/link";
import Bouton from "./Bouton";
import { COMMUN, RESERVER } from "./textes";
import { useParallaxe } from "./parallaxe";

export default function Appel() {
  const photo = useParallaxe<HTMLDivElement>((el, p) => {
    el.style.transform = `translateY(${(-12 + 24 * p).toFixed(2)}%)`;
  });

  return (
    <section
      aria-labelledby="appel-title"
      className="relative mt-32 h-[81svh] min-h-[504px] overflow-hidden bg-ink text-paper min-[810px]:mt-44"
    >
      <div ref={photo} className="absolute inset-x-0 -inset-y-[12%]">
        <Image alt="" src="/photos/brief.jpg" fill sizes="100vw" className="object-cover" />
      </div>
      <Link aria-label={COMMUN.bouton} className="absolute inset-0 z-[1]" tabIndex={-1} href={RESERVER} />
      <div className="pointer-events-none absolute inset-0 z-[1] scrim" />
      <div className="pointer-events-none relative z-[2] mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end px-4 pb-8 min-[810px]:px-8 min-[810px]:pb-12">
        <h2 id="appel-title" className="font-headline text-title">
          {COMMUN.appel.lignes.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h2>
        <div className="mt-10">
          <Bouton href={RESERVER} variante="paper" className="pointer-events-auto">
            {COMMUN.bouton}
          </Bouton>
        </div>
      </div>
    </section>
  );
}
