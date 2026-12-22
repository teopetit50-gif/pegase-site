import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowRight } from "lucide-react";
import { E, GEIST, mix, p, useF } from "../../kit/theme";
import { Ecrin, Tuile } from "../../kit/Objets";
import { BLANC, Feu, Mer, ORANGE, projette } from "./Mer";
import { fil } from "./monde";
import { Reflet, Titre, verre } from "./pieces";

/** Une seule lumière, la nuit. Puis elle monte et devient Omega. */
export const Fin: React.FC = () => {
  const f = useF(), T = f / 30, Z = 39.2;
  const cam = fil(f, [{ f: 1080, x: 0, y: 3.2, z: 0, h: 520, F: 2300 }, { f: 1160, x: 0, y: 3.35, z: 0.9, h: 536, F: 2300 }, { f: 1196, x: 0, y: 3.5, z: 1.2, h: 826, F: 2300 }, { f: 1262, x: 0, y: 3.55, z: 1.5, h: 842, F: 2300 }]);
  const monte = p(f, 1168, 24, E.recul), e = cam.F / (Z - cam.z), hautCible = cam.y - (318 - cam.h) / e, y = mix(0.3, hautCible, monte), pos = projette(cam, 0, y, Z), nait = p(f, 1092, 10, E.arrivee), tuile = p(f, 1184, 15, E.arrivee), souffle = 1 + 0.08 * Math.sin(T * 2.3);
  const c = p(f, 1160, 24, E.doux), coul = BLANC.map((v, i) => mix(v, ORANGE[i], c)) as [number, number, number];
  const feux: Feu[] = [{ x: 0, y, z: Z, i: nait * mix(1.7, 1.25, c) * souffle * (1 - 0.55 * tuile), c: coul, r: 0.085 }, { x: 0, y: mix(0.3, 2.1, tuile), z: Z - 2, i: tuile * 1.1 * souffle, c: ORANGE, r: 0.001 }];
  const s = mix(0.12, 1, tuile);
  return <AbsoluteFill style={{ overflow: "hidden", background: "#15171a" }}>
    <Mer t={T + 2} cam={cam} feux={feux} nuit={0.93} vagues={0.62} ronds={[{ x: 0, z: Z, t: (f - 1099) / 30, i: 2.2 }, { x: 0, z: Z, t: (f - 1126) / 30, i: 1.5 }, { x: 0, z: Z, t: (f - 1168) / 30, i: 1.6 }]} />
    <Titre lignes={[["Vous dirigez."], ["Omega veille."]]} de={[1106, 1127]} a={1166} taille={150} aligne="center" style={{ left: 0, width: 1920, top: 118 }} ombre="0 2px 50px rgba(10,8,6,.4)" />
    {tuile > 0 ? <div style={{ position: "absolute", left: pos.x, top: pos.y, transform: `translate(-50%,-50%) scale(${s})`, opacity: Math.min(1, tuile * 2.4), filter: tuile < 0.9 ? `blur(${(1 - tuile) * 10}px)` : undefined }}><Ecrin taille={176} /></div> : null}
    <Titre lignes={[["Une heure, offerte."]]} de={1194} taille={104} aligne="center" style={{ left: 0, width: 1920, top: 494 }} ombre="0 2px 50px rgba(10,8,6,.4)" />
    {(() => { const t = p(f, 1206, 16); return <div style={{ position: "absolute", left: 0, width: 1920, top: 652, display: "flex", justifyContent: "center", opacity: Math.min(1, t * 1.8), transform: `translateY(${(1 - t) * 40}px) scale(${mix(0.9, 1, t)})`, filter: t < 0.9 ? `blur(${(1 - t) * 9}px)` : undefined }}>
      <div style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", height: 104, borderRadius: 52, paddingLeft: 44, paddingRight: 14, gap: 30, fontFamily: GEIST, color: "#fff", ...verre(0.2, 16) }}><span style={{ fontSize: 41, fontWeight: 600, letterSpacing: "-0.03em" }}>Réserver un appel</span><span style={{ width: 1.5, height: 44, background: "rgba(255,255,255,.35)" }} /><span style={{ fontSize: 41, fontWeight: 500, letterSpacing: "-0.03em" }}>omegaai.fr</span><span style={{ width: 76, height: 76, borderRadius: 38, background: "#fff", display: "grid", placeItems: "center" }}><ArrowRight size={38} color="#15110d" strokeWidth={2.4} /></span><Reflet de={1226} duree={20} /></div></div>; })()}
  </AbsoluteFill>;
};
