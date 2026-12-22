"use client";

/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — un composant par section (22/12/2026)

   Teo, 22/12 : « ce sont tous les mêmes composants par section […] il
   faut que tu aies du renouveau ». Quatre sections de suite étaient des
   grilles de cartes. Chacune a maintenant sa forme, choisie d'après ce
   que font Rillet et Campfire (deux ERP proches) et les aperçus publics
   de 21st.dev ; le code et le dessin sont les nôtres.
     01 Poste      la liste qui s'ouvre, l'écran de la tâche à côté
     02 Liens      les sources reliées à ce qu'il comprend
     03 Signaux    la section sombre, un petit graphique par signal
     04 Pile       les propositions qui s'empilent au défilement
     06 AvantApres les lignes pleine largeur, sans carte
     07 NuitMatin  le panneau coupé en deux, la nuit puis le matin
     –  Chaine     préparé, validé, tracé
   Aucune apparition au défilement (charte, décision 5).
   Styles : app/il-analyse/il-analyse.css (préfixe `ia-`).
   ══════════════════════════════════════════════════════════════════════ */

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { Bulle } from "./Ecrans";
import { ANALYSE, CONNAIT, CONSEIL, MAIN, MATIN, PROPOSE, TRAVAIL } from "./textes";
import Photo from "@/components/charte/Photo";

function Coche() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── 01 · la liste qui s'ouvre, l'écran à côté ─────────────────────── */

export function Poste() {
  const [actif, setActif] = useState(0);
  const base = useId();

  return (
    <div className="ia-poste">
      <ul className="ia-poste-liste">
        {TRAVAIL.cartes.map((c, i) => {
          const ouvert = i === actif;
          return (
            <li key={c.titre} className={ouvert ? "is-ouvert" : undefined}>
              <button type="button" aria-expanded={ouvert} aria-controls={`${base}-${i}`} onClick={() => setActif(i)}>
                <span>{c.titre}</span>
                <span className="ia-poste-signe" aria-hidden="true" />
              </button>
              <div id={`${base}-${i}`} className="ia-poste-corps" inert={!ouvert}>
                <div>
                  <p>{c.texte}</p>
                  {c.href && (
                    <Link className="ch-lien" href={c.href}>
                      {TRAVAIL.lien}
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                  <EcranTache index={i} className="ia-poste-ecran--mobile" />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="ia-poste-vue">
        <EcranTache key={actif} index={actif} />
      </div>
    </div>
  );
}

function EcranTache({ index, className = "" }: { index: number; className?: string }) {
  const { ecran } = TRAVAIL.cartes[index];
  return (
    <div className={`ia-poste-ecran ${className}`}>
      <p className="ia-liste-titre">{ecran.titre}</p>
      <ul>
        {ecran.lignes.map((l) => (
          <li key={l.quoi}>
            <span>
              <strong>{l.quoi}</strong>
              <small>{l.detail}</small>
            </span>
            <em className={l.fait ? "is-fait" : undefined}>
              {l.fait && <Coche />}
              {l.etat}
            </em>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── 02 · les sources reliées à ce qu'il comprend ──────────────────── */

export function Liens() {
  const [actif, setActif] = useState(1);
  const sources = CONNAIT.sources;
  const cartes = CONNAIT.cartes;
  const relies: readonly number[] = cartes[actif].sources;
  const y = (i: number, n: number) => ((i + 0.5) / n) * 100;

  return (
    <div className="ia-liens">
      <ul className="ia-liens-sources" aria-label={CONNAIT.sourcesNom}>
        {sources.map((s, i) => (
          <li key={s} className={relies.includes(i) ? "is-relie" : undefined}>
            <span>{s}</span>
          </li>
        ))}
      </ul>

      <svg className="ia-liens-fils" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {sources.map((s, i) => (
          <path key={s} className={relies.includes(i) ? "is-relie" : undefined} d={`M0 ${y(i, sources.length)} C 55 ${y(i, sources.length)} 45 50 100 50`} />
        ))}
      </svg>

      <div className="ia-liens-coeur" aria-hidden="true">
        <Image src="/logo-pegase.png" alt="" width={34} height={34} />
      </div>

      <svg className="ia-liens-fils" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {cartes.map((c, i) => (
          <path key={c.titre} className={i === actif ? "is-relie" : undefined} d={`M0 50 C 55 50 45 ${y(i, cartes.length)} 100 ${y(i, cartes.length)}`} />
        ))}
      </svg>

      <ul className="ia-liens-savoirs">
        {cartes.map((c, i) => (
          <li key={c.titre}>
            <button
              type="button"
              aria-pressed={i === actif}
              onClick={() => setActif(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActif(i)}
              onFocus={() => setActif(i)}
            >
              <strong>{c.titre}</strong>
              <span>{c.texte}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── 03 · les signaux, chacun son graphique ────────────────────────── */

function Marge() {
  return (
    <svg viewBox="0 0 520 200" className="ia-trace" aria-hidden="true" focusable="false">
      <path className="ia-trace-aire" d="M0 52H520V74L430 74 430 100 300 100 300 128 170 128 170 150 0 150Z" />
      <path className="ia-trace-blanc" d="M0 52H520" />
      <path className="ia-trace-vif" d="M0 150H170V128H300V100H430V74H520" />
    </svg>
  );
}

function Eloignement() {
  const x = [14, 46, 80, 118, 164, 226, 316];
  return (
    <svg viewBox="0 0 420 200" className="ia-trace" aria-hidden="true" focusable="false">
      <path className="ia-trace-sourd" d="M0 100H420" />
      {x.map((v) => (
        <circle key={v} cx={v} cy="100" r="8" className="ia-trace-point" />
      ))}
      <circle cx="404" cy="100" r="9" className="ia-trace-manque" />
    </svg>
  );
}

function Retard() {
  const apres = [10, 28, 52, 84, 126, 178];
  return (
    <svg viewBox="0 0 420 200" className="ia-trace" aria-hidden="true" focusable="false">
      {apres.map((l, i) => (
        <g key={l}>
          <rect x="0" y={14 + i * 30} width="200" height="14" rx="4" className="ia-trace-barre" />
          <rect x="204" y={14 + i * 30} width={l} height="14" rx="4" className="ia-trace-depasse" />
        </g>
      ))}
      <path className="ia-trace-blanc" d="M202 0V200" strokeDasharray="4 5" />
    </svg>
  );
}

function Double() {
  const feuille = (x: number, y: number, classe: string) => (
    <g transform={`translate(${x} ${y})`} className={classe}>
      <rect width="150" height="176" rx="10" />
      <path d="M20 30H82M20 58H130M20 78H130M20 98H112M20 140H60M96 140H130" />
    </g>
  );
  return (
    <svg viewBox="0 0 520 200" className="ia-trace" aria-hidden="true" focusable="false">
      {feuille(96, 12, "ia-trace-feuille")}
      {feuille(274, 12, "ia-trace-feuille ia-trace-feuille--double")}
      <path className="ia-trace-vif" d="M250 100H270" strokeDasharray="3 5" />
    </svg>
  );
}

const TRACES = [Marge, Eloignement, Retard, Double];

export function Signaux() {
  return (
    <ul className="ia-signaux">
      {ANALYSE.cartes.map((c, i) => {
        const Trace = TRACES[i];
        return (
          <li key={c.titre}>
            <div className="ia-signal-vue">
              <Trace />
              <p className="ia-signal-legende" aria-hidden="true">
                {c.legende.map((l, k) => (
                  <span key={l} className={k === c.legende.length - 1 ? "is-vif" : undefined}>
                    {l}
                  </span>
                ))}
              </p>
            </div>
            <h3>{c.titre}</h3>
            <p>{c.texte}</p>
          </li>
        );
      })}
    </ul>
  );
}

/* ─── 04 · les propositions qui s'empilent ──────────────────────────── */

/* un atelier, une cliente devant sa voiture, un dossier qu'on remplit */
const PHOTOS_PILE = [
  { src: "/photos/regle-execution.jpg", cadrage: "60% 30%" },
  { src: "/accueil-secteurs/location-automobile.jpg", cadrage: "50% 66%" },
  { src: "/secteurs-groupes/carte-juridique.jpg", cadrage: "50% 40%" },
];

export function Pile() {
  return (
    <ol className="ia-pile">
      {PROPOSE.cartes.map((c, i) => (
        <li key={c.titre} style={{ "--ia-rang": i } as React.CSSProperties}>
          <div className="ia-pile-texte">
            <h3>{c.titre}</h3>
            <p>{c.texte}</p>
            <Bulle texte={c.question} />
          </div>
          <div className="ia-pile-photo">
            <Photo {...PHOTOS_PILE[i]} sizes="(max-width: 760px) 100vw, 620px" />
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ─── 06 · avant, avec Omega, en lignes pleines ─────────────────────── */

export function AvantApres() {
  return (
    <div className="ia-lignes">
      <div className="ia-ligne ia-ligne--tete" aria-hidden="true">
        <span />
        <span>{CONSEIL.colonnes.cabinet}</span>
        <span>{CONSEIL.colonnes.omega}</span>
      </div>
      <dl>
        {CONSEIL.lignes.map((l) => (
          <div key={l.critere} className="ia-ligne">
            <dt>{l.critere}</dt>
            <dd>
              <span className="ia-ligne-qui">{CONSEIL.colonnes.cabinet}</span>
              {l.cabinet}
            </dd>
            <dd className="ia-ligne-omega">
              <span className="ia-ligne-qui">{CONSEIL.colonnes.omega}</span>
              {l.omega}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ─── 07 · la nuit, puis le matin ───────────────────────────────────── */

export function NuitMatin() {
  return (
    <div className="ia-jour">
      <div className="ia-jour-nuit">
        <h3>{MATIN.fait}</h3>
        <ul>
          {MATIN.faits.map((f) => (
            <li key={f}>
              <span className="ia-jour-coche"><Coche /></span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="ia-jour-matin">
        <h3>{MATIN.propose}</h3>
        <ul>
          {MATIN.propositions.map((p, i) => (
            <li key={p}>
              <span className="ia-jour-rang" aria-hidden="true">{i + 1}</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ─── contrôle · préparé, validé, tracé ─────────────────────────────── */

export function Chaine() {
  return (
    <ol className="ia-chaine">
      {MAIN.etapes.map((e) => (
        <li key={e.titre}>
          <strong>{e.titre}</strong>
          <span>{e.texte}</span>
        </li>
      ))}
    </ol>
  );
}
