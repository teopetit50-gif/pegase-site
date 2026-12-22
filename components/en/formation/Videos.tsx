"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/Videos.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /formation — le film du héros et la liste de lecture par rôle (21/12/2026)

   Le film (FILM, textes.ts) part seul, sans le son et en boucle, dès
   qu'on le voit ; il s'arrête hors de l'écran. Deux boutons sous l'image :
   pause et son. Avec « réduire les animations », il attend qu'on le lance.

   La liste par rôle joue en boucle, sans le son, l'extrait provisoire de
   3 secondes (VIDEO_PROVISOIRE, textes.ts) : il montre l'endroit où la
   vraie vidéo viendra. Avec « réduire les animations », seule l'affiche
   s'affiche. Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { FILM, VIDEO_PROVISOIRE, VIDEOS, type Geste, type Role } from "@/components/en/formation/textes";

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

/* Le film du héros. */
export function Film({ titre }: { titre: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const arrete = useRef(false); // le visiteur a mis en pause, ou préfère sans animation
  const [joue, setJoue] = useState(false);
  const [muet, setMuet] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    arrete.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.muted = true;
    const oeil = new IntersectionObserver(
      ([vue]) => {
        if (!vue.isIntersecting) v.pause();
        else if (!arrete.current) v.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    oeil.observe(v);
    return () => oeil.disconnect();
  }, []);

  function basculer() {
    const v = video.current;
    if (!v) return;
    arrete.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  function basculerSon() {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    if (v.muted) return;
    arrete.current = false;
    v.currentTime = 0;
    v.play().catch(() => {});
  }

  return (
    <figure className="fo-lecteur">
      <div className="fo-ecran">
        <video
          ref={video}
          className="fo-film"
          poster={FILM.affiche}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={titre}
          onClick={basculer}
          onPlay={() => setJoue(true)}
          onPause={() => setJoue(false)}
          onVolumeChange={(e) => setMuet(e.currentTarget.muted)}
        >
          <source src={FILM.leger} type="video/mp4" media="(max-width: 760px)" />
          <source src={FILM.video} type="video/mp4" />
        </video>
        {joue ? null : (
          <button type="button" className="fo-jouer fo-jouer--film" aria-label={FILM.lire} onClick={basculer}>
            <Play size={22} fill="currentColor" strokeWidth={0} />
          </button>
        )}
      </div>
      <figcaption className="fo-legende fo-legende--film">
        <span>{titre}</span>
        <span className="fo-commandes">
          <button type="button" className="fo-commande" aria-label={joue ? FILM.pause : FILM.lire} onClick={basculer}>
            {joue ? <Pause size={17} strokeWidth={1.8} /> : <Play size={17} strokeWidth={1.8} />}
          </button>
          <button type="button" className="fo-commande" aria-label={muet ? FILM.son : FILM.muet} onClick={basculerSon}>
            {muet ? <VolumeX size={17} strokeWidth={1.8} /> : <Volume2 size={17} strokeWidth={1.8} />}
          </button>
        </span>
      </figcaption>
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
