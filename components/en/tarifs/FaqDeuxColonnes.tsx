"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/FaqDeuxColonnes.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 5 · la FAQ sur deux colonnes (21/12/2026)

   Repris de 21st.dev : shadcn · dual-column-faq (blocs Nusaiba). Même
   ossature : en-tête centré (sur-titre, titre, chapô), puis les questions
   réparties une sur deux entre deux colonnes d'accordéons à filets ;
   chaque question entre floutée puis nette, en cascade, quand le bloc
   arrive à l'écran. L'accordéon de shadcn est remplacé par un bouton et
   une grille qui s'ouvre (pas de dépendance de plus) ; sur-titre en
   pastille de la charte.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Pastille from "@/components/charte/Pastille";
import { FAQ } from "@/components/en/tarifs/textes";

const ressort = { type: "spring" as const, duration: 0.3, bounce: 0 };

function Question({ q, r }: { q: string; r: string }) {
  const [ouvert, setOuvert] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-[#dcdcda]">
      <h3>
        <button
          type="button"
          aria-expanded={ouvert}
          aria-controls={id}
          onClick={() => setOuvert((o) => !o)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-medium leading-[1.35] tracking-[-0.01em] text-[#121212] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121212]"
        >
          {q}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={`shrink-0 text-[#84877f] transition-transform duration-300 ${ouvert ? "rotate-180" : ""}`}
          >
            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${ouvert ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="max-w-[56ch] pb-5 text-[16px] leading-[1.55] text-pretty text-[#84877f]">{r}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqDeuxColonnes() {
  const reduit = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const vu = useInView(ref, { once: true, margin: "-10%" });
  const gauche = FAQ.questions.filter((_, i) => i % 2 === 0);
  const droite = FAQ.questions.filter((_, i) => i % 2 === 1);
  const entree = reduit
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, filter: "blur(4px)", y: 8 },
        visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: ressort },
      };

  return (
    <motion.div
      ref={ref}
      animate={vu ? "visible" : "hidden"}
      initial="hidden"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } } }}
      className="mx-auto w-full max-w-[1080px]"
    >
      <motion.div className="mx-auto flex max-w-2xl flex-col items-center text-center" variants={entree}>
        <Pastille>{FAQ.pastille}</Pastille>
        <h2 className="ch-titre">{FAQ.titre}</h2>
        <p className="mt-4 text-[17px] text-[#84877f]">
          {FAQ.chapo}{" "}
          <Link href={FAQ.lien.href} className="ch-lien">
            {FAQ.lien.texte}
          </Link>
        </p>
      </motion.div>

      <div className="mt-12 grid gap-x-12 min-[768px]:grid-cols-2">
        {[gauche, droite].map((colonne, c) => (
          <motion.div
            key={c}
            className="border-t border-[#dcdcda] max-[767px]:[&:nth-child(2)]:border-t-0"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: c * 0.06 } } }}
          >
            {colonne.map((item) => (
              <motion.div key={item.q} variants={entree}>
                <Question q={item.q} r={item.r} />
              </motion.div>
            ))}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
