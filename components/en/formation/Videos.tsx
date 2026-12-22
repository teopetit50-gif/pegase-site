"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/Videos.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /formation — le film du héros et le programme des vidéos (21/12/2026)

   Le film (FILM, textes.ts) part seul, sans le son et en boucle, dès
   qu'on le voit ; il s'arrête hors de l'écran. Deux boutons sous l'image :
   pause et son. Avec « réduire les animations », il attend qu'on le lance.

   Le programme (22/12) : les vidéos rangées par rôle, comme les leçons
   d'un cours, et le lecteur à côté. Dessin repris du bloc
   21st/mg-edu-curriculum de 21st.dev, porté à la main aux couleurs de la
   charte. Le lecteur joue l'extrait du geste choisi (EXTRAITS, textes.ts).
   Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { EXTRAITS, FILM, VIDEOS, type Geste } from "@/components/en/formation/textes";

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

/* L'extrait d'un geste : joue en boucle quand on le voit, un bouton pour l'arrêter. */
function Extrait({ geste }: { geste: Geste }) {
  const video = useRef<HTMLVideoElement>(null);
  const arrete = useRef(false);
  const [joue, setJoue] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    arrete.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

  return (
    <div className="fo-ecran">
      <video
        ref={video}
        className="fo-film"
        src={`${EXTRAITS.dossier}/${geste.id}.mp4`}
        poster={`${EXTRAITS.dossier}/${geste.id}.jpg`}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={geste.titre}
        onClick={basculer}
        onPlay={() => setJoue(true)}
        onPause={() => setJoue(false)}
      />
      <button type="button" className="fo-commande fo-commande--coin" aria-label={joue ? FILM.pause : FILM.lire} onClick={basculer}>
        {joue ? <Pause size={17} strokeWidth={1.8} /> : <Play size={17} strokeWidth={1.8} />}
      </button>
    </div>
  );
}

/* Le programme : un rôle ouvert à la fois, ses vidéos dessous, le lecteur à côté. */
export function Programme() {
  const [ouvert, setOuvert] = useState(0);
  const [rang, setRang] = useState(0);
  const lecteur = useRef<HTMLDivElement>(null);
  const base = useId();
  const role = VIDEOS.roles[ouvert];
  const geste = role.gestes[rang];

  function choisir(r: number, g: number) {
    setOuvert(r);
    setRang(g);
  }

  return (
    <div className="fo-programme">
      <div className="fo-programme-lecteur" ref={lecteur}>
        <Extrait key={geste.id} geste={geste} />
        <p className="fo-programme-role">{role.nom}</p>
        <p className="fo-programme-titre" aria-live="polite">{geste.titre}</p>
      </div>

      <ol className="fo-modules">
        {VIDEOS.roles.map((r, i) => {
          const actif = i === ouvert;
          return (
            <li key={r.id} data-ouvert={actif || undefined}>
              <h3>
                <button type="button" aria-expanded={actif} aria-controls={`${base}-${r.id}`} onClick={() => choisir(i, 0)}>
                  <span className="fo-module-rang" aria-hidden="true">{`0${i + 1}`}</span>
                  {r.nom}
                  <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </h3>
              <div className="fo-module-pli" id={`${base}-${r.id}`} inert={!actif}>
                <div>
                  <p>{r.texte}</p>
                  <ul>
                    {r.gestes.map((g, k) => {
                      const joue = actif && k === rang;
                      return (
                        <li key={g.id}>
                          <button
                            type="button"
                            aria-current={joue ? "true" : undefined}
                            onClick={() => {
                              choisir(i, k);
                              lecteur.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
                            }}
                          >
                            <span className="fo-lecon-signe" aria-hidden="true">
                              <Play size={11} fill="currentColor" strokeWidth={0} />
                            </span>
                            {g.titre}
                            {joue ? (
                              <span className="fo-barres" aria-hidden="true">
                                <i />
                                <i />
                                <i />
                              </span>
                            ) : null}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
