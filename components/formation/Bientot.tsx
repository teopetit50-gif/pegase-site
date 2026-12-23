"use client";

/* ══════════════════════════════════════════════════════════════════════
   /formation — section 05 : la page Formation qui arrive dans l'ERX

   En haut, quatre écrans entiers, un à la fois, au choix du visiteur : rien
   ne bouge tout seul. Dessous, six leçons, en cartes de la charte. Textes :
   bientot.ts. Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { Carte, GrilleCartes } from "@/components/charte/Cartes";
import { BIENTOT, ECRANS } from "./bientot";

export default function Bientot() {
  const [rang, setRang] = useState(0);
  const { vues, lecons } = BIENTOT;

  return (
    <>
      <div className="ch-contenu">
        <div className="fo-vues" data-apparitions="bloc">
          <div className="fo-vues-choix" role="group" aria-label={BIENTOT.choix}>
            {vues.map((v, i) => (
              <button key={v.id} type="button" aria-pressed={i === rang} onClick={() => setRang(i)}>
                {v.titre}
              </button>
            ))}
          </div>
          <div className="fo-vues-cadre">
            {vues.map((v, i) => (
              <Image
                key={v.id}
                src={`${ECRANS}/${v.id}.webp`}
                alt={v.alt}
                width={2372}
                height={1440}
                sizes="(max-width: 760px) 200vw, (max-width: 1360px) 92vw, 1250px"
                aria-hidden={i !== rang}
                data-vue={i === rang || undefined}
                style={{ "--large": `${v.large}%`, "--gauche": `-${v.gauche}%` } as CSSProperties}
              />
            ))}
          </div>
          <p className="fo-vues-legende">
            <span aria-live="polite">{vues[rang].texte}</span>
            <small>{BIENTOT.mention}</small>
          </p>
        </div>
      </div>

      <div className="fo-lecons-tete">
        <h3>{lecons.titre}</h3>
        <p>{lecons.texte}</p>
      </div>
      <GrilleCartes colonnes={3}>
        {lecons.liste.map((l) => (
          <Carte
            key={l.id}
            titre={l.titre}
            texte={l.texte}
            scene={
              <Image
                className="fo-lecon"
                src={`${ECRANS}/${l.id}.webp`}
                alt=""
                width={1888}
                height={1042}
                sizes="(max-width: 760px) 92vw, (max-width: 1000px) 46vw, 420px"
              />
            }
          />
        ))}
      </GrilleCartes>
    </>
  );
}
