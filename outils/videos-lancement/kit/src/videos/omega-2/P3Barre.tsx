import React from "react";
import { FileStack, Mail, Mic, Search, Table2 } from "lucide-react";
import { Curseur } from "../../kit/Objets";
import { E, INTER, melange, mix } from "../../kit/theme";
import { cles, entre, Flou, lin, q, useT } from "./outils";
import { HP, LP } from "./P2Pilule";

/** 4,9 → 8,05 s. La barre de recherche en très gros plan : on suit la saisie, puis on recule jusqu'au bouton. */
const TXT = "Où en est la commande de Lemaire ?";
/** largeur cumulée de chaque lettre, en centièmes de cadratin (Inter 500, chasse −0,035) */
const W = [0, 71.4, 123.8, 144.1, 195.1, 247.5, 267.9, 318.8, 364.3, 394.8, 415.1, 433.5, 483, 503.3, 553.2, 605.6, 687.5, 769.4, 818.8, 871.3, 925.4, 976.4, 996.7, 1050.8, 1101.8, 1122.1, 1172.8, 1223.8, 1305.7, 1355.1, 1373.5, 1404, 1454.1, 1474.4, 1524.8].map((x) => x / 100);
export const PX = 712, PY = 454;
const frappe = (t: number) => cles(t, [[5.34, 0], [5.8, 11], [6.46, 34], [6.56, 37]], lin);
const larg = (n: number) => { const x = Math.min(34, n), i = Math.min(33, Math.floor(x)); return mix(W[i], W[i + 1], x - i); };

export const P3Barre: React.FC = () => {
  const t = useT(); if (!entre(t, 4.88, 8.12)) return null;
  const r = q(t, 6.44, 7.0, E.recul), K = mix(1.78, 1, r) * mix(0.62, 1, q(t, 4.92, 5.3)) * (1 - 0.012 * q(t, 7, 8, lin)), KT = mix(110, 78, r), n = frappe(t), so = q(t, 7.93, 8.1, E.sortie);
  // la caméra suit la saisie : moyenne glissante de la position du mot tapé
  let suivi = 0; for (let i = 0; i < 9; i++) suivi += Math.min(340, 1110 - larg(frappe(t + (i - 4) * 0.045)) * 110) / 9;
  const xt = mix(suivi, 974 - W[34] * 78, r), cy = mix(454, 512, r), gx = xt - 179 * K, bx = xt + W[34] * KT + mix(340, 216, r), dx = bx + 395 * K + 40 * K, gauche = mix(-10, 0, q(t, 5.1, 5.4));
  const m = q(t, 4.9, 5.24, E.recul), mv = q(t, 4.98, 5.25, E.recul), ap = q(t, 4.88, 4.98, lin);
  const O = { l: mix(PX, gx - 33 * K + gauche, m), r: mix(PX + LP, dx + 33 * K, m), t: mix(PY - 8, cy - 145 * K, mv), b: mix(PY + HP + 8, cy + 240 * K, mv) }, I = { l: mix(PX + 6, gx, m), r: mix(PX + LP, dx, m), t: mix(PY, cy - 110 * K, mv), b: mix(PY + HP, cy + 110 * K, mv) };
  const fl = m > 0 && m < 1 ? 22 * Math.sin(Math.PI * m) : 0, vr = Math.abs(q(t + 1 / 120, 6.44, 7.0, E.recul) - q(t - 1 / 120, 6.44, 7.0, E.recul)) * 150;
  const puce = (x: number, de: number, Ic: typeof Mail, nom?: string) => { const v = q(t, de, de + 0.3); return v <= 0 ? null : <div style={{ position: "absolute", left: dx + x * K, top: cy + 168 * K, transform: `translateY(-50%) translateY(${(1 - v) * 12}px)`, opacity: v * 0.92, filter: v < 0.96 ? `blur(${(1 - v) * 8}px)` : undefined, display: "flex", alignItems: "center", gap: 11 * K, fontFamily: INTER, fontWeight: 450, fontSize: 41 * K, letterSpacing: "-.035em", color: "#4d4f49", whiteSpace: "pre" }}><Ic size={39 * K} strokeWidth={2.1} />{nom}</div>; };
  return (<div style={{ position: "absolute", inset: 0, opacity: 1 - so, filter: so > 0.02 ? `blur(${so * 24}px)` : undefined, transform: `scale(${1 - so * 0.05})` }}>
    <Flou sx={fl} sy={fl * 0.12} style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: O.l, top: O.t, width: O.r - O.l, height: O.b - O.t, borderRadius: mix(HP / 2 + 8, 95 * K, mv), background: "linear-gradient(180deg,rgba(243,247,249,.74),rgba(247,246,232,.66))", backdropFilter: fl > 0.5 ? undefined : "blur(38px)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.75), 0 22px 60px rgba(20,34,40,.20)", opacity: ap }} />
      <div style={{ position: "absolute", left: I.l, top: I.t, width: I.r - I.l, height: I.b - I.t, borderRadius: mix(HP / 2, 62 * K, mv), background: m < 0.5 ? `linear-gradient(90deg,#fdfdfd ${mix(70, 92, m * 2)}%,rgba(253,253,253,${m * 2}) 100%)` : "#f8f8f6", boxShadow: "0 3px 12px rgba(40,40,30,.10)", opacity: ap }} />
    </Flou>
    <Search size={134 * K / 1.78} strokeWidth={2.5} color="#141416" style={{ position: "absolute", left: gx + 58 * K, top: cy - 64 * K / 1.78, opacity: q(t, 5.02, 5.16, lin) }} />
    <Flou sx={vr} sy={0} style={{ position: "absolute", left: xt, top: cy - KT * 0.62, fontFamily: INTER, fontWeight: 500, fontSize: KT, letterSpacing: "-.035em", lineHeight: 1.22, whiteSpace: "pre", color: "#17171a" }}>{[...TXT].map((c, i) => { const v = Math.min(1, Math.max(0, (n - i) / 3)); return v > 0 ? <span key={i} style={{ color: melange("#b9b9b6", "#141416", v) }}>{c}</span> : null; })}</Flou>
    {t > 5.16 && t < 6.62 ? <div style={{ position: "absolute", left: xt + W[Math.min(34, Math.ceil(n))] * KT + 0.16 * KT, top: cy - 0.5 * KT, width: 6, height: KT * 0.96, borderRadius: 3, background: "#b8173c", opacity: 1 - q(t, 6.5, 6.6, lin) }} /> : null}
    <div style={{ position: "absolute", left: bx, top: cy - 72.5 * K, width: 395 * K, height: 145 * K, borderRadius: 27 * K, background: t > 7.8 ? "#3a393f" : "#2b2a2f", boxShadow: "0 8px 22px rgba(20,20,26,.22)", display: "grid", placeItems: "center", color: "#fff", fontFamily: INTER, fontWeight: 600, fontSize: 51 * K, letterSpacing: "-.04em", transform: `scale(${1 - 0.03 * (t < 7.85 ? q(t, 7.74, 7.85) : 1 - q(t, 7.85, 8.05))})` }}>Chercher</div>
    {puce(-836, 6.0, Mail, "Mails")}{puce(-642, 7.08, Table2, "Tableur")}{puce(-398, 7.26, FileStack, "Dossiers")}{puce(-84, 7.46, Mic)}
    <Curseur taille={88} clics={[7.85 * 30]} de={7.08 * 30} cles={[{ f: 7.08 * 30, x: 1590, y: 1120 }, { f: 7.42 * 30, x: 1508, y: 620, ease: E.doux }, { f: 7.7 * 30, x: 1452, y: 500, ease: E.arrivee }]} />
  </div>);
};
