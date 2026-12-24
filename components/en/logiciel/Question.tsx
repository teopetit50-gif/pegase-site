"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Question.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { QUESTION } from "@/components/en/logiciel/textes";
import { mouvementReduit, useVisible } from "@/components/logiciel/useVisible";
import { Reduit } from "@/components/ui/Reduit";

/* La carte à deux colonnes : le titre à gauche, un champ de question posé sur
   la mer à droite. La question s'écrit, la réponse arrive dessous, puis la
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
    <section className="lg-bande">
      <div className="lg-large">
        <div className="lg-carte lg-question" ref={carte}>
          <div className="lg-question-texte">
            <h2>{QUESTION.titre}</h2>
            <p>{QUESTION.texte}</p>
          </div>
          <div className="lg-question-scene" data-apparitions="non">
            <Image src="/offres/mer.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 60vw" className="lg-question-mer" />
            <Reduit ecran={529} marges={62}>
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
            <Reduit ecran={529} marges={62}>
            <p className="lg-reponse" data-visible={fini || undefined} aria-hidden="true">
              {r}
            </p>
            </Reduit>
            <small>{QUESTION.exemple}</small>
            {/* la même chose, posée une fois pour les lecteurs d'écran */}
            <ul className="sr-only">
              {QUESTION.echanges.map((e) => (
                <li key={e.q}>
                  {e.q} {e.r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
