"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Pourquoi.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PauseOuLecture } from "@/components/logiciel/icones";
import { POURQUOI } from "@/components/en/logiciel/textes";
import { mouvementReduit, useVisible } from "@/components/logiciel/useVisible";
import { Reduit } from "@/components/ui/Reduit";

/* « Une seule base » : dix outils éparpillés sur la mer viennent se ranger
   autour de la fenêtre d'Omega, puis repartent. Places en % de la scène :
   éparpillé x, y, angle, puis rangé x, y. */
const PLACES: [number, number, number, number, number][] = [
  [30, 27, -6, 19, 26],
  [47, 14, 5, 19, 38],
  [24, 60, 4, 19, 50],
  [62, 24, 7, 19, 62],
  [78, 34, -5, 19, 74],
  [41, 44, -4, 81, 26],
  [58, 52, 6, 81, 38],
  [75, 62, 8, 81, 50],
  [38, 76, -7, 81, 62],
  [61, 78, -5, 81, 74],
];

export default function Pourquoi() {
  const scene = useRef<HTMLDivElement>(null);
  const visible = useVisible(scene, 0.4);
  const [range, setRange] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (!visible || pause) return;
    const t = setTimeout(() => setRange((v) => (mouvementReduit() ? true : !v)), range ? 5200 : 1900);
    return () => clearTimeout(t);
  }, [visible, pause, range]);

  return (
    <section className="lg-bande lg-pourquoi">
      <div className="lg-large">
        <p className="lg-etiquette">{POURQUOI.etiquette}</p>
        <div className="lg-carte" data-apparitions="bloc">
          <div className="lg-pourquoi-texte">
            <h2>{POURQUOI.titre}</h2>
            <p>{POURQUOI.texte}</p>
          </div>
          <Reduit ecran={689} marges={18}>
          <div className="lg-pourquoi-scene" ref={scene} data-range={range || undefined}>
            <div className="lg-mer" aria-hidden="true">
              <Image src="/offres/mer.webp" alt="" fill sizes="100vw" />
            </div>
            <div className="lg-base">
              <p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo-pegase.png" alt="" width={20} height={20} />
                Omega
              </p>
              <ul>
                {POURQUOI.modules.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
            <ul className="lg-outils">
              {POURQUOI.outils.map((o, i) => {
                const [x, y, a, rx, ry] = PLACES[i];
                return (
                  <li
                    key={o.nom}
                    style={
                      {
                        "--x": x,
                        "--y": y,
                        "--a": `${a}deg`,
                        "--rx": rx,
                        "--ry": ry,
                        "--retard": `${i * 45}ms`,
                      } as CSSProperties
                    }
                  >
                    <span className="lg-logo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/accueil-sx/outil-${o.logo}.svg`} alt="" width={52} height={52} loading="lazy" />
                    </span>
                    {o.nom}
                  </li>
                );
              })}
            </ul>
          </div>
          </Reduit>
        </div>
        <div className="lg-pourquoi-pied">
          <button type="button" className="lg-pause" onClick={() => setPause((p) => !p)}>
            <PauseOuLecture enPause={pause} />
            {pause ? POURQUOI.lecture : POURQUOI.pause}
          </button>
        </div>
      </div>
    </section>
  );
}
