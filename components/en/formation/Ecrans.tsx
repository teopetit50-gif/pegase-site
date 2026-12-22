/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/Ecrans.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /formation — les morceaux d'écran communs aux sections (22/12/2026)

   La langue des écrans de l'accueil : fenêtre blanche à filet, avatars à
   initiales, montants, curseur noir avec son étiquette. Les états sont
   écrits en texte simple. Les sections qui les assemblent : Sections.tsx.
   Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import type { ReactNode } from "react";
import { Play } from "lucide-react";
import { EXTRAITS, PERSONNES, VIDEOS, type Personne } from "@/components/en/formation/textes";

/* eslint-disable @next/next/no-img-element */

export function geste(id: string) {
  return VIDEOS.roles.flatMap((r) => r.gestes).find((g) => g.id === id)?.titre;
}

export function role(qui: Personne) {
  return VIDEOS.roles.find((r) => r.id === PERSONNES[qui].role)?.nom;
}

export function Avatar({ qui, taille = 28 }: { qui: Personne; taille?: number }) {
  return <img className="fo-avatar" src={`/accueil-sx/avatar-${qui}.svg`} alt="" width={taille} height={taille} loading="lazy" />;
}

/* Une personne de l'entreprise d'exemple : son avatar, son nom, son rôle. */
export function Identite({ qui }: { qui: Personne }) {
  return (
    <span className="fo-identite">
      <Avatar qui={qui} />
      <span>
        <b>{PERSONNES[qui].nom}</b>
        {role(qui)}
      </span>
    </span>
  );
}

export function Fenetre({
  icone,
  titre,
  sous,
  outils,
  className = "",
  children,
}: {
  icone?: ReactNode;
  titre: ReactNode;
  sous?: ReactNode;
  outils?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`fo-fen ${className}`}>
      <p className="fo-fen-tete">
        {icone && <span className="fo-fen-icone">{icone}</span>}
        <span className="fo-fen-titre">
          <b>{titre}</b>
          {sous}
        </span>
        {outils && <span className="fo-fen-outils">{outils}</span>}
      </p>
      {children}
    </div>
  );
}

export function Vignette({ id }: { id: string }) {
  return (
    <span className="fo-vignette">
      <img src={`${EXTRAITS.dossier}/${id}.jpg`} alt="" loading="lazy" width={1200} height={676} />
      <Play size={13} fill="currentColor" strokeWidth={0} />
    </span>
  );
}

/* Le curseur de l'accueil, avec son étiquette noire. */
export function Curseur({ nom }: { nom: string }) {
  return (
    <span className="fo-pointeur">
      <svg viewBox="0 0 16 16">
        <path d="M2.2 1.6 13.6 7.1 8.6 8.5 6.3 13.4Z" fill="#111" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <b>{nom}</b>
    </span>
  );
}
