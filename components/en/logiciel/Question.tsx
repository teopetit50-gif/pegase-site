"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Question.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { useEffect, useRef, useState } from "react";
import Pastille from "@/components/charte/Pastille";
import Peinture from "@/components/charte/Peinture";
import Section from "@/components/charte/Section";
import { QUESTION } from "@/components/en/logiciel/textes";
import { mouvementReduit, useVisible } from "@/components/logiciel/useVisible";
import { Reduit } from "@/components/ui/Reduit";

/* Deux cases séparées par un filet : le titre à gauche, un champ de question
   posé sur la peinture à droite. La question s'écrit, la réponse arrive dessous, puis la
   suivante. Sans JavaScript ou en mouvement réduit : la première, entière. */
export default function Question() {
  const carte = useRef<HTMLDivElement>(null);
  const visible = useVisible(carte);
  const [rang, setRang] = useState(0);
  const [lettres, setLettres] = useState(QUESTION.echanges[0].q.length);
  const { q, r } = QUESTION.echanges[rang];
  const fini = lettres >= q.length;

  useEffect(() => {
    if (!visible || mouvementReduit()) return;
    const t = fini
      ? setTimeout(() => {
          setRang((n) => (n + 1) % QUESTION.echanges.length);
          setLettres(0);
        }, 4200)
      : setTimeout(() => setLettres((n) => n + 1), lettres === 0 ? 500 : 38);
    return () => clearTimeout(t);
  }, [visible, fini, lettres]);

  return (
    <Section>
      <div className="lg-question" ref={carte}>
        <div className="lg-question-texte">
          <Pastille>{QUESTION.pastille}</Pastille>
          <h2 className="ch-titre">
            {QUESTION.titre} <span>{QUESTION.suite}</span>
          </h2>
          <p className="ch-chapo">{QUESTION.texte}</p>
        </div>
        <div className="lg-question-cote">
          <div className="lg-scene lg-scene--question" data-apparitions="non">
            <Peinture x={18} y={36} zoom={1.25} />
            <Reduit ecran={529} marges={48}>
              <div className="lg-champ" aria-hidden="true">
                <p>
                  {q.slice(0, lettres)}
                  <i data-fixe={fini || undefined} />
                </p>
                <span className="lg-plus" />
                <span className="lg-envoi" data-pret={fini || undefined}>
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 13V3M4 7l4-4 4 4" />
                  </svg>
                </span>
              </div>
            </Reduit>
            <Reduit ecran={529} marges={48}>
              <p className="lg-reponse" data-visible={fini || undefined} aria-hidden="true">
                {r}
              </p>
            </Reduit>
            {/* la même chose, posée une fois pour les lecteurs d'écran */}
            <ul className="sr-only">
              {QUESTION.echanges.map((e) => (
                <li key={e.q}>
                  {e.q} {e.r}
                </li>
              ))}
            </ul>
          </div>
          <small className="lg-legende">{QUESTION.exemple}</small>
        </div>
      </div>
    </Section>
  );
}
