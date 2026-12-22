import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { Mots } from "../../kit/Mots";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, INTER, melange, mix } from "../../kit/theme";
import { CASE } from "./Cartes6";
import { camera, CH, CW } from "./fil";
import { camOuverture, REUNION } from "./Ouverture";
import { Flou, im, q, Souris, useT } from "./outils";

/** LE CENTRE : la question, la tuile qui se pose à l'horizon, l'étiquette ERX qui devient le « oui », puis le bouton du devis. */
export const IMPACT = 12.99, OUI = 14.95, CARTE_NAIT = 16.35, CLIC = 17.32;
const A = "#ec1846";
type R = { x: number; y: number; w: number; h: number };
const rect = (a: R, b: R, u: number): R => ({ x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), w: mix(a.w, b.w, u), h: mix(a.h, b.h, u) });
const ERX: R = { x: 1402, y: 506, w: 236, h: 124 }, PILULE: R = { x: 1345, y: 540, w: 318, h: 186 };
/** Le bouton est posé sur le devis : sa place à l'écran suit la caméra. */
const bouton = (t: number, h: number): R => { const v = camera(t); return { x: 960 + (CASE.x + CASE.w / 2 - v.x) * v.s, y: 540 + (CASE.y + CASE.h / 2 - v.y) * v.s, w: CASE.w * v.s, h: h * v.s }; };
/** La carte grandit depuis la pilule jusqu'à ses propres bords (jamais au-delà : son ombre serait coupée net). */
const cadre = (t: number) => { const u = q(t, CARTE_NAIT, CARTE_NAIT + 0.5, E.milieu); if (u >= 1) return undefined; const v = camera(t), k = v.s; return { ...rect(PILULE, { x: 960 + (CW / 2 - v.x) * k, y: 540 + (CH / 2 - v.y) * k, w: CW * k, h: CH * k }, u), r: mix(93, 34 * k, u), k, u }; };
export const decoupe = (t: number) => { const g = cadre(t); if (!g) return undefined; const l = g.x - g.w / 2, h = g.y - g.h / 2; return `inset(${h}px ${1920 - l - g.w}px ${1080 - h - g.h}px ${l}px round ${g.r}px)`; };
/** Son ombre pendant l'ouverture, hors du masque ; ensuite celle de la carte prend le relais, identique. */
export const OmbreCarte: React.FC = () => { const t = useT(), g = t >= CARTE_NAIT ? cadre(t) : undefined; if (!g) return null; const k = g.k; return <div style={{ position: "absolute", left: g.x - g.w / 2, top: g.y - g.h / 2, width: g.w, height: g.h, borderRadius: g.r, opacity: Math.min(1, g.u * 2.2), background: "#fff", boxShadow: `0 0 0 ${k}px rgba(28,36,48,.06), 0 ${2 * k}px ${4 * k}px rgba(28,36,48,.05), 0 ${18 * k}px ${34 * k}px ${-14 * k}px rgba(28,44,48,.16), 0 ${60 * k}px ${100 * k}px ${-36 * k}px rgba(28,44,48,.34)` }} />; };

/** La pièce qui manque. La vallée se referme autour d'un carré de papier ; la tuile vient de devant nous, freine, et s'y enfonce au ras du paysage. */
const T = 210, RAYON = 0.225, VIENT = IMPACT - 0.86, GLISSE = Easing.bezier(0.2, 0.62, 0.22, 1);
const vol = (t: number) => { const u = q(t, VIENT, IMPACT - 0.1, GLISSE), pose = q(t, IMPACT - 0.2, IMPACT, E.milieu), leve = q(t, 13.24, 13.6, E.doux), l = 1 - u, h = Math.max(1 - pose, leve); return { x: 420 * l, y: 860 * l - 10 * leve * (1 - q(t, 13.6, 13.96, E.doux)), r: 13 * l, s: 1 + 1.15 * l + 0.05 * (1 - pose) + 0.03 * leve * (1 - q(t, 13.6, 13.96, E.doux)), h, l }; };
const Manque: React.FC = () => {
  const t = useT(), v = camOuverture(Math.min(t, REUNION[1])), s = v.s, w = T * s, k = q(t, REUNION[1] - 0.14, REUNION[1] + 0.25, E.doux);
  return <div style={{ position: "absolute", left: 960 + (0 - v.x) * s - w / 2, top: 540 + (-34 - v.y) * s - w / 2, width: w, height: w, borderRadius: w * RAYON, background: "#f6f6f8", boxShadow: `inset 0 ${16 * k}px ${26 * k}px -6px rgba(24,40,44,${0.5 * k}), inset ${7 * k}px 0 ${16 * k}px -8px rgba(24,40,44,${0.3 * k}), inset 0 0 0 1px rgba(24,40,44,${0.08 * k}), 0 1.5px 0 rgba(255,255,255,${0.5 * k})` }} />;
};

export const Centre: React.FC = () => {
  const t = useT(); if (t < 10.8 || t > 18) return null;
  const o = vol(t), av = vol(t - 1 / 120), ap = vol(t + 1 / 120), vit = (k: 0 | 1) => Math.abs(k ? ap.y - av.y : ap.x - av.x) * 0.2, g = q(t, 13.32, 13.96, E.milieu), sort = q(t, OUI - 0.05, OUI + 0.2, E.doux), tx = mix(960, 512, g), ty = 506;
  const nom = q(t, 13.7, 14.12), erx = q(t, 14.02, 14.42), m = q(t, OUI, OUI + 0.55, E.milieu), mots = q(t, OUI + 0.42, OUI + 0.95), part = q(t, CARTE_NAIT - 0.12, CARTE_NAIT + 0.14, E.doux), b = q(t, CARTE_NAIT, CARTE_NAIT + 0.55, E.milieu), ouvre = q(t, CLIC + 0.1, CLIC + 0.42, E.recul), appui = q(t, CLIC - 0.08, CLIC, E.jet) - q(t, CLIC + 0.05, CLIC + 0.17, E.jet);
  const p = b <= 0 ? rect(ERX, PILULE, m) : rect(PILULE, bouton(t, mix(92, CASE.h, ouvre)), b), rayon = b <= 0 ? p.h / 2 : mix(p.h / 2, 22 * camera(t).s, b), k = 1 - 0.045 * appui, blanc = q(t, CLIC + 0.32, CLIC + 0.4, E.doux), pale = q(t, CLIC + 0.1, CLIC + 0.3, E.doux);
  return (<AbsoluteFill style={{ fontFamily: INTER }}>
    {t < 13.7 ? <div style={{ position: "absolute", left: 0, right: 0, top: 128 }}><Mots morceaux={["Et si tout tenait au même endroit ?"]} de={im(11.26)} a={im(13.08)} mode="mot" cadence={2.9} taille={98} sortie="vague" /></div> : null}
    {t > 11 && t < IMPACT + 0.12 ? <Manque /> : null}
    {t > VIENT && sort < 1 ? <div style={{ opacity: 1 - sort, filter: sort > 0 ? `blur(${sort * 16}px)` : undefined, transform: `translateY(${-sort * 26}px)` }}>
      <Flou sx={vit(0)} sy={vit(1)} style={{ position: "absolute", left: tx - T / 2 + o.x, top: ty - T / 2 + o.y }}><div style={{ transform: `rotate(${o.r}deg) scale(${o.s})` }}><Tuile taille={T} eclat={0.7} style={{ boxShadow: `inset 0 2.5px 0 rgba(255,255,255,.35), inset 0 -5px 0 rgba(90,0,10,.2), 0 ${5 * o.h}px 0 #b50d06, 0 ${26 * o.h + 110 * o.l}px ${34 * o.h + 90 * o.l}px -${10 * o.h}px rgba(30,34,20,${0.55 * o.h})` }} /></div></Flou>
      {nom > 0 ? <div style={{ position: "absolute", left: tx + T / 2, top: ty - 120, height: 250, width: 900, overflow: "hidden" }}><div style={{ marginLeft: 40, fontSize: 196, lineHeight: "232px", fontWeight: 600, letterSpacing: "-0.055em", color: C.encre, opacity: Math.min(1, nom * 1.7), filter: nom < 0.98 ? `blur(${(1 - nom) * 14}px)` : undefined, transform: `translateX(${(1 - nom) * -130}px)` }}>Omega</div></div> : null}
    </div> : null}
    {mots > 0 && part < 1 ? <div style={{ opacity: 1 - part, filter: part > 0 ? `blur(${part * 14}px)` : undefined, fontSize: 150, lineHeight: "186px", fontWeight: 600, letterSpacing: "-0.05em", color: C.encre, whiteSpace: "nowrap" }}>
      <div style={{ position: "absolute", right: 1920 - PILULE.x + PILULE.w / 2 + 40, top: PILULE.y - 100, overflow: "hidden", padding: "0 0 20px 40px" }}><div style={{ opacity: Math.min(1, mots * 1.6), filter: mots < 0.98 ? `blur(${(1 - mots) * 12}px)` : undefined, transform: `translateX(${(1 - mots) * 120 - part * 60}px)` }}>Un client dit</div></div>
      <div style={{ position: "absolute", left: PILULE.x + PILULE.w / 2 + 1, top: PILULE.y - 96, opacity: Math.min(1, mots * 1.6), transform: `translateX(${(1 - mots) * -40 + part * 60}px)` }}>.</div>
    </div> : null}
    {erx > 0 && blanc < 1 ? <div style={{ position: "absolute", left: p.x - p.w / 2, top: p.y - p.h / 2, width: p.w, height: p.h, borderRadius: rayon, overflow: "hidden", opacity: Math.min(1, erx * 1.8) * (1 - blanc), transform: `scale(${mix(0.72, 1, erx) * k})`, background: `linear-gradient(${alpha("#fafafb", pale)},${alpha("#fafafb", pale)}), linear-gradient(180deg,${melange(A, "#ffffff", 0.12)},${melange(A, "#dc1230", b)})`, boxShadow: `inset 0 2px 0 rgba(255,255,255,.34), 0 ${mix(12, 26, m)}px ${mix(24, 48, m)}px -14px ${alpha("#a00d2c", 0.55 * (1 - pale))}`, color: "#fff", fontWeight: 600 }}>
      {[["ERX", 84, 1 - q(t, OUI + 0.05, OUI + 0.3, E.doux), -46], ["oui", 126, q(t, OUI + 0.16, OUI + 0.5) * (1 - q(t, CARTE_NAIT - 0.02, CARTE_NAIT + 0.12, E.doux)), t < CARTE_NAIT ? 50 : -30], ["Accepter le devis", 27 * camera(t).s, q(t, CARTE_NAIT + 0.16, CARTE_NAIT + 0.54) * (1 - q(t, CLIC + 0.08, CLIC + 0.2, E.doux)), 30]].map(([s, f, o, y]) => Number(o) > 0.01 ? <span key={String(s)} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: Number(f), letterSpacing: s === "ERX" ? "-0.02em" : "-0.045em", lineHeight: 1, paddingBottom: s === "oui" ? 14 : 0, boxSizing: "border-box", opacity: Number(o), whiteSpace: "nowrap", transform: `translateY(${(1 - Number(o)) * Number(y)}px)`, filter: Number(o) < 0.97 ? `blur(${(1 - Number(o)) * 7}px)` : undefined }}>{s}</span> : null)}
    </div> : null}
    <Souris cles={[[16.62, 1700, 1040], [17.16, 1430, 566], [17.6, 1432, 569]]} clics={[CLIC]} a={17.45} main taille={74} />
  </AbsoluteFill>);
};
