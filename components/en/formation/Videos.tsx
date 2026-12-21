"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/Videos.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /formation — le lecteur du héros et les cases vidéo par rôle (21/12/2026)

   Chaque case joue en boucle, sans le son, l'extrait provisoire de
   3 secondes (VIDEO_PROVISOIRE, textes.ts) : il montre l'endroit où la
   vraie vidéo viendra. Avec « réduire les animations », seule l'affiche
   s'affiche. Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useId, useState } from "react";
import { Play, User } from "lucide-react";
import { VIDEO_PROVISOIRE, VIDEOS, type Geste } from "@/components/en/formation/textes";

function useAnimationsPermises() {
  const [permises, setPermises] = useState(false);
  useEffect(() => {
    const requete = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lire = () => setPermises(!requete.matches);
    lire();
    requete.addEventListener("change", lire);
    return () => requete.removeEventListener("change", lire);
  }, []);
  return permises;
}

function Extrait({ geste }: { geste?: Geste }) {
  const animer = useAnimationsPermises();
  const video = geste?.video ?? VIDEO_PROVISOIRE.video;
  const affiche = geste?.affiche ?? VIDEO_PROVISOIRE.affiche;
  if (!animer) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="fo-extrait" src={affiche} alt="" loading="lazy" />;
  }
  return (
    <video
      className="fo-extrait"
      src={video}
      poster={affiche}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}

/* Le lecteur du héros : l'écran en grand, la bulle ronde du visage. */
export function Lecteur({ titre }: { titre: string }) {
  return (
    <figure className="fo-lecteur">
      <div className="fo-ecran">
        <Extrait />
        <span className="fo-jouer" aria-hidden="true">
          <Play size={22} fill="currentColor" strokeWidth={0} />
        </span>
        <span className="fo-bulle" aria-hidden="true">
          <User size={30} strokeWidth={1.6} />
        </span>
      </div>
      <figcaption className="fo-legende">{titre}</figcaption>
    </figure>
  );
}

/* Les onglets par rôle, et les cases vidéo du rôle choisi. */
export function VideosParRole() {
  const [actif, setActif] = useState(VIDEOS.roles[0].id);
  const base = useId();
  const role = VIDEOS.roles.find((r) => r.id === actif) ?? VIDEOS.roles[0];

  return (
    <div className="fo-videos">
      <div className="fo-onglets" role="tablist" aria-label={VIDEOS.onglets}>
        {VIDEOS.roles.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            id={`${base}-onglet-${r.id}`}
            aria-selected={r.id === actif}
            aria-controls={`${base}-panneau`}
            className="fo-onglet"
            onClick={() => setActif(r.id)}
          >
            {r.nom}
          </button>
        ))}
      </div>

      <div
        className="fo-panneau"
        role="tabpanel"
        id={`${base}-panneau`}
        aria-labelledby={`${base}-onglet-${role.id}`}
      >
        <p className="fo-role-texte">{role.texte}</p>
        <ul className="fo-cases">
          {role.gestes.map((g) => (
            <li key={g.titre} className="fo-case">
              <div className="fo-case-ecran">
                <Extrait geste={g} />
                <span className="fo-jouer fo-jouer--petit" aria-hidden="true">
                  <Play size={14} fill="currentColor" strokeWidth={0} />
                </span>
              </div>
              <p className="fo-case-titre">{g.titre}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
