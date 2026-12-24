"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Heros.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import EcranLogiciel from "@/components/ui/EcranLogiciel";
import { PauseOuLecture } from "@/components/logiciel/icones";
import { HERO, LIENS } from "@/components/en/logiciel/textes";
import { mouvementReduit, useVisible } from "@/components/logiciel/useVisible";

/* Le héros : le nom en gris, le titre dessous, le bouton calé à droite, puis
   la fenêtre du logiciel posée sur la mer. Chez eux une démonstration filmée ;
   ici trois vues du logiciel qui se relaient toutes les cinq secondes. Choisir
   une vue arrête le défilement. */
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
    <section className="lg-heros">
      <div className="lg-large lg-heros-tete">
        <div>
          <h1 className="lg-titre-page">
            <span className="lg-gris">{HERO.marque}</span> <span>{HERO.titre}</span>
          </h1>
          <p className="lg-chapo">{HERO.texte}</p>
        </div>
        <div className="lg-actions">
          <Link href={LIENS.erx} className="lg-btn lg-btn--clair">
            {HERO.comprendre}
          </Link>
          <Link href={LIENS.audit} className="lg-btn" data-cta-hero="">
            {HERO.bouton}
          </Link>
        </div>
      </div>

      <div className="lg-scene" ref={scene}>
        <div className="lg-mer" aria-hidden="true">
          <Image src="/offres/mer.webp" alt="" fill sizes="100vw" />
        </div>
        <div className="lg-fenetre lg-fenetre--heros" data-apparitions="bloc">
          {HERO.vues.map((v, i) => (
            <EcranLogiciel
              key={v.src}
              src={v.src}
              alt={v.alt}
              width={2880}
              height={1800}
              sizes="72vw"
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
          <button type="button" className="lg-pause" onClick={() => setPause((p) => !p)} aria-label={pause ? HERO.lecture : HERO.pause}>
            <PauseOuLecture enPause={pause} />
          </button>
        </div>
        {/* au téléphone, la mention inscrite dans la fenêtre est hors cadre */}
        <small className="lg-mention">{HERO.exemple}</small>
      </div>
    </section>
  );
}
