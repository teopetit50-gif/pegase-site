import React from "react";
import { AbsoluteFill } from "remotion";
import { BOITES, centre, Fenetre, Morceau, surScene } from "../../kit/omega";
import { arrive, borne, Clair, Curseur, Depart, ENCRE, Rond } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Appel, Promesse } from "../film/final";
import { M, PlanI, Recul, RETARD, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { clic, Deux, Dit, entre, fuit, glisse, Horloge, main, monte, useT, vient, voyage } from "../travail/base";
import { ALPES, haut, Liste, MAISON, QUAIS } from "./liste";

/**
 * FILM 10, « DU TRAVAIL EN MOINS ». Une horloge, `t`, en images à 30 i/s depuis le début.
 * Le fil : une cliente à voir, et cinq lignes de gestion qui la font passer en dernier. Omega fait les cinq lignes ; elle remonte en premier.
 */
export const M10 = { lundi: 0, liste: 40, abord: 112, partout: 212, attend: 308, omega: 366, fiche: 432, trois: 690, reste: 772, rdv: 868, plus: 1038, logo: 1096, appel: 1190, fin: 1260 };
const F = M10;
export const IMAGES = F.fin;
const TROIS = { s: 0.7, dx: 402, cy: 389 };
/** Un titre au centre, au-dessus de ce qu'il explique. */
const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number; t?: number; y?: number }> = ({ de, a, mots, cle, q = 0, t: c = 46, y = 80 }) => { const t = useI(), s = borne((t - a) / 5); return t < de - 1 || t > a + 5 ? null : <div style={{ position: "absolute", left: 0, width: 1280, top: y - c, height: 2 * c, display: "flex", alignItems: "center", justifyContent: "center", gap: c * 0.27, fontSize: c, ...TITRE, color: "#111214", opacity: 1 - s, transform: `translateY(${-c * 0.4 * s * s}px)` }}><span style={{ display: "flex", gap: c * 0.2 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={c * 0.42}>{m}</M>)}</span>{cle && <Cle de={de + q} t={c}>{cle}</Cle>}</div>; };

/* ── Lundi matin. La cliente est seule sur la liste ; cinq lignes la poussent en bas ; et c'est pareil dans les trois sociétés ── */
const AJOUTS = [0, 13, 25, 36, 46].map((d) => F.abord + 4 + d);
const Probleme: React.FC = () => {
  const t = useI(); if (t >= F.attend) return null;
  const p = glisse(t, F.liste), q = glisse(t, F.partout), n = (k: number) => arrive(t, AJOUTS[k], 12), k0 = 72 / 26;
  /* le mot « Lundi matin » reste le même : la caméra recule, et il devient le titre de la feuille */
  const s0 = k0 * Math.pow(1 / k0, p), h0 = haut(0), r = (s0 - k0) / (1 - k0), mx = 640 + 1.5 * p, my = 360;
  const tx = mx + (690 + 30 + 69 - mx) * r, ty = my + (360 - h0 / 2 + 29 - my) * r, cx1 = tx + (270 - 99) * s0, cy1 = ty + (h0 / 2 - 29) * s0;
  const s = s0 * Math.pow(TROIS.s, q), qr = (s - 1) / (TROIS.s - 1), cx = q > 0 ? 960 - 320 * qr : cx1, cy = q > 0 ? 360 + (TROIS.cy - 360) * qr : cy1;
  const cote = (sens: number) => cx + sens * (TROIS.dx * (s / TROIS.s) + (sens < 0 ? 800 : 620) * (1 - glisse(t, F.partout + 2)));
  return <PlanI de={0} a={F.attend}><Recul s={fuit(t, F.attend)}>
    <Liste f={MAISON} cx={cx} cy={cy} s={s} titre={borne((t - 14) / 0.5)} corps={borne((p - 0.3) / 0.4)} ouvre={n} vu={(k) => borne((t - AJOUTS[k] - 2.5) / 4)} />
    {q > 0 && <><Liste f={ALPES} cx={cote(-1)} cy={cy} s={s} /><Liste f={QUAIS} cx={cote(1)} cy={cy} s={s} /></>}
    {t < 15 && <div style={{ position: "absolute", left: 0, width: 1280, top: 300, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 72 * 0.235, fontSize: 72, fontWeight: 600, letterSpacing: "-.04em", color: ENCRE }}><M de={0.6} dy={30}>Lundi</M><M de={4.4} dy={30}>matin</M></div>}
    <Deux de={F.liste + 12} a={F.abord - 4} x={84} y={290} t={62} un="Vous devez voir" deux="une cliente." retard={7} />
    <Deux de={F.abord + 4} a={F.partout - 1} x={84} y={290} t={62} un="Mais d’abord," deux="il y a tout ça." retard={12} />
    <Haut de={F.partout + 14} a={F.attend + 20} mots={[["Et", 0], ["c’est", 2.6], ["pareil", 5.6], ["dans", 9]]} cle="chaque société." q={15} />
  </Recul></PlanI>;
};

/* ── Omega s'en occupe. ── */
const Occupe: React.FC = () => { const t = useI(), A = F.omega, p = glisse(t, A + 13); return <PlanI de={A} a={F.fiche}><Recul s={(1 + 0.9 * entre(t, A)) * fuit(t, F.fiche)}>
  <div style={{ position: "absolute", left: "50%", top: 360, display: "flex", alignItems: "center", gap: 22, transform: `translate(-50%,-50%) translateX(calc((50% - 44px) * ${1 - p}))` }}><Rond r={44} signe="#fff" style={{ opacity: borne((t - A + 0.6) / 2.4) }} />
    <span style={{ display: "flex", alignItems: "center", gap: 21, fontSize: 74, ...TITRE, fontWeight: 600, letterSpacing: "-.045em" }}><M de={A + 21} dy={30}>Omega</M><Cle de={A + 28} t={72}>s’en occupe.</Cle></span></div></Recul></PlanI>; };

/* ── Dans la fiche de la cliente, chaque ligne se fait ; au même moment, elle se barre sur la liste. Puis les autres sociétés suivent ── */
const LOIN = { s: 0.86, x: 113, y: 18.5 }, S2 = 88 / BOITES["fiche-a1"].h, PRES = { s: S2, x: 668 - BOITES["fiche-a1"].x * S2, y: 47 - BOITES["fiche-a1"].y * S2 };
const ZOOM = F.fiche + 54, FAIT = [28, 62, 94, 122, 148].map((d) => ZOOM + d);
const Fait: React.FC = () => {
  const t = useI(), A = F.fiche, Z = F.rdv; if (t < A || t >= Z) return null;
  const q = glisse(t, ZOOM), v = voyage(q, LOIN, PRES), w = glisse(t, F.trois), s = Math.pow(TROIS.s, w), r = (s - 1) / (TROIS.s - 1);
  /* les lignes barrées s'effacent, puis la place se referme : jamais deux textes l'un sur l'autre */
  const monteT = arrive(t, F.reste + 5, 17), e = () => 1 - monteT;
  const cx = -300 + 630 * glisse(t, ZOOM + 2), cxm = cx + (640 - cx) * r, cy = 360 + (TROIS.cy - 360) * r + 43 * monteT;
  const cote = (sens: number) => cxm + sens * (TROIS.dx * (s / TROIS.s) + 700 * (1 - glisse(t, F.trois + 2)));
  const T2 = (c: number, k: number) => F.trois + 26 + c * 3 + k * 4.4, trait = (d: number) => arrive(t, d, 9), coche = (d: number) => arrive(t, d + 3, 8), vu = (k: number) => 1 - borne((t - F.reste - k * 0.7) / 3);
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    {t < F.trois + 9 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: 1 - borne((t - F.trois - 3) / 5), transformOrigin: "640px 360px", transform: `translateX(${520 * w}px) scale(${1 + 0.42 * entre(t, A)})` }}>
      <Fenetre nom="fiche-rangee" {...v} ombre={1 - q}><Morceau nom="fiche-a1" />{FAIT.map((d, k) => <Morceau key={k} nom={`fiche-a${k + 2}`} o={borne((t - d) / 5)} dy={(1 - arrive(t, d, 10)) * 9} />)}</Fenetre>
      {q > 0 && <i style={{ position: "absolute", left: -600, top: -400, width: 1262, height: 1520, opacity: q, background: `linear-gradient(90deg,#fff ${66 + 33 * q}%,rgba(255,255,255,0))` }} />}</div>}
    {t > ZOOM && <Liste f={MAISON} cx={cxm} cy={cy} s={s} ouvre={e} vu={vu} barre={(k) => trait(FAIT[k] + 9)} coche={(k) => coche(FAIT[k] + 9)} />}
    {w > 0 && <><Liste f={ALPES} cx={cote(-1)} cy={cy} s={s} ouvre={e} vu={vu} barre={(k) => trait(T2(0, k))} coche={(k) => coche(T2(0, k))} /><Liste f={QUAIS} cx={cote(1)} cy={cy} s={s} ouvre={e} vu={vu} barre={(k) => trait(T2(1, k))} coche={(k) => coche(T2(1, k))} /></>}
    <Haut de={F.trois + 12} a={F.reste - 1} mots={[["Dans", 0], ["vos", 2.8], ["autres", 5.4], ["sociétés", 8.6]]} cle="aussi." q={15} />
    <Haut de={F.reste + 12} a={Z + 20} t={62} y={262} mots={[["Il", 0], ["reste", 2.4], ["ce", 5.4], ["qui", 7.6], ["a", 10]]} cle="besoin de vous." q={14} />
  </Recul></PlanI>;
};

/* ── Le rendez-vous est prêt. Vous validez. : un seul clic ── */
const POSE = { s: 1.09, x: 182, y: 140 };
const Rendezvous: React.FC = () => {
  const t = useI(), A = F.rdv, Z = F.plus; if (t < A || t >= Z) return null;
  const C = A + 102, y = vient(t, A), b = BOITES["rdv-bouton"], c = centre("rdv-bouton"), [bx, by] = surScene(POSE, c[0] + 30, c[1] + 5), m = main(t, [[0, 0, 900, 800], [A + 62, A + 92, bx, by], [C + 30, C + 54, 1240, 800]]);
  return <PlanI de={A} a={Z}><Recul s={1} dy={monte(t, Z)}><div style={{ position: "absolute", inset: 0, transform: `translateY(${y}px)` }}>
    <Fenetre nom="rdv-0" {...POSE} etats={[["rdv-1", borne((t - C - 3) / 1.2)]]}><i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: 6, background: "#fff", opacity: 0.26 * clic(t, C) }} /></Fenetre>
    <Haut de={A + 6} a={A + 82} mots={[["Le", 0], ["rendez-vous", 2.6], ["est", 7], ["prêt.", 10]]} /><Haut de={A + 88} a={Z + 20} mots={[["Vous", 0]]} cle="validez." q={5} /></div>
    {m.y < 780 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, C)} />}</Recul></PlanI>;
};

/** Le film, tout sur fond blanc. */
const Corps: React.FC = () => { useT(); return <>
  <Probleme />
  <Dit de={F.attend} a={F.omega} mots={[["Votre", F.attend - 0.8], ["cliente", F.attend + 4]]} cle="attendra." q={F.attend + 14} t={72} />
  <Occupe /><Fait /><Rendezvous />
  <Dit de={F.plus} a={F.logo} mots={[["Votre", F.plus - 0.8], ["cliente", F.plus + 3.4]]} cle="n’attend plus." q={F.plus + 12} t={72} vientBas part="recule" />
  <Horloge i={(t) => t - F.logo + 1396}><Promesse lignes={[[["Du", 1416.6], ["travail", 1420.6], ["en", 1426], ["moins,", 1429]], [["pour", 1433.4], ["toutes", 1437], ["vos", 1441], ["équipes.", 1444]]]} /><Appel /></Horloge>
</>; };
export const Moins: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}><Corps /></AbsoluteFill></Depart.Provider></Clair.Provider>;
