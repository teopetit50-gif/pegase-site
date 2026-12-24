"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/cybersecurite/Interactifs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* /cybersecurite — les deux écrans qui répondent au doigt (22/12/2026) :
     Acces    la liste des accès ; on ouvre ou coupe celui d'Omega
     Couches  les quatre protections, emboîtées autour des données
   Styles : app/cybersecurite/cybersecurite.css (préfixe `cy-`). */

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ACCES, COUCHES } from "@/components/en/cybersecurite/textes";
import { Reduit } from "@/components/ui/Reduit";

export function Acces() {
  const [ouvert, setOuvert] = useState(false);
  return (
    <Reduit ecran={720} marges={74}>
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
    </Reduit>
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
        <Reduit ecran={577}>
        <Boites niveau={0} actif={actif} choisir={setActif} />
        </Reduit>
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
