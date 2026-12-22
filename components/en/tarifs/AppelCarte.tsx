"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/AppelCarte.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 6 · l'appel final en carte (21/12/2026)

   Repris de 21st.dev : my · cta-section (karaui), variante « centered »
   avec le fond « beam ». Même ossature : une carte arrondie dont le bord
   est un filet de 1 px, derrière lequel un dégradé conique tourne
   lentement (huit secondes par tour) : seul un éclat passe le long du
   bord ; une lueur douce en haut ; le titre se révèle mot à mot (flou →
   net), puis le chapô, le bouton et la liste de réassurance en cascade.
   Écarts : le faisceau coloré passe à l'encre et au gris de la charte ;
   un seul bouton, celui de la charte ; ni champ d'e-mail ni second bouton.
   ══════════════════════════════════════════════════════════════════════ */
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Bouton from "@/components/charte/Bouton";
import { APPEL, BOUTON, RESERVER } from "@/components/en/tarifs/textes";

const DECALAGE = 0.05;
const ENTREE = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

export default function AppelCarte() {
  const reduit = useReducedMotion();
  const mots = APPEL.titre.split(" ");
  const apres = Math.min(1, 0.15 + mots.length * DECALAGE);
  const entre = (delai: number) => ({
    initial: reduit ? { opacity: 0 } : { opacity: 0, y: 12 },
    whileInView: reduit ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { ...ENTREE, delay: delai },
  });

  return (
    <div className="relative isolate mx-auto w-full max-w-[1080px] overflow-hidden rounded-[28px] bg-[#dcdcda] p-px">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[max(200%,40rem)] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,#84877f_300deg,#121212_330deg,transparent_360deg)]"
        style={{ x: "-50%", y: "-50%" }}
        initial={{ rotate: 0 }}
        animate={reduit ? { rotate: 0 } : { rotate: 360 }}
        transition={reduit ? { duration: 0 } : { duration: 8, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
      />
      <div className="relative overflow-hidden rounded-[27px] bg-white px-6 py-14 min-[768px]:px-12 min-[768px]:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(18,18,18,0.05),transparent)]"
        />
        <div className="relative flex flex-col items-center gap-5 text-center">
          <h2 className="ch-titre max-w-[14em]">
            {mots.map((m, i) => (
              <motion.span
                key={i}
                className="inline-block whitespace-pre"
                initial={reduit ? { opacity: 0 } : { opacity: 0, y: "30%", filter: "blur(8px)" }}
                whileInView={reduit ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ ...ENTREE, delay: 0.05 + i * DECALAGE }}
              >
                {m}{" "}
              </motion.span>
            ))}
          </h2>
          <motion.p {...entre(apres)} className="max-w-xl text-[17px] leading-[1.5] text-pretty text-[#84877f]">
            {APPEL.chapo}
          </motion.p>
          <motion.div {...entre(apres + 0.08)} className="mt-2">
            <Bouton href={RESERVER} icone="calendrier">
              {BOUTON}
            </Bouton>
          </motion.div>
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: apres + 0.16 } } }}
            className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[15px] text-[#84877f]"
          >
            {APPEL.points.map((p) => (
              <motion.li
                key={p}
                variants={{
                  hidden: reduit ? { opacity: 0 } : { opacity: 0, y: 6 },
                  show: { opacity: 1, y: 0, transition: ENTREE },
                }}
                className="inline-flex items-center gap-1.5"
              >
                <span className="grid size-4 place-items-center rounded-full bg-[#121212]/10 text-[#121212]">
                  <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                </span>
                {p}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </div>
  );
}
