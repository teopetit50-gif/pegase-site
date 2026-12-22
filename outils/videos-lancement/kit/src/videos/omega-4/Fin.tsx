import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowRight } from "lucide-react";
import { E, GEIST, mix, p, useF } from "../../kit/theme";
import { Ecrin } from "../../kit/Objets";
import { Feu, Mer, ORANGE, projette } from "./Mer";
import { fil } from "./monde";
import { Tour } from "./Phare";
import { Reflet, Titre, verre } from "./pieces";

const PX = 20.5, PZ = 104, PH = 15.5, PASSE = 1174;
const camFin = (f: number) => fil(f, [{ f: 1080, x: 0, y: 3.4, z: 0, h: 742, F: 2300 }, { f: 1130, x: 0.3, y: 3.5, z: 1.6, h: 750, F: 2300 }, { f: 1190, x: 0.9, y: 3.7, z: 4.2, h: 764, F: 2300 }, { f: 1262, x: 1.5, y: 3.9, z: 6.6, h: 774, F: 2300 }]);
/** Où l'écran orange se referme : la lanterne du phare. */
export const LANTERNE = (() => { const q = projette(camFin(1100), PX, PH, PZ); return { x: q.x, y: q.y }; })();

/** La nuit, une seule lumière : le phare. Son faisceau passe sur nous et laisse l'adresse. */
export const Fin: React.FC = () => {
  const f = useF(), T = f / 30, cam = camFin(f), nait = p(f, 1088, 12, E.doux), feuD = 1 - p(f, 1099, 20, E.doux);
  const vers = Math.PI + Math.atan2(PX - cam.x, PZ - cam.z), eclat = Math.exp(-Math.pow((f - PASSE) / 7, 2));
  const feux: Feu[] = [{ x: PX, y: PH, z: PZ, i: nait * (2.4 + 3.5 * feuD + 3 * eclat) * (1 + 0.05 * Math.sin(T * 3)), c: ORANGE, r: 0.4 }];
  const phare = { x: PX, y: PH, z: PZ, a: vers + (PASSE - f) * 0.037, i: 0.62 * p(f, 1100, 14, E.doux), ouvre: 0.03 };
  const tuile = p(f, 1179, 18, E.arrivee), bouton = p(f, 1200, 16), pos = projette(cam, PX, PH, PZ);
  const entre = (t: number, dy = 40): React.CSSProperties => ({ opacity: Math.min(1, t * 1.8), transform: `translateY(${(1 - t) * dy}px)`, filter: t < 0.9 ? `blur(${(1 - t) * 9}px)` : undefined });
  return <AbsoluteFill style={{ overflow: "hidden", background: "#15171a" }}>
    <Mer t={T + 2} cam={cam} feux={feux} phare={phare.i > 0.002 ? phare : undefined} nuit={0.92} expo={1.12} vagues={0.75} />
    <Tour cam={cam} x={PX} z={PZ} H={PH} o={1 - 0.8 * eclat} />
    {feuD > 0 && f > 1086 ? <div style={{ position: "absolute", inset: 0, opacity: feuD * p(f, 1086, 8, E.doux), background: `radial-gradient(circle at ${pos.x}px ${pos.y}px, rgba(255,150,70,.6) 0, rgba(255,120,50,.24) 170px, rgba(255,110,40,0) 640px)` }} /> : null}
    <Titre lignes={[["Vous dirigez."], ["Omega veille."]]} de={[1107, 1128]} a={1165} taille={156} style={{ left: 132, top: 196 }} ombre="0 2px 50px rgba(10,8,6,.4)" />
    {tuile > 0 ? <div style={{ position: "absolute", left: 132, top: 150, transformOrigin: "50% 50%", ...entre(tuile), transform: `scale(${mix(0.6, 1, tuile)})` }}><Ecrin taille={124} /></div> : null}
    <Titre lignes={[["Une heure, offerte."]]} de={1185} taille={132} style={{ left: 128, top: 366 }} ombre="0 2px 50px rgba(10,8,6,.4)" />
    {f > 1199 ? <div style={{ position: "absolute", left: 132, top: 556, ...entre(bouton) }}>
      <div style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", height: 108, borderRadius: 54, paddingLeft: 46, paddingRight: 15, gap: 30, fontFamily: GEIST, color: "#fff", ...verre(0.2, 16) }}><span style={{ fontSize: 42, fontWeight: 600, letterSpacing: "-0.03em" }}>Réserver un appel</span><span style={{ width: 1.5, height: 44, background: "rgba(255,255,255,.35)" }} /><span style={{ fontSize: 42, fontWeight: 500, letterSpacing: "-0.03em" }}>omegaai.fr</span><span style={{ width: 78, height: 78, borderRadius: 39, background: "#fff", display: "grid", placeItems: "center" }}><ArrowRight size={38} color="#15110d" strokeWidth={2.4} /></span><Reflet de={1222} duree={20} /></div></div> : null}
  </AbsoluteFill>;
};
