"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/Videos.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /formation — le lecteur du héros et la liste de lecture par rôle (21/12/2026)

   Le lecteur joue en boucle, sans le son, l'extrait provisoire de
   3 secondes (VIDEO_PROVISOIRE, textes.ts) : il montre l'endroit où la
   vraie vidéo viendra. Avec « réduire les animations », seule l'affiche
   s'affiche. Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useId, useState } from "react";
import { Play, User } from "lucide-react";
import { VIDEO_PROVISOIRE, VIDEOS, type Geste, type Role } from "@/components/en/formation/textes";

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

/* Les onglets par rôle, puis le lecteur et la liste de lecture du rôle
   choisi (22/12/2026 : à la place d'une grille de cases). */
export function VideosParRole() {
  const [actif, setActif] = useState(VIDEOS.roles[0].id);
  const [rang, setRang] = useState(0);
  const base = useId();
  const role: Role = VIDEOS.roles.find((r) => r.id === actif) ?? VIDEOS.roles[0];
  const geste = role.gestes[rang] ?? role.gestes[0];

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
            onClick={() => {
              setActif(r.id);
              setRang(0);
            }}
          >
            {r.nom}
          </button>
        ))}
      </div>

      <div className="fo-panneau" role="tabpanel" id={`${base}-panneau`} aria-labelledby={`${base}-onglet-${role.id}`}>
        <div className="fo-ecran fo-ecran--liste">
          <Extrait key={`${role.id}-${rang}`} geste={geste} />
          <span className="fo-jouer" aria-hidden="true">
            <Play size={22} fill="currentColor" strokeWidth={0} />
          </span>
          <p className="fo-ecran-titre">{geste.titre}</p>
        </div>
        <div className="fo-lecture">
          <p className="fo-role-texte">{role.texte}</p>
          <ol>
            {role.gestes.map((g, i) => (
              <li key={g.titre}>
                <button type="button" aria-current={i === rang ? "true" : undefined} onClick={() => setRang(i)}>
                  <span className="fo-lecture-rang" aria-hidden="true">
                    {i === rang ? <Play size={12} fill="currentColor" strokeWidth={0} /> : i + 1}
                  </span>
                  {g.titre}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
