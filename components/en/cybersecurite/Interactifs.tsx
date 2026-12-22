"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/cybersecurite/Interactifs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* /cybersecurite — les trois écrans qui bougent (22/12/2026) :
     Acces     la liste des accès ; on ouvre ou coupe celui d'Omega
     Couches   les quatre protections, emboîtées autour des données
     Incident  la section sombre : trois avis arrivent l'un après l'autre
   Styles : app/cybersecurite/cybersecurite.css (préfixe `cy-`). */

import Image from "next/image";
import Link from "next/link";
import { LifeBuoy, Mail, ScanSearch } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ACCES, COUCHES, INCIDENT } from "@/components/en/cybersecurite/textes";

export function Acces() {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div className="cy-acces">
      <p className="cy-etiquette">{ACCES.titre}</p>
      <ul>
        {ACCES.personnes.map((p) => {
          const actif = p.omega ? ouvert : true;
          return (
            <li key={p.nom} className={`${p.omega ? "is-omega" : ""} ${actif ? "" : "is-coupe"}`}>
              <span className="cy-avatar" aria-hidden="true">
                {p.omega ? <Image src="/logo-pegase.png" alt="" width={20} height={20} /> : p.initiale}
              </span>
              <span className="cy-acces-qui">
                <strong>{p.nom}</strong>
                <small>{p.role}</small>
              </span>
              <span className="cy-acces-droits">{p.droits}</span>
              <span className="cy-acces-etat">
                <em>{actif ? ACCES.actif : ACCES.coupe}</em>
                {p.omega && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={ouvert}
                    aria-label={ACCES.bouton}
                    className="cy-bascule"
                    onClick={() => setOuvert((v) => !v)}
                  >
                    <span aria-hidden="true" />
                  </button>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="cy-acces-journal" aria-live="polite">
        <span>{ACCES.journal}</span>
        <span>{ouvert ? ACCES.lignes.ouvert : ACCES.lignes.coupe}</span>
        <small>{ACCES.instant}</small>
      </p>
    </div>
  );
}

function Boites({ niveau, actif, choisir }: { niveau: number; actif: number; choisir: (i: number) => void }) {
  const carte = COUCHES.cartes[niveau];
  if (!carte) {
    return (
      <ul className="cy-coeur">
        {COUCHES.centre.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    );
  }
  return (
    <div
      className={`cy-boite ${niveau === actif ? "is-actif" : ""}`}
      onPointerOver={(e) => {
        if (e.pointerType !== "mouse") return;
        e.stopPropagation();
        choisir(niveau);
      }}
    >
      <span>{carte.titre}</span>
      <Boites niveau={niveau + 1} actif={actif} choisir={choisir} />
    </div>
  );
}

export function Couches() {
  const [actif, setActif] = useState(0);
  return (
    <div className="cy-couches">
      <div className="cy-couches-dessin" aria-hidden="true">
        <Boites niveau={0} actif={actif} choisir={setActif} />
      </div>
      <div className="cy-couches-texte">
        <ul aria-label={COUCHES.liste}>
          {COUCHES.cartes.map((c, i) => (
            <li key={c.titre}>
              <button
                type="button"
                aria-pressed={i === actif}
                onClick={() => setActif(i)}
                onFocus={() => setActif(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActif(i)}
              >
                <strong>{c.titre}</strong>
                <span>{c.texte}</span>
              </button>
            </li>
          ))}
        </ul>
        <Link className="ch-lien" href={COUCHES.lien.href}>
          {COUCHES.lien.label}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

/* ─── 04 · les trois avis ───────────────────────────────────────────────
   Adapté d'« Animated List » (Magic UI, licence MIT, aussi sur 21st.dev) :
   une pile de notifications qui arrivent une à une. Écarts : les textes sont
   les nôtres, l'ordre reste celui de la lecture, chaque avis n'arrive qu'une
   fois, et la liste est visible sans JavaScript (elle n'attend que si elle
   est encore sous l'écran au chargement). */
const ICONES = [Mail, ScanSearch, LifeBuoy];

export function Incident() {
  const liste = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = liste.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.avis = "attente";
    const vue = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.avis = "arrivee";
        vue.disconnect();
      },
      { threshold: 0.25 },
    );
    vue.observe(el);
    return () => vue.disconnect();
  }, []);
  return (
    <div className="cy-incident">
      <ol ref={liste}>
        {INCIDENT.etapes.map((e, i) => {
          const Icone = ICONES[i];
          return (
            <li key={e.titre}>
              <span className="cy-avis-icone" aria-hidden="true">
                <Icone size={22} strokeWidth={1.7} />
              </span>
              <div>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </div>
              {i === 0 && <small>{INCIDENT.delai}</small>}
            </li>
          );
        })}
      </ol>
      <p className="cy-avis-legende">{INCIDENT.legende}</p>
    </div>
  );
}
