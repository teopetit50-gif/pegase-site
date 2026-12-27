"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/il-analyse/Sections.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — un composant par section (22/12/2026)

   Teo, 22/12 : « ce sont tous les mêmes composants par section […] il
   faut que tu aies du renouveau ». Le même jour, il donne deux modèles
   qu'il a achetés, Folio et AetherFlow : prendre leurs composants et leur
   façon de mettre de la couleur, garder les finitions d'Omega. Le code et
   le dessin sont les nôtres.
     01 Onglets    Folio, « Why teams prefer » : quatre onglets à trait qui
                   avance, la fenêtre posée sur deux autres qui dépassent
     02 Savoirs    six cases à filets, trois lignes chacune : deux faits, puis
                   ce qu'il en déduit (23/12 : Teo a refusé la grande photo
                   et le schéma en étoile qui étaient là, « plus sobre et
                   pro, pas de photo »)
     03 Signaux    AetherFlow, « From first idea » : quatre cartes blanches
                   de largeurs croisées sur une lueur
     04 Pile       les propositions qui s'empilent au défilement
     06 AvantApres les lignes pleine largeur, sans carte
     07 NuitMatin  la nuit bleue, puis le ciel du matin
     –  Chaine     AetherFlow, « Built for teams » : un grand dessin au trait
                   par carte, en dégradé bleu
   Styles : app/il-analyse/il-analyse.css (préfixe `ia-`).
   ══════════════════════════════════════════════════════════════════════ */

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentType } from "react";
import { Copy, Hourglass, TrendingDown, UserMinus, type LucideProps } from "lucide-react";
import { Bulle } from "@/components/en/il-analyse/Ecrans";
import { ANALYSE, CONNAIT, CONSEIL, MAIN, MATIN, PROPOSE, TRAVAIL } from "@/components/en/il-analyse/textes";
import { Reduit } from "@/components/ui/Reduit";

function Coche() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── 01 · les onglets et la fenêtre empilée ────────────────────────── */

export function Onglets() {
  const [actif, setActif] = useState(0);
  const [main, setMain] = useState(false); // le visiteur a choisi : plus de tour automatique
  const [visible, setVisible] = useState(false);
  const boite = useRef<HTMLDivElement>(null);
  const base = useId();
  const n = TRAVAIL.onglets.length;

  useEffect(() => {
    const el = boite.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choisir = (i: number) => {
    setMain(true);
    setActif(i);
  };
  const clavier = (e: React.KeyboardEvent, i: number) => {
    const pas = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!pas) return;
    e.preventDefault();
    const suivant = (i + pas + n) % n;
    choisir(suivant);
    document.getElementById(`${base}-o${suivant}`)?.focus();
  };

  return (
    <div ref={boite} className="ia-onglets" data-tourne={!main && visible}>
      <div className="ia-onglets-barre" role="tablist" aria-label={TRAVAIL.titre}>
        {TRAVAIL.onglets.map((o, i) => (
          <button
            key={o.nom}
            id={`${base}-o${i}`}
            type="button"
            role="tab"
            aria-selected={i === actif}
            aria-controls={`${base}-p${i}`}
            tabIndex={i === actif ? 0 : -1}
            onClick={() => choisir(i)}
            onKeyDown={(e) => clavier(e, i)}
          >
            <strong>{o.nom}</strong>
            <span>{o.note}</span>
            {/* le trait avance ; arrivé au bout, l'onglet suivant prend le tour */}
            <i key={`${i}-${i === actif}`} aria-hidden="true" onAnimationEnd={() => !main && setActif((k) => (k + 1) % n)} />
          </button>
        ))}
      </div>

      <div className="ia-fenetre">
        <span className="ia-fenetre-dos ia-fenetre-dos--loin" aria-hidden="true" />
        <span className="ia-fenetre-dos" aria-hidden="true" />
        <div className="ia-fenetre-face">
          {TRAVAIL.onglets.map((o, i) => (
            <div
              key={o.nom}
              id={`${base}-p${i}`}
              role="tabpanel"
              aria-labelledby={`${base}-o${i}`}
              className="ia-fenetre-page"
              data-on={i === actif}
              inert={i !== actif}
            >
              {o.taches.map((t) => (
                <Tache key={t} index={t} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tache({ index }: { index: number }) {
  const c = TRAVAIL.cartes[index];
  return (
    <section className="ia-tache">
      <h3>{c.titre}</h3>
      <p>{c.texte}</p>
      <Reduit ecran={525} marges={82}>
      <div className="ia-tache-ecran">
        <div>
          <p className="ia-tache-nom">{c.ecran.titre}</p>
          <ul>
            {c.ecran.lignes.map((l) => (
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
      </div>
      </Reduit>
      {c.href && (
        <Link className="ch-lien" href={c.href}>
          {TRAVAIL.lien}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </section>
  );
}

/* ─── 02 · ce qu'il comprend, en six cases à filets ─────────────────── */

export function Savoirs() {
  return (
    <ul className="ia-savoirs">
      {CONNAIT.cartes.map((c) => (
        <li key={c.titre}>
          <h3>{c.titre}</h3>
          <p>{c.texte}</p>
          <dl>
            {c.faits.map(([quoi, valeur]) => (
              <div key={quoi}>
                <dt>{quoi}</dt>
                <dd>{valeur}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

/* ─── 03 · les signaux, quatre cartes sur une lueur ─────────────────── */

/* deux courbes, une aire en dégradé sous la première, comme les graphiques
   d'AetherFlow : le bleu pâle est ce qui ne bouge pas, le bleu vif ce qui dérive */
function Marge() {
  const id = useId();
  return (
    <svg viewBox="0 0 520 200" className="ia-trace" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a55ff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#0a55ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="ia-trace-grille" d="M0 40H520M0 90H520M0 140H520M0 190H520" />
      <path d="M0 48H520V80C450 84 420 104 340 110S220 146 150 150 40 158 0 158Z" style={{ fill: `url(#${id})`, stroke: "none" }} />
      <path className="ia-trace-base" d="M0 48H520" />
      <path className="ia-trace-vif" d="M0 158C40 158 80 154 150 150S260 116 340 110 450 84 520 80" />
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
      <path className="ia-trace-limite" d="M202 0V200" strokeDasharray="4 5" />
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
const SIGNES: ComponentType<LucideProps>[] = [TrendingDown, UserMinus, Hourglass, Copy];

export function Signaux() {
  return (
    <div className="ia-signaux">
      <ul>
        {ANALYSE.cartes.map((c, i) => {
          const Trace = TRACES[i];
          const Signe = SIGNES[i];
          return (
            <li key={c.titre}>
              <span className="ia-signal-rond" aria-hidden="true">
                <Signe className="size-5" strokeWidth={1.7} />
              </span>
              <h3>{c.titre}</h3>
              <p>{c.texte}</p>
              <Reduit ecran={i === 1 || i === 2 ? 430 : 630} marges={106}>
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
              </Reduit>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ─── 04 · les propositions qui s'empilent ──────────────────────────── */

export function Pile() {
  return (
    <ol className="ia-pile">
      {PROPOSE.cartes.map((c, i) => (
        <li key={c.titre} className="ch-teinte" style={{ "--ia-rang": i } as React.CSSProperties}>
          <div className="ia-pile-texte">
            <h3>{c.titre}</h3>
            <p>{c.texte}</p>
          </div>
          <Bulle texte={c.question} />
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
      <div className="ia-jour-matin ch-teinte">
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

/* ─── contrôle · préparé, validé, tracé : un grand dessin par carte ─── */

/* le bord gauche de chaque dessin, pour l'aligner sur le texte */
const BORDS = [23, 11, 13];
const DESSINS = [
  /* la feuille préparée */
  "M34 14H74L98 38V104A8 8 0 0 1 90 112H34A8 8 0 0 1 26 104V22A8 8 0 0 1 34 14ZM74 14V38H98M42 58H82M42 74H82M42 90H64",
  /* la personne qui valide */
  "M50 58A20 20 0 1 0 50 18 20 20 0 0 0 50 58ZM14 108C14 86 30 74 50 74 58 74 65 76 71 80M72 96 84 108 110 80",
  /* l'action gardée dans le temps */
  "M26 40A42 42 0 1 1 20 66M26 18V40H48M62 40V66L80 76",
];

export function Chaine() {
  return (
    <ol className="ia-chaine">
      {MAIN.etapes.map((e, i) => (
        <li key={e.titre}>
          <strong>{e.titre}</strong>
          <span>{e.texte}</span>
          <svg viewBox={`${BORDS[i]} 0 124 124`} aria-hidden="true" focusable="false">
            <path d={DESSINS[i]} />
          </svg>
        </li>
      ))}
    </ol>
  );
}
