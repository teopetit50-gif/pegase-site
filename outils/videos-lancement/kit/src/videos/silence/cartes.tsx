import React from "react";
import { arrive, borne, ENCRE, O } from "../extrait/base";
import { useI } from "../film/pieces";
import { CHEMIN, CLIENTS, COURT, LEMAIRE, rang, TOTAL } from "./clients";
import { Coche, FILET, Fond, GRIS, Initiales, large, Nombre, PALE, T, Tirets } from "./pieces";
import { CARTE, COCHE, F, LC, lie, mele4, MOIS, part, PART, PAS, PASSE, Rect, SAUT, SERRE, suite, TROUVE, va, VERIF } from "./temps";

/** L'instant où la commande du mois `m` arrive chez le client `k`. */
const RECUE = (k: number, m: number) => (m ? MOIS[m][1] + 2 : 3) + rang(k, m) * (m ? 1.9 : 1.3);
const mois = (k: number, t: number) => { let m = 0; for (let i = 1; i < CLIENTS[k].m.length; i++) if (t >= RECUE(k, i)) m = i; return m; };

/** Ce qu'il y a dans une carte : `q` = 0 en carte, 1 en ligne de la liste ; `d` = ce qui n'existe qu'en carte (barres, coche). */
const Dedans: React.FC<{ k: number; g: Rect; q: number; d: number; m: number; fige?: boolean; note?: [string, number] }> = ({ k, g, q, d, m, fige, note }) => {
  const t = useI(), c = CLIENTS[k], de = fige ? -99 : RECUE(k, m), v = c.m[m], tm = lie(27, 16.5, q), s = tm / 27, w = large(v, 27), mx = lie(16, g.l - 52 - w * (16.5 / 27), q), my = lie(80, g.h / 2, q), di = lie(40, 28, q), B = 50;
  return <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)`, color: ENCRE }}>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${lie(16, 14, q)}px,${lie(16, (g.h - 28) / 2, q)}px)` }}><Initiales d={di} i={c.i} fond={c.f} /></div>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${lie(67, 54, q)}px,${lie(28, g.h / 2, q)}px)` }}><T x={0} y={0} t={16.6} g={600} e={-0.018}>{c.n}</T></div>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${lie(67, g.l * 0.5, q)}px,${lie(48.5, g.h / 2, q)}px)` }}>{note && t >= note[1] ? <T x={0} y={0} t={14} g={600} c="#d9651f" style={{ opacity: borne((t - note[1]) / 2) }}>{note[0]}</T> : <T x={0} y={0} t={14} c={PALE}>{`${c.j[m]} ${COURT[m]}`}</T>}</div>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${mx}px,${my - (tm * 1.24) / 2}px) scale(${s})` }}><Nombre avant={m ? c.m[m - 1] : c.m[0].replace(/\d/g, "0")} v={v} de={de} t={27} /></div>
    {d > 0 && <div style={{ opacity: d }}>{Array.from({ length: 7 }, (_, i) => { const n = i - 3, r = c.r[i], la = n < 0 ? -3 + rang(k, 0) * 1.1 + i * 1.6 : RECUE(k, n), e = fige ? 1 : arrive(t, la, 11); if (!r) return null; return <i key={i} style={{ position: "absolute", left: 16 + i * 35.4, top: 158 - B, width: 32.6, height: B, borderRadius: 7, background: n === m ? "#6f675f" : "#ddd6ce", transformOrigin: "50% 100%", clipPath: `inset(${(1 - r * e) * B}px 0 0 0 round 7px)` }} />; })}</div>}
  </div>; };

/** Les onze autres clients : sur le mur, puis en lignes, puis de retour, puis repliés dans le symbole. */
const LIGNE = (k: number): Rect => ({ x: 432, y: 200 + rang(k, 3) * 43.6, l: 780, h: 42, r: 10 });
export const PANNEAU: Rect = { x: 420, y: 128, l: 804, h: 568, r: 24 };
export const CENTRE = { x: 454, y: 252 };
export const Cartes: React.FC = () => {
  const t = useI(); if (t > F.personne + 14 && t < F.retour - 8) return null; if (t > F.logo + 6) return null; const LE = CARTE(LEMAIRE);
  return <>{CLIENTS.map((_, k) => { if (k === LEMAIRE) return null; const g0 = CARTE(k);
    if (t < F.retour - 8) {
      const r = rang(k, 3), p = va(t, PART + r * 3.2, 15), g = mele4(g0, LIGNE(k), p), m = mois(k, t), n = CHEMIN.indexOf(k), e = arrive(t, -7 + rang(k, 0) * 1.1, 13), o = borne((t + 7 - rang(k, 0) * 1.1) / 4), vu = n < 0 ? borne((t - TROUVE) / 5) : borne((t - VERIF - (n + 1) * SAUT) / 5), pale = 0.58 * vu * (1 - borne((t - F.liste) / 6)), neuf = m ? 1 - borne((t - RECUE(k, m)) / 13) : 0, bas = 640 * part(t, F.personne - 2, 11);
      return <div key={k} style={{ opacity: o, transform: `translateY(${(1 - e) * 70 + bas}px)` }}><Fond q={g} ombre={0.17 * (1 - p)} filet={p > 0.9 ? "transparent" : FILET} fond={neuf > 0 ? `rgb(${255 - 17 * neuf},${255 - 22 * neuf},${255 - 28 * neuf})` : "#fff"} /><Dedans k={k} g={g} q={p} d={1 - borne((t - PART - r * 3.2) / 2.4)} m={m} />
        {p < 0.02 && <Coche x={g.x + 252} y={g.y + 28} r={10} de={RECUE(k, m)} />}<Coche x={g.x + g.l - 24} y={g.y + g.h / 2} r={9.5} de={COCHE + r * 2.4} fond="#6d675f" c="#fff" />{pale > 0 && <i style={{ position: "absolute", left: g.x + 1, top: g.y + 1, width: g.l - 2, height: g.h - 2, borderRadius: 19, background: "#fff", opacity: pale }} />}</div>; }
    const dx = g0.x - LE.x, dy = g0.y - LE.y, loin = Math.hypot(dx, dy) / 900, de = F.retour - 7 + loin * 12, p = va(t, de, 15), n = CHEMIN.indexOf(k) < 0 ? 10 : CHEMIN.indexOf(k), s = part(t, SERRE + 3 + (1 - loin) * 6, 10), z = lie(lie(0.5, 1, p), 0.06, s), cx = lie(lie(LE.x, g0.x, p) + LC / 2, CENTRE.x, s), cy = lie(lie(LE.y, g0.y, p) + g0.h / 2, CENTRE.y, s), der = PASSE + ORDRE.indexOf(k) * PAS + 3; void n;
    return p <= 0 || s >= 1 ? null : <div key={k} style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: borne(p * 5) * (1 - borne((s - 0.75) * 4)), transformOrigin: `${g0.x + LC / 2}px ${g0.y + g0.h / 2}px`, transform: `translate(${cx - g0.x - LC / 2}px,${cy - g0.y - g0.h / 2}px) scale(${z})` }}><Fond q={g0} /><Dedans k={k} g={g0} q={0} d={1} m={3} fige note={["à l’heure", der]} /><Coche x={g0.x + 252} y={g0.y + 28} r={10} de={der} fond={O} c="#fff" /></div>; })}</>; };
/** L'ordre dans lequel le symbole passe sur les cartes, au retour : il part de Lemaire. */
export const ORDRE = [9, 8, 4, 0, 1, 5, 6, 2, 3, 7, 11];

/** Le panneau de la liste, sous les lignes. */
export const Panneau: React.FC = () => {
  const t = useI(); if (t < F.liste || t > F.personne + 12) return null; const e = arrive(t, F.liste, 12), bas = 640 * part(t, F.personne - 2, 11), n = CLIENTS.filter((_, k) => k !== LEMAIRE && t >= PART + rang(k, 3) * 3.2 + 9).length, p = arrive(t, PART + 8, 52), R = (t - F.pas - 5) / 2.6, r = R < 0 || R > 11.4 ? -1 : Math.min(10, Math.floor(R)), somme = TOTAL * (t > PART + 60 ? 1 : p), txt = somme.toFixed(2).replace(".", ",").replace(/^(\d+)(\d{3}),/, "$1\u00a0$2,");
  return <div style={{ transform: `translateY(${bas}px)`, opacity: borne((t - F.liste) / 4) }}><Fond q={{ ...PANNEAU, y: PANNEAU.y + (1 - e) * 60 }} dy={26} ombre={0.26} />
    <T x={446} y={164} t={21} g={620} e={-0.03}>Commandes reçues</T><T x={660} y={165} t={16} c={GRIS}>Novembre</T><T x={1060} y={165} t={16} c={GRIS} a="d" style={{ fontVariantNumeric: "tabular-nums" }}>{`${n} commande${n > 1 ? "s" : ""}`}</T><T x={1196} y={164} t={19} g={600} a="d" e={-0.02} style={{ fontVariantNumeric: "tabular-nums" }}>{`${txt} €`}</T><i style={{ position: "absolute", left: 420, top: 194, width: 804, height: 1, background: "#eee9e4" }} />
  </div>; };
/** La ligne grise qui descend la liste, au-dessus des lignes. */
export const Descend: React.FC = () => { const t = useI(), R = (t - F.pas - 5) / 2.6; if (R < 0 || R > 11.2) return null; const r = Math.min(10, R < 0.5 ? 0 : R - 0.5); return <i style={{ position: "absolute", left: 0, top: 0, width: 780, height: 42, borderRadius: 11, transform: `translate(432px,${200 + r * 43.6}px)`, background: "rgba(120,100,80,.09)", boxShadow: `inset 0 0 0 2px ${GRIS}` }} />; };

/** Le cadre gris qui vérifie les cartes, puis sort de la liste et se pose sur la carte qui manque. */
export const Verifie: React.FC = () => { const t = useI(); if (t < VERIF - 1 || t > TROUVE + 6) return null; const o = borne((t - VERIF + 1) / 2) * (1 - borne((t - TROUVE) / 4)), g = suite(t, CARTE(CHEMIN[0]), CHEMIN.slice(1).map((k, i) => [VERIF + (i + 1) * SAUT - 2, 5, CARTE(k)])), E = 5; return <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}><rect x={g.x - E} y={g.y - E} width={g.l + 2 * E} height={g.h + 2 * E} rx={25} fill="none" stroke={GRIS} strokeWidth={3} /></svg>; };

/* ── LE FIL : la carte de Lemaire. Le mur, puis dehors, à côté de la liste, puis le mot, puis le rond. ── */
const COTE: Rect = { x: 56, y: 325, l: LC, h: 174, r: 20 }, MOT: Rect = { x: 742, y: 316, l: 352, h: 88, r: 44 };
export const ROND: Rect = { x: 329, y: 286, l: 148, h: 148, r: 74 };
export const Lemaire: React.FC = () => {
  const t = useI(); if (t >= F.omega + 19) return null; const c = CLIENTS[LEMAIRE], g = suite(t, CARTE(LEMAIRE), [[F.liste + 4, 16, COTE], [F.personne - 3, 16, MOT], [F.omega - 1, 14, ROND]]), e = arrive(t, -7 + rang(LEMAIRE, 0) * 1.1, 13), o = borne((t + 7 - rang(LEMAIRE, 0) * 1.1) / 4), vu = borne((t - TROUVE) / 2), q = va(t, F.personne - 3, 16), det = 1 - borne((t - F.personne + 3) / 4), nom = 1 - borne((t - F.omega + 1) / 3), iris = va(t, F.omega - 5, 9), pris = arrive(t, F.pas + 36, 8) * (1 - borne((t - F.pas - 44) / 8));
  return <div style={{ opacity: o, transform: `translateY(${(1 - e) * 70}px)` }}><Fond q={g} filet={vu ? "transparent" : FILET} ombre={0.17 * (1 - vu)} />{vu > 0 && <Tirets q={g} e={2.4} o={vu * nom} pas={8} />}{pris > 0 && <Tirets q={{ x: g.x - 6, y: g.y - 6, l: g.l + 12, h: g.h + 12, r: 26 }} e={0} />}
    {t < F.personne - 3 ? <Vue g={g} /> : <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)`, opacity: nom }}><div style={{ opacity: det }}><Creux q={1} /></div><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${lie(16, 15, q)}px,${lie(16, 15, q)}px) scale(${lie(40, 58, q) / 58})` }}><Initiales d={58} i={c.i} fond="#f1ede8" c={GRIS} /></div><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 50%", transform: `translate(${lie(67, 86, q)}px,${lie(28, 44, q)}px) scale(${lie(16.6, 45, q) / 45})` }}><T x={0} y={0} t={45} g={540} e={-0.05} c="#4a4540">{c.n}</T></div></div>}
    {iris > 0 && <i style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, background: O, clipPath: `inset(${g.y}px ${1280 - g.x - g.l}px ${720 - g.y - g.h}px ${g.x}px round ${g.r}px)`, maskImage: iris < 1 ? `radial-gradient(circle ${(iris * 380).toFixed(1)}px at ${g.x + 44}px ${g.y + 44}px,#000 96%,transparent)` : undefined, WebkitMaskImage: iris < 1 ? `radial-gradient(circle ${(iris * 380).toFixed(1)}px at ${g.x + 44}px ${g.y + 44}px,#000 96%,transparent)` : undefined }} />}
  </div>; };
/** La carte de Lemaire sur le mur : rien n'y change depuis août, puis on voit ce qui manque. */
const Vue: React.FC<{ g: Rect }> = ({ g }) => { const t = useI(), c = CLIENTS[LEMAIRE], v = t >= TROUVE; return <>{!v ? <><Dedans k={LEMAIRE} g={g} q={0} d={1} m={0} /><Coche x={g.x + 252} y={g.y + 28} r={10} de={RECUE(LEMAIRE, 0)} /></> : <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)` }}><div style={{ position: "absolute", left: 16, top: 16 }}><Initiales d={40} i={c.i} fond="#f1ede8" c={GRIS} /></div><T x={67} y={28} t={16.6} g={600} e={-0.018} c="#4a4540">{c.n}</T><Creux q={0} /></div>}</>; };
/** Ce qui manque : la date s'efface, trois barres vides se dessinent, une par mois. */
const Creux: React.FC<{ q: number }> = ({ q }) => { const t = useI() + q * 99, c = CLIENTS[LEMAIRE], e = arrive(t, TROUVE + 3, 9), H = 50; return <>
  <T x={67} y={48.5} t={14} c={PALE}>depuis le 5 août</T><div style={{ position: "absolute", left: 16, top: 80 - 17, height: 34, width: 250, overflow: "hidden" }}><div style={{ transform: `translateY(${-34 * e}px)` }}><div style={{ height: 34, lineHeight: "34px", fontSize: 27, fontWeight: 560, color: ENCRE }}><Nombre avant={c.m[0]} v={c.m[0]} de={-99} t={27} /></div><div style={{ height: 34, lineHeight: "34px", fontSize: 22, fontWeight: 560, letterSpacing: "-.03em", color: "#4a4540", whiteSpace: "nowrap" }}>Aucune commande</div></div></div>
  {[0, 1, 2, 3].map((i) => <i key={i} style={{ position: "absolute", left: 16 + i * 35.4, top: 158 - H, width: 32.6, height: H, borderRadius: 7, background: i === 3 ? "#6f675f" : "#ddd6ce", clipPath: `inset(${(1 - c.r[i]) * H}px 0 0 0 round 7px)` }} />)}
  <svg width={277} height={174} style={{ position: "absolute", left: 0, top: 0 }}>{[4, 5, 6].map((i) => { const d = TROUVE + 9 + (i - 4) * 7, z = arrive(t, d, 7); return t < d ? null : <rect key={i} x={17.2 + i * 35.4} y={158 - 39.2 * z} width={30.2} height={Math.max(0, 38 * z)} rx={6} fill="none" stroke={GRIS} strokeWidth={1.8} strokeDasharray="4 3.6" strokeLinecap="round" />; })}</svg></>; };
