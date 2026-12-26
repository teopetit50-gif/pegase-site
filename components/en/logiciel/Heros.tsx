"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Heros.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Bouton from "@/components/charte/Bouton";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Peinture from "@/components/charte/Peinture";
import Section from "@/components/charte/Section";
import { PauseOuLecture } from "@/components/logiciel/icones";
import { HERO, LIENS } from "@/components/en/logiciel/textes";
import { mouvementReduit, useVisible } from "@/components/logiciel/useVisible";

/* Le héros : l'en-tête de la charte, puis la fenêtre du logiciel posée sur la
   peinture. Trois vues se relaient toutes les cinq secondes ; choisir une vue
   arrête le défilement. */
const DUREE = 5000;

export default function Heros() {
  const scene = useRef<HTMLDivElement>(null);
  const visible = useVisible(scene);
  const [vue, setVue] = useState(0);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause || !visible || mouvementReduit()) return;
    const t = setTimeout(() => setVue((v) => (v + 1) % HERO.vues.length), DUREE);
    return () => clearTimeout(t);
  }, [vue, pause, visible]);

  return (
    <Section>
      <EnTeteSection
        niveau={1}
        haut
        pastille={HERO.pastille}
        titre={HERO.marque}
        suite={HERO.titre}
        chapo={HERO.texte}
        actions={
          <>
            <Bouton href={LIENS.audit} icone="calendrier">
              {HERO.bouton}
            </Bouton>
            <Bouton href={LIENS.erx} icone="chevron">
              {HERO.comprendre}
            </Bouton>
          </>
        }
      />
      <div className="ch-contenu lg-cadre">
        <div className="lg-scene lg-scene--heros" ref={scene}>
          <Peinture y={80} zoom={1.2} tot />
          <div className="lg-fenetre lg-fenetre--heros" data-apparitions="bloc">
            {HERO.vues.map((v, i) => (
              <Image
                key={v.src}
                src={v.src}
                alt={v.alt}
                width={2880}
                height={1800}
                sizes="(max-width: 767px) 92vw, 74vw"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                data-ouverte={i === vue || undefined}
                aria-hidden={i !== vue || undefined}
              />
            ))}
          </div>
          <div className="lg-commandes">
            {HERO.vues.map((v, i) => (
              <button
                key={v.nom}
                type="button"
                aria-pressed={i === vue}
                onClick={() => {
                  setVue(i);
                  setPause(true);
                }}
              >
                {v.nom}
              </button>
            ))}
            <button
              type="button"
              className="lg-commandes-pause"
              onClick={() => setPause((p) => !p)}
              aria-label={pause ? HERO.lecture : HERO.pause}
            >
              <PauseOuLecture enPause={pause} />
            </button>
          </div>
        </div>
        {/* au téléphone, la mention inscrite dans la fenêtre est trop petite */}
        <small className="lg-mention">{HERO.exemple}</small>
      </div>
    </Section>
  );
}
