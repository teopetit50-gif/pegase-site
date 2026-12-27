"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/metiers/Fonctions.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   Toutes les fonctions d'un métier, un sujet à la fois (27/12/2026)

   Une trentaine de fonctions par métier, et Teo avait prévenu la veille :
   « trop de modules à défiler ». Un seul sujet est donc ouvert. À partir de
   1024 px, les sujets sont à gauche et leurs fonctions à droite : les
   panneaux occupent la même case, la section garde la hauteur du plus long
   et rien ne bouge quand on change de sujet. En dessous, chaque sujet
   s'ouvre sous son titre, comme les questions ; aucun n'est ouvert à
   l'arrivée (Teo, 27/12 : « beaucoup trop de texte » au téléphone).

   Tout le texte est dans le HTML servi. Les fonctions arrivent en
   propriétés : importer fonctions.ts ici enverrait les six métiers au
   navigateur.
   ══════════════════════════════════════════════════════════════════════ */
import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import { useLargeur } from "@/lib/useLargeur";
import type { Sujet } from "@/components/en/metiers/fonctions";

const LARGE = "(min-width: 1024px)";

export default function Fonctions({ sujets }: { sujets: Sujet[] }) {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const large = useLargeur(LARGE);
  const [choisi, setOuvert] = useState<number | null>(null);
  /* à droite il y a toujours un sujet ; au téléphone, tout arrive replié */
  const ouvert = choisi ?? (large ? 0 : null);
  /* le bouton touché et sa place à l'écran, avant que le sujet du dessus se ferme */
  const repere = useRef<{ bouton: HTMLElement; haut: number } | null>(null);

  useLayoutEffect(() => {
    const r = repere.current;
    repere.current = null;
    if (!r) return;
    const ecart = r.bouton.getBoundingClientRect().top - r.haut;
    if (Math.abs(ecart) > 1) window.scrollBy({ top: ecart, behavior: "instant" });
  }, [ouvert]);

  function choisir(i: number, bouton: HTMLElement) {
    if (large && i === ouvert) return;
    if (!large) repere.current = { bouton, haut: bouton.getBoundingClientRect().top };
    setOuvert(i === ouvert ? null : i);
  }

  return (
    <div
      className="m-fonctions"
      data-apparitions="bloc"
      data-ferme={ouvert === null ? "" : undefined}
      style={{ "--sujets": sujets.length } as CSSProperties}
    >
      {sujets.map((s, i) => {
        const actif = i === ouvert;
        return (
          <div key={s.sujet} className="m-sujet" data-ouvert={actif ? "" : undefined}>
            <h3>
              <button
                type="button"
                id={`${base}-s${i}`}
                aria-expanded={actif}
                aria-controls={`${base}-p${i}`}
                onClick={(e) => choisir(i, e.currentTarget)}
              >
                <span>{s.sujet}</span>
                <span className="m-sujet-nombre" aria-hidden="true">{s.fonctions.length}</span>
                <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </h3>
            <div className="m-sujet-panneau" id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-s${i}`}>
              <ul>
                {s.fonctions.map((f) => (
                  <li key={f.nom}>
                    <strong>{f.nom}</strong>
                    <span>{f.texte}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
