"use client";

/* ══════════════════════════════════════════════════════════════════════
   /studio — le film du haut de page, « Voici Omega Studio » (29/12/2026)

   Teo : « oui, sur la première section ». Même lecteur que le film de
   /formation : il part seul, sans le son et en boucle, dès qu'on le voit, et
   s'arrête hors de l'écran. Deux boutons sous l'image : pause et son (le
   film reprend alors du début). Avec « réduire les animations », il attend
   qu'on le lance. En français seulement : la page anglaise garde la
   démonstration sous le titre (app/studio/page.tsx).
   Styles : app/studio/studio.css (préfixe `kr-film`).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { FILM } from "./textes";

export default function Film() {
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
    <figure className="kr-film">
      <div className="kr-film-ecran">
        <video
          ref={video}
          poster={FILM.affiche}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={FILM.titre}
          onClick={basculer}
          onPlay={() => setJoue(true)}
          onPause={() => setJoue(false)}
          onVolumeChange={(e) => setMuet(e.currentTarget.muted)}
        >
          <source src={FILM.leger} type="video/mp4" media="(max-width: 760px)" />
          <source src={FILM.video} type="video/mp4" />
        </video>
        {joue ? null : (
          <button type="button" className="kr-film-jouer" aria-label={FILM.lire} onClick={basculer}>
            <Play size={22} fill="currentColor" strokeWidth={0} />
          </button>
        )}
      </div>
      <figcaption>
        <span>{FILM.titre}</span>
        <span className="kr-film-commandes">
          <button type="button" aria-label={joue ? FILM.pause : FILM.lire} onClick={basculer}>
            {joue ? <Pause size={17} strokeWidth={1.8} /> : <Play size={17} strokeWidth={1.8} />}
          </button>
          <button type="button" aria-label={muet ? FILM.son : FILM.muet} onClick={basculerSon}>
            {muet ? <VolumeX size={17} strokeWidth={1.8} /> : <Volume2 size={17} strokeWidth={1.8} />}
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
