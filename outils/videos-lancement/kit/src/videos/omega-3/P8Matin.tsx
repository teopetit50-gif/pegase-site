import React from "react";
import { AbsoluteFill } from "remotion";
import { E, INTER, mix } from "../../kit/theme";
import { boite, borne, lin, Ligne, mesurer, monte, piste, q, useT } from "./base";
import { cadre, coulee } from "./cadre";
import { Decor } from "./Decor";
import { OMBRE_CARTE } from "./objets";

const P = "Arrivez. Validez. Avancez.", MOTS = ["Arrivez.", "Validez.", "Avancez."], DEB = [26.93, 27.595, 28.235];
/** Le filet de lumière qui précède chaque mot : sa tête file à droite, sa queue la rattrape. */
const Filet: React.FC<{ x: number; l: number; t0: number; long?: boolean }> = ({ x, l, t0, long }) => {
  const t = useT(), a = q(t, t0, t0 + (long ? 0.45 : 0.28)), z = q(t, t0 + (long ? 0.1 : 0.13), t0 + (long ? 0.4 : 0.36), E.doux), g = a * l + 8; if (t < t0 || z >= 1) return null;
  const d = Math.min(g - 10, z * l - 12);
  return <div style={{ position: "absolute", left: x + d, top: 734, width: g - d, height: 3.5, borderRadius: 4, background: "linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.55) 45%,#fff)", boxShadow: "0 0 10px 1px rgba(255,244,228,.35)", opacity: 1 - q(t, t0 + (long ? 0.34 : 0.3), t0 + (long ? 0.4 : 0.36), lin) }}><div style={{ position: "absolute", right: -1, top: -1.5, width: 14, height: 6, borderRadius: 4, background: "#fff", boxShadow: "0 0 10px 3px rgba(255,250,240,.6)", opacity: 1 - z }} /></div>;
};
/** 25,95–29,6 s : du noir sort le même bureau, au matin. Trois mots, un filet de lumière sous chacun, puis deux bandes rouges referment l'image. */
export const Matin: React.FC = () => {
  const t = useT(), b = cadre(t), w = b[2] - b[0], h = b[3] - b[1], ent = q(t, 25.88, 26.24, E.doux), T = 106, S = { taille: T, graisse: 700, chasse: -0.045, police: INTER }, tot = mesurer(P, S), bas = coulee(t);
  let k = 0; const pos = MOTS.map((m) => { const x = tot.x[k]; k += m.length + 1; return [x, mesurer(m, S).w]; });
  const bandes = piste(t, [[29.47, 0], [29.483, 0.05], [29.517, 0.2], [29.55, 0.5], [29.583, 0.9], [29.605, 1]])[0], im = t < 29.13 ? Math.max(w / 1280, h / 792) : mix(1, 1.22, q(t, 29.2, 29.56, E.doux)), vise = q(t, 29.13, 29.5, E.doux);
  return (
    <div style={{ ...boite(b), overflow: "hidden", background: "#08080a", boxShadow: t > 26.1 ? OMBRE_CARTE : undefined, clipPath: t < 26.12 ? `inset(0 0 ${Math.max(0, b[3] - bas + 22)}px 0 round ${b[4]}px ${b[4]}px 0 0)` : undefined }}>
      <div style={{ position: "absolute", left: w / 2 - 640, top: h / 2 - 396, width: 1280, height: 792, transform: `translate(${22 * vise}px,${-44 * vise}px) scale(${im})`, opacity: ent }}>
        <Decor vue="matin" w={1280} h={792} s={mix(1.06, 1, q(t, 25.95, 26.7)) + 0.012 * (t - 26)} dx={mix(9, -9, (t - 26) / 3.4)} grain={0.85} />
        {ent < 1 ? <AbsoluteFill style={{ background: "linear-gradient(90deg,#08080a 0%,rgba(8,8,10,0) 34%,rgba(8,8,10,0) 66%,#08080a 100%)", opacity: 1 - q(t, 26.05, 26.3, E.doux) }} /> : null}
        <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(10,7,6,0) 48%,rgba(10,7,6,.34) 76%,rgba(10,7,6,.6) 100%)" }} />
      </div>
      <div style={{ position: "absolute", left: w / 2 - 630, top: h / 2 - 390, width: 1260, height: 780 }}>
        <Ligne x={73} base={694} texte={P} {...S} couleur="#fff" lettre={t > 29.08 ? (i) => { const v = borne((t - 29.09 - i * 0.0032) / 0.165) ** 2; return { y: v * 230, v: Math.min(12, v * 22) }; } : monte(t, DEB, T, { lettre: 0.021, duree: 0.3 })} masque={t > 29.08 ? false : 0.38} ombre="0 2px 26px rgba(0,0,0,.32)" />
        {pos.map(([x, l], i) => <Filet key={i} x={73 + x} l={l} t0={DEB[i] - 0.045} />)}
        <Filet x={73} l={tot.w} t0={28.813} long />
      </div>
      {bandes > 0 ? <><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: `${bandes * 50.500}%`, background: "#ff3414" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${bandes * 50.500}%`, background: "#fd2a04" }} /></> : null}
    </div>
  );
};
