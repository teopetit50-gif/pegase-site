import React from "react";
import { arrive, borne, O } from "../extrait/base";
import { useI } from "../film/pieces";
import { surScene } from "../../kit/omega";
import { CLIENTS, LEMAIRE } from "./clients";
import { B, LOIN } from "./fiche";
import { GRIS, Initiales, PALE, T, Tirets } from "./pieces";
import { COL, F, lie, PAGE, SAUTE, suite, va } from "./temps";

/* ── Le tableau : six clients, sept mois. Le symbole avance sur le bord du haut ; à son passage, toute la colonne se coche. ── */
export const X = (k: number) => 314 + k * 54, Y = (r: number) => 422 + r * 108;
const QUI = [0, 1, 3, LEMAIRE, 5, 7], VERS = ["vers le 3", "vers le 3", "vers le 4", "vers le 5", "vers le 10", "vers le 12"], MOISNOM = ["mai", "juin", "juillet", "août", "septembre", "octobre", "novembre"], COURTS = ["mai", "juin", "juil.", "août", "sept.", "oct.", "nov."], LL = QUI.indexOf(LEMAIRE), R = 20, S = 3.63;
export const Y3 = Y(LL);
/** Une commande reçue : un petit point plein. Les cases vides, plus grandes, ressortent. */
const Point: React.FC<{ x: number; y: number; de: number }> = ({ x, y, de }) => { const t = useI(), e = arrive(t, de, 8), r = 10; return t < de ? null : <i style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: O, opacity: borne((t - de) / 1.6), transform: e < 1 ? `scale(${0.3 + 0.7 * e})` : undefined }} />; };
export const Tableau: React.FC = () => {
  const t = useI(); if (t > F.rien + 13) return null; const p = va(t, F.rien, 15), s = Math.pow(S, p), o = 1 - borne((p - 0.3) / 0.45), cx = lie(X(5), 360, p), cy = lie(Y3, GY, p), k = Math.max(0, Math.min(6, Math.floor((t - COL(0)) / 10))), kb = Math.max(0, Math.min(6, Math.floor((t - COL(0) + 3) / 10))), bande = lie(X(Math.max(0, kb - 1)), X(kb), kb ? va(t, COL(kb) - 3, 6) : 1);
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: o, transformOrigin: "0 0", transform: `translate(${cx - X(5) * s}px,${cy - Y3 * s}px) scale(${s})` }}>
    <i style={{ position: "absolute", left: 0, top: PAGE.y, width: 54 + (k === 6 ? 7 * va(t, COL(6) - 3, 6) : 0), height: PAGE.h, transform: `translateX(${bande - 27}px)`, background: "#fff3ea", opacity: borne((t - COL(0) + 4) / 4) }} />
    {MOISNOM.map((m, i) => <T key={m} x={X(i)} y={330} t={17} g={560} a="c" c={i <= k && t >= COL(0) ? "#2b2825" : PALE}>{COURTS[i]}</T>)}<i style={{ position: "absolute", left: PAGE.x, top: 368, width: PAGE.l, height: 1, background: "#eee9e4" }} />
    {QUI.map((q, r) => { const c = CLIENTS[q], d = F.rythme + 4 + r * 1.2, e = arrive(t, d, 10); return <React.Fragment key={q}>{r > 0 && <i style={{ position: "absolute", left: PAGE.x + 24, top: Y(r) - 54, width: PAGE.l - 48, height: 1, background: "#f3efea" }} />}<div style={{ position: "absolute", left: 72, top: Y(r) - 20, opacity: borne((t - d) / 4), transform: `translateX(${-26 * (1 - e)}px)` }}><Initiales d={40} i={c.i} fond={c.f} /><T x={54} y={10.5} t={17.5} g={600} e={-0.02}>{c.n}</T><T x={54} y={31} t={14.2} c={PALE}>{VERS[r]}</T></div>
      {MOISNOM.map((m, i) => { const vide = r === LL && i > 3, de = COL(i) + r * 1.15; if (vide) return null; return <React.Fragment key={m}>{i > 0 && t >= de && !(r === LL && i > 3) && <i style={{ position: "absolute", left: X(i - 1) + 16, top: Y(r) - 1, width: 22, height: 2, borderRadius: 2, background: "#fad0b6", transformOrigin: "0 50%", clipPath: `inset(0 ${(1 - arrive(t, de, 6)) * 100}% 0 0)` }} />}<Point x={X(i)} y={Y(r)} de={de} /></React.Fragment>; })}</React.Fragment>; })}
  </div>; };

/* ── Les trois cases vides : dans le tableau, puis en plus grand, puis à leur place dans la fiche. Ils y vont dans la fenêtre encore blanche : la fiche apparaît autour d'eux, aucun tiret ne passe sur un texte. ── */
export const GX = (k: number) => 360 + (k - 1) * 196, GY = 574;
const GR = 82, LOIN_R = 12.4 * LOIN.s;
const rond = (x: number, y: number, r: number) => ({ x: x - r, y: y - r, l: 2 * r, h: 2 * r, r });
export const Rien: React.FC = () => {
  const t = useI(); if (t < COL(4) || t > F.fiche + 17) return null; const gros = borne((t - F.rien - 6) / 5) * (1 - borne((t - F.fiche + 7) / 3));
  return <>{[0, 1, 2].map((k) => { const de = COL(4 + k) + LL * 1.15, [lx, ly] = surScene(LOIN, 28.5, B[`silence-p${2 + k}`].y + 12.5), g = suite(t, rond(X(4 + k), Y3, R - 1), [[F.rien, 15, rond(GX(k), GY, GR)], [F.fiche - 4 + k * 0.4, 9, rond(lx, ly, LOIN_R)]]), p = va(t, F.rien, 15) * (1 - va(t, F.fiche - 4, 9)), e = arrive(t, de, 8), vu = SAUTE[k] + 10, dit = SAUTE[k] + 15, a = arrive(t, dit, 8);
    return t < de ? null : <React.Fragment key={k}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: borne((t - de) / 2) * (1 - borne((t - F.fiche - 11) / 4)), transformOrigin: `${g.x + g.r}px ${g.y + g.r}px`, transform: e < 1 ? `scale(${1.25 - 0.25 * e})` : undefined }}><Tirets q={g} e={lie(2.2, 4, p)} pas={lie(5.4, 13.6, p)} fond="#fff" /></div>
      {gros > 0 && <div style={{ opacity: gros }}><T x={GX(k)} y={GY + 124} t={26} g={560} e={-0.04} a="c" c="#2b2825">{MOISNOM[4 + k]}</T>{t >= vu && <div style={{ position: "absolute", left: GX(k), top: GY + 163, opacity: borne((t - vu) / 2), transform: `translateY(${(1 - arrive(t, vu, 8)) * 16}px)` }}><T x={0} y={0} t={19} g={560} a="c" e={-0.02} c="#d9651f">attendue le 5</T></div>}{t >= dit && (k < 2 ? t >= SAUTE[k + 1] + 3 : true) && <div style={{ position: "absolute", left: GX(k), top: GY, opacity: borne((t - (k < 2 ? SAUTE[k + 1] + 3 : dit)) / 2.5) * (k < 2 ? 1 : 0) }}><T x={0} y={-12} t={20} g={540} a="c" e={-0.03} c={GRIS}>aucune</T><T x={0} y={12} t={20} g={540} a="c" e={-0.03} c={GRIS}>commande</T></div>}<i style={{ opacity: a * 0 }} /></div>}</React.Fragment>; })}</>; };
