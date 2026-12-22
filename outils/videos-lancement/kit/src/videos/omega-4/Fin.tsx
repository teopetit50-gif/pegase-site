import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowRight } from "lucide-react";
import { E, GEIST, mix, p, useF } from "../../kit/theme";
import { Tuile } from "../../kit/Objets";
import { Feu, Mer, ORANGE, projette } from "./Mer";
import { fil } from "./monde";
import { Tour } from "./Phare";
import { ENCRE, Reflet, Titre } from "./pieces";

const PX = 20.5, PZ = 104, PH = 15.5, PASSE = 1174;
const camFin = (f: number) => fil(f, [{ f: 1080, x: 0, y: 3.4, z: 0, h: 742, F: 2300 }, { f: 1130, x: 0.3, y: 3.5, z: 1.6, h: 750, F: 2300 }, { f: 1190, x: 0.9, y: 3.7, z: 4.2, h: 764, F: 2300 }, { f: 1262, x: 1.5, y: 3.9, z: 6.6, h: 774, F: 2300 }]);
/** Où l'écran orange se referme : la lanterne du phare. */
export const LANTERNE = (() => { const q = projette(camFin(1100), PX, PH, PZ); return { x: q.x, y: q.y }; })();

/** Le soir, une seule lumière : le phare. Son faisceau passe sur nous, et c’est le matin. */
export const Fin: React.FC = () => {
  const f = useF(), T = f / 30, cam = camFin(f), nait = p(f, 1087, 10, E.doux), feuD = 1 - p(f, 1098, 20, E.doux);
  const vers = Math.PI + Math.atan2(PX - cam.x, PZ - cam.z), eclat = Math.exp(-Math.pow((f - PASSE) / 7, 2)), jour = p(f, PASSE - 5, 30, E.doux);
  const feux: Feu[] = [{ x: PX, y: PH, z: PZ, i: nait * (1 - jour) * (2.4 + 3.5 * feuD + 3 * eclat) * (1 + 0.05 * Math.sin(T * 3)), c: ORANGE, r: 0.4 }];
  const phare = { x: PX, y: PH, z: PZ, a: vers + (PASSE - f) * 0.037, i: 0.8 * p(f, 1100, 14, E.doux) * (1 - p(f, PASSE + 2, 16, E.doux)), ouvre: 0.03 };
  const tuile = p(f, 1179, 18, E.arrivee), bouton = p(f, 1200, 16), pos = projette(cam, PX, PH, PZ);
  const entre = (t: number, dy = 40): React.CSSProperties => ({ opacity: Math.min(1, t * 1.8), transform: `translateY(${(1 - t) * dy}px)`, filter: t < 0.9 ? `blur(${(1 - t) * 9}px)` : undefined });
  return <AbsoluteFill style={{ overflow: "hidden", background: "#f0c9b2" }}>
    <Mer t={T + 2} cam={cam} feux={feux} phare={phare.i > 0.002 ? phare : undefined} nuit={0.26 * (1 - jour)} jour={jour} vagues={0.75} />
    {feuD > 0 && f > 1086 ? <div style={{ position: "absolute", inset: 0, opacity: feuD * p(f, 1086, 8, E.doux), background: `radial-gradient(circle at ${pos.x}px ${pos.y}px, rgba(255,214,164,.85) 0, rgba(255,190,136,.34) 170px, rgba(255,180,120,0) 640px)` }} /> : null}
    <Tour cam={cam} x={PX} z={PZ} H={PH} jour={jour} eclat={Math.max(eclat, 0.45 * feuD)} lampe={1 - 0.75 * jour} />
    <Titre lignes={[["Vous dirigez."], ["Omega veille."]]} de={[1096, 1115]} a={1167} taille={156} couleur={ENCRE} style={{ left: 132, top: 196 }} />
    {tuile > 0 ? <div style={{ position: "absolute", left: 132, top: 150, transformOrigin: "50% 50%", ...entre(tuile), transform: `scale(${mix(0.6, 1, tuile)})` }}><Tuile taille={138} eclat={0.4} /></div> : null}
    <Titre lignes={[["Une heure, offerte."]]} de={1182} taille={132} couleur={ENCRE} style={{ left: 128, top: 344 }} />
    {f > 1199 ? <div style={{ position: "absolute", left: 132, top: 536, display: "flex", alignItems: "center", gap: 44, fontFamily: GEIST, ...entre(bouton) }}>
      <div style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", height: 116, borderRadius: 58, padding: "0 19px 0 50px", gap: 34, color: "#fff", background: "linear-gradient(180deg,#ff8a48,#ec6420)", boxShadow: "inset 0 2px 0 rgba(255,255,255,.4), 0 4px 10px rgba(120,50,14,.22), 0 34px 54px -20px rgba(150,66,24,.6)" }}><span style={{ fontSize: 46, fontWeight: 600, letterSpacing: "-0.035em" }}>Réserver un appel</span><span style={{ width: 78, height: 78, borderRadius: 39, background: "#fff", display: "grid", placeItems: "center" }}><ArrowRight size={38} color="#e85f1b" strokeWidth={2.6} /></span><Reflet de={1222} duree={20} force={0.4} /></div>
      <span style={{ fontSize: 46, fontWeight: 600, letterSpacing: "-0.035em", color: ENCRE }}>omegaai.fr</span></div> : null}
  </AbsoluteFill>;
};
