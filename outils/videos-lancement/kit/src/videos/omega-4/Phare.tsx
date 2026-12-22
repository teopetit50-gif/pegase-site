import React from "react";
import { Img, staticFile } from "remotion";
import { Cam, projette } from "./Mer";

/** Cadre des deux rendus de decor/phare4.py : 30 m de large, de -1,5 m à 21 m, lanterne à 15,5 m. */
const CADRE = { l: 30, haut: 21, h: 22.5, H: 15.5 };
/** Le phare, modelé puis éclairé au soir et au matin (mêmes volumes) : on passe de l'un à l'autre sans que rien ne bouge. H = hauteur de la lanterne (m). Son reflet est couché sur l'eau. La lumière, elle, vient du nuanceur (feu + faisceau). */
export const Tour: React.FC<{ cam: Cam; x: number; z: number; H?: number; o?: number; jour?: number; lampe?: number; /** le faisceau passe sur nous, 0..1 : la lumière déborde autour de la lampe, la tour reste pleine */ eclat?: number }> = ({ cam, x, z, H = CADRE.H, o = 1, jour = 0, lampe = 1, eclat = 0 }) => {
  if (o < 0.01) return null; const q = projette(cam, x, 0, z), l = projette(cam, x, H, z), k = (H / CADRE.H) * q.e, w = CADRE.l * k, h = CADRE.h * k, ligne = CADRE.haut * k, R = (2.6 + 5.2 * eclat) * k, vues = (["soir", "jour"] as const).map((n) => <Img key={n} src={staticFile(`decor/mer4-phare-${n}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, opacity: n === "jour" ? jour : jour >= 1 ? 0 : 1 }} />);
  return <div style={{ position: "absolute", inset: 0, opacity: o }}>
    <div style={{ position: "absolute", left: q.x - w / 2, top: q.y - ligne, width: w, height: h, transform: "scaleY(-0.7)", transformOrigin: `50% ${ligne}px`, opacity: 0.5, filter: `blur(${0.13 * k}px)`, maskImage: "linear-gradient(0deg, #000 0%, #000 12%, rgba(0,0,0,.45) 40%, transparent 88%)" }}>{vues}</div>
    <div style={{ position: "absolute", left: q.x - w / 2, top: q.y - ligne, width: w, height: h }}>{vues}</div>
    {lampe * (1 - jour) > 0.01 ? <div style={{ position: "absolute", left: l.x - R, top: l.y - R, width: 2 * R, height: 2 * R, opacity: lampe * (1 - jour), background: "radial-gradient(circle, rgba(255,246,224,.95) 0, rgba(255,226,176,.55) 16%, rgba(255,206,150,.18) 42%, transparent 70%)" }} /> : null}
  </div>;
};
