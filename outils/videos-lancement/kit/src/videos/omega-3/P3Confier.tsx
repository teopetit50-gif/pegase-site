import React from "react";
import { AbsoluteFill } from "remotion";
import { alpha, E, INTER, melange, mix } from "../../kit/theme";
import { boite, borne, flouV, lin, Ligne, mesurer, monte, piste, q, useT } from "./base";
import { cadre, H_PILULE, phrase, T_PHRASE } from "./cadre";
import { Decor } from "./Decor";
import { ENCRE, Lisere, OMBRE_CARTE, ROUGE, Tuile3 } from "./objets";

const MOT = "Les heures en plus.", GROS = 130, B1 = 482, B2 = 620;

/** 7,36–8,85 s : le trait de saisie s'ouvre en image, le mot se tape derrière une barre de lumière, puis tout blanchit et l'image se referme en pilule. */
export const ImageHeures: React.FC = () => {
  const t = useT(), b = cadre(t), w = b[2] - b[0], h = b[3] - b[1], g = phrase();
  const halo = q(t, 7.38, 7.44, lin) * (1 - q(t, 7.6, 7.74, E.doux)), lave = q(t, 8.22, 8.42, E.doux), blanc = q(t, 8.38, 8.44, lin), bout = q(t, 7.45, 7.52, E.doux), onde = piste(t, [[8.19, 0], [8.233, 190], [8.267, 400], [8.3, 620], [8.333, 830], [8.367, 1050], [8.4, 1320], [8.433, 1700]])[0];
  // le texte : de sa place dans l'image à sa place dans la pilule
  const fin = g.x1 + g.a + g.e + 52, p = (k: number, j: number) => [398 + (fin - 398) * k, 852 + (475 - 852) * k, GROS + (66 - GROS) * j];
  const [tx0, ty, ts] = piste(t, [[8.35, ...p(0, 0)], [8.4, ...p(0.01, 0.02)], [8.433, ...p(0.12, 0.1)], [8.467, ...p(0.32, 0.26)], [8.5, ...p(0.52, 0.45)], [8.533, ...p(0.69, 0.6)], [8.567, ...p(0.815, 0.735)], [8.6, ...p(0.9, 0.845)], [8.65, ...p(0.965, 0.94)], [8.7, ...p(0.99, 0.985)], [8.8, ...p(1, 1)]]);
  const lg = mesurer(MOT, { taille: GROS, graisse: 700, chasse: -0.035, police: INTER }), k = ts / GROS, l = lg, tx = Math.min(tx0, b[2] - 46 - lg.w * k), av = q(t, 7.68, 8.02, E.doux), barre = mix(-26, l.w + 34, av), eteint = 1 - q(t, 8.0, 8.12, lin);
  const suite = 280 * q(t, 7.92, 8.1, E.doux);
  return (<>
    {halo > 0 ? <div style={{ ...boite(b), opacity: halo, boxShadow: "0 0 10px 5px rgba(255,150,60,.75), 0 0 34px 12px rgba(255,112,44,.4)" }} /> : null}
    <div style={{ ...boite(b), overflow: "hidden", background: "#fff", boxShadow: `${OMBRE_CARTE}` }}>
      {blanc < 1 ? (
        <div style={{ position: "absolute", left: w / 2 - 640, top: h / 2 - 396, width: 1280, height: 792, transform: `scale(${Math.max(1, w / 1280, h / 792) * (t < 7.8 ? mix(1.12, 1, q(t, 7.4, 7.9)) : 1)})`, opacity: 1 - blanc, filter: lave > 0 ? `saturate(${1 - lave * 0.8}) brightness(${1 + lave * 0.18})` : undefined }}>
          <Decor vue="serre" w={1280} h={792} s={1.01 + 0.022 * (t - 7.4)} dx={mix(8, -6, (t - 7.4) / 1)} halo={0} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(8,4,2,0) 45%,rgba(8,4,2,.42) 78%,rgba(8,4,2,.66) 100%)", opacity: 1 }} />
        </div>) : null}
      {bout < 1 ? <AbsoluteFill style={{ background: "linear-gradient(180deg,#ff8a4a,#ff5a2a)", opacity: 1 - bout }} /> : null}
      {onde > 0 && blanc < 1 ? <AbsoluteFill style={{ background: `radial-gradient(${onde * 1.12}px ${onde}px at 46% 101%, #fff 0%, #fff 68%, rgba(255,255,255,.5) 84%, rgba(255,255,255,0) 100%)` }} /> : null}
    </div>
    {t > 7.66 ? (
      <div style={{ position: "absolute", left: tx, top: ty, width: 0, height: 0, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        <Ligne x={0} base={0} texte={MOT} taille={GROS} graisse={700} chasse={-0.035} masque={false} lettre={(i) => {
          const d = barre + suite - l.x[i] - 20; if (d <= 0) return { o: 0 };
          const n = borne(d / 230), xi = 398 + l.x[i] + 34 - (330 + 580), av2 = borne((onde * 0.92 - Math.abs(xi)) / 110 + 0.1), c = onde > 0 ? melange("#ffffff", ENCRE, onde >= 1000 ? 1 : av2) : melange("#ffb98f", "#ffffff", n); return { o: borne(d / 60), r: (1 - n) * 7, c };
        }} ombre={onde <= 0 ? "0 2px 26px rgba(0,0,0,.3)" : undefined} />
        {eteint > 0 ? <div style={{ position: "absolute", left: barre, top: -GROS * 0.84, width: 9, height: GROS * 1.06, borderRadius: 6, background: "#fff4ea", opacity: eteint, boxShadow: "0 0 14px 5px rgba(255,150,90,.95), 0 0 60px 22px rgba(255,120,60,.5)" }} /> : null}
      </div>) : null}
  </>);
};

/** 8,7–11,35 s : la phrase se pose autour de la pilule ; dans la pilule, le mot roule lettre à lettre et devient Omega. */
export const Phrase: React.FC = () => {
  const t = useT(), g = phrase(), b = cadre(t), S = { taille: T_PHRASE, graisse: 600, chasse: -0.05 }, y0 = B1 - T_PHRASE * 0.364 - H_PILULE / 2;
  const x = t < 10.9 ? b[0] - g.e - g.a : g.x2, z = 1 + 0.0062 * (t - 8.7), part1 = q(t, 11.05, 11.22, E.doux), part2 = q(t, 11.26, 11.5, E.doux), rose = 0.36 * q(t, 9.32, 9.5, E.doux) * (1 - q(t, 9.7, 10.2, E.doux)), rose2 = q(t, 11.1, 11.35, E.doux) * (1 - q(t, 11.5, 11.8, E.doux));
  const ic = 72, pop = q(t, 9.28, 9.46), batt = 1 + 0.1 * Math.sin(Math.PI * borne((t - 10.68) / 0.22)), sm = { taille: 66, graisse: 700, chasse: -0.035, police: INTER }, so = { taille: 74, graisse: 600, chasse: -0.05, police: INTER }, o0 = mesurer("Omega", so).w;
  const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, sort = q(t, 11.01, 11.19, E.sortie);
  const gauche = t < 11 ? (g.p2 - (ic + 22 + o0)) / 2 : (b[2] - b[0]) / 2 - (ic + 22 + o0) / 2, morph = t >= 11.0, dec = morph ? 0 : 1;
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: "960px 520px", transform: dec ? `scale(${z})` : `scale(${mix(1 + 0.0062 * 2.3, 1, q(t, 11, 11.12, lin))})` }}>
      {part1 < 1 ? <Ligne x={x} base={B1} texte="Alors nous avons confié à" {...S} lettre={t < 9.4 ? monte(t, 8.75, T_PHRASE, { pas: 0.062 }) : part1 > 0 ? () => ({ o: 1 - part1 }) : undefined} masque={part1 > 0 ? false : 0.3} /> : null}
      {t > 9.5 && part2 < 1 ? <Ligne x={960} ancre="c" base={B2} texte="le travail qui revient." {...S} lettre={part2 > 0 ? () => ({ o: 1 - part2 }) : monte(t, 9.57, T_PHRASE, { pas: 0.08 })} masque={part2 > 0 ? false : 0.3} /> : null}
      {rose > 0 ? <div style={{ position: "absolute", left: cx - 520, top: cy - 300, width: 1040, height: 600, background: `radial-gradient(closest-side,${alpha(ROUGE, 0.2)},${alpha(ROUGE, 0.07)} 55%,${alpha(ROUGE, 0)})`, opacity: rose }} /> : null}
      {t >= 11.2 ? null : <div style={{ ...boite(b), background: "#fff", boxShadow: `0 22px 50px rgba(46,40,34,.1), 0 4px 12px rgba(46,40,34,.05), 0 22px 60px ${alpha(ROUGE, 0.05 + 0.1 * q(t, 9.3, 9.6))}, 0 0 150px 30px ${alpha(ROUGE, 0.07 * rose2)}` }} />}
      <div style={{ ...boite(b), overflow: "hidden" }}>
        {t < 9.7 && t >= 8.8 ? <div style={{ position: "absolute", left: 52, top: 0 }}><Ligne x={0} base={B1 - y0 - 7} texte={MOT} taille={66} graisse={700} chasse={-0.035} masque={false} lettre={t < 9.24 ? undefined : (i) => { const v = q(t, 9.24 + i * 0.0095, 9.24 + i * 0.0095 + 0.075, E.doux); return { y: -v * 46, v: v * 3, o: 1 - v }; }} /></div> : null}
        {t >= 9.28 ? (
          <div style={{ position: "absolute", left: gauche, top: H_PILULE / 2 - ic / 2, opacity: borne(pop * 2) * (1 - sort), transform: `translateY(${-sort * 70}px)`, filter: flouV(sort * 10) }}>
            <div style={{ transform: `scale(${mix(0.3, 1, pop) * batt}) rotate(${(1 - pop) * -40}deg)` }}><Tuile3 c={ic} halo={0.8} /></div>
          </div>) : null}
        {t >= 9.33 ? <Ligne x={gauche + ic + 22} base={H_PILULE / 2 + 27} texte="Omega" taille={74} graisse={600} chasse={-0.05} couleur={ROUGE} masque={false} style={sort > 0 ? { transform: `translateY(${-sort * 90}px)`, filter: flouV(sort * 11), opacity: 1 - sort } : undefined} lettre={t < 9.75 ? (i) => { const d = 9.34 + i * 0.027, v = q(t, d, d + 0.15); return t < d ? { o: 0 } : { y: (1 - v) * 84, v: (1 - v) * 5, c: melange("#f59aa5", ROUGE, v) }; } : undefined} /> : null}
      </div>
      <Lisere b={b} u={q(t, 10.76, 11.0, E.doux)} o={1 - q(t, 11.02, 11.14, lin)} epais={2.5} />
    </div>
  );
};
