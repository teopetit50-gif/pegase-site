/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/cybersecurite/Sections.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* /cybersecurite — une forme par section (22/12/2026), sans état :
     Connexion  les quatre temps d'une connexion, reliés par un fil
     FauxRib    la fiche et la facture côte à côte, le paiement arrêté
     Protection trois cartes basses, un petit écran dans chacune
     Ecrit      les engagements en lignes, chacun relié à sa clause
   Styles : app/cybersecurite/cybersecurite.css (préfixe `cy-`). */

import Image from "next/image";
import Link from "next/link";
import { Carte, GrilleCartes, Scene } from "@/components/charte/Cartes";
import { CONNEXION, CONTRAT, ECRIT, FRAUDE, PROTECTION } from "@/components/en/cybersecurite/textes";
import { Reduit } from "@/components/ui/Reduit";

function Coche() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cadenas() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path d="M4 7.5h8v5.5H4zM5.7 7.5V5.2a2.3 2.3 0 0 1 4.6 0v2.3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── 01 · les quatre temps d'une connexion ─────────────────────────── */

function DessinCompte() {
  return (
    <div className="cy-mini">
      <small>{CONNEXION.dessin.motDePasse}</small>
      <span className="cy-champ">••••••••••</span>
    </div>
  );
}

function DessinCode() {
  return (
    <div className="cy-mini">
      <small>{CONNEXION.dessin.saisie}</small>
      <span className="cy-code">
        {["4", "8", "2", "0", "", ""].map((c, i) => (
          <i key={i} className={i === 4 ? "is-actif" : undefined}>
            {c}
          </i>
        ))}
      </span>
    </div>
  );
}

function DessinDroits() {
  return (
    <ul className="cy-mini cy-mini--liste">
      {CONNEXION.dessin.droits.map((d) => (
        <li key={d.nom} className={d.ouvert ? undefined : "is-ferme"}>
          {d.nom}
          {d.ouvert ? <Coche /> : <Cadenas />}
        </li>
      ))}
    </ul>
  );
}

function DessinJournal() {
  return (
    <ul className="cy-mini cy-mini--liste">
      {CONNEXION.dessin.journal.map((l) => (
        <li key={l}>
          {l}
          <Coche />
        </li>
      ))}
    </ul>
  );
}

const DESSINS = [DessinCompte, DessinCode, DessinDroits, DessinJournal];

export function Connexion() {
  return (
    <ol className="cy-connexion">
      {CONNEXION.etapes.map((e, i) => {
        const Dessin = DESSINS[i];
        return (
          <li key={e.titre}>
            <div className="cy-connexion-vue" aria-hidden="true">
              <Dessin />
            </div>
            <span className="cy-connexion-point" aria-hidden="true" />
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
          </li>
        );
      })}
    </ol>
  );
}

/* ─── 03 · le faux RIB ──────────────────────────────────────────────── */

function Piece({ cote, alerte = false }: { cote: { titre: string; fin: string; etat: string }; alerte?: boolean }) {
  return (
    <div className={`cy-piece ${alerte ? "is-alerte" : ""}`}>
      <p className="cy-etiquette">{cote.titre}</p>
      <strong>{FRAUDE.fournisseur}</strong>
      <dl>
        <dt>{FRAUDE.rib}</dt>
        <dd>
          FR76 •••• •••• <b>{cote.fin}</b>
        </dd>
      </dl>
      <em>{cote.etat}</em>
    </div>
  );
}

export function FauxRib() {
  return (
    <div className="cy-rib">
      <div className="cy-rib-pieces">
        <Piece cote={FRAUDE.connu} />
        <span className="cy-rib-signe" aria-hidden="true">
          ≠
        </span>
        <Piece cote={FRAUDE.recu} alerte />
      </div>
      <div className="cy-rib-verdict">
        <span className="cy-rib-cadenas">
          <Cadenas />
        </span>
        <p>
          <strong>
            {FRAUDE.verdict} · <span>{FRAUDE.montant}</span>
          </strong>
          <span>{FRAUDE.consigne}</span>
        </p>
      </div>
    </div>
  );
}

/* ─── 04 · la protection de tous les jours ──────────────────────────── */

function EcranSauvegarde() {
  return (
    <div className="cy-mini">
      <small>{PROTECTION.sauvegarde.titre}</small>
      <ul className="cy-mini--liste">
        {PROTECTION.sauvegarde.lignes.map((l) => (
          <li key={l}>
            {l}
            <Coche />
          </li>
        ))}
      </ul>
    </div>
  );
}

function EcranMessage() {
  const { de, instant, objet, extrait } = PROTECTION.message;
  return (
    <div className="cy-mini cy-mini--message">
      <span className="cy-avatar">
        <Image src="/logo-pegase.png" alt="" width={18} height={18} />
      </span>
      <p>
        <span>
          {de} <small>{instant}</small>
        </span>
        <strong>{objet}</strong>
        {extrait}
      </p>
    </div>
  );
}

function EcranActives() {
  return (
    <ul className="cy-mini cy-mini--liste">
      {PROTECTION.actives.map((l) => (
        <li key={l.nom}>
          {l.nom}
          <span>{l.etat}</span>
        </li>
      ))}
    </ul>
  );
}

const ECRANS = [EcranSauvegarde, EcranMessage, EcranActives];

export function Protection() {
  return (
    <div className="cy-protection">
      <GrilleCartes colonnes={3}>
        {PROTECTION.etapes.map((e, i) => {
          const Ecran = ECRANS[i];
          return (
            <Carte
              key={e.titre}
              titre={e.titre}
              texte={e.texte}
              scene={
                <div aria-hidden="true">
                  <Reduit ecran={408} marges={68}>
                  <Scene basse className="cy-scene-suite">
                    <Ecran />
                  </Scene>
                  </Reduit>
                </div>
              }
            />
          );
        })}
      </GrilleCartes>
    </div>
  );
}

/* ─── 05 · les engagements et leur clause ───────────────────────────── */

export function Ecrit() {
  return (
    <ul className="cy-ecrit">
      {ECRIT.lignes.map((l) => (
        <li key={l.sujet}>
          <h3>{l.sujet}</h3>
          <p>{l.engagement}</p>
          <Link className="ch-lien" href={`${CONTRAT}#${l.ancre}`} aria-label={`${ECRIT.lire}: ${l.sujet}`}>
            {ECRIT.lire}
            <span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
