import React from "react";
import { arrive, borne, Curseur, O } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { useI } from "../film/pieces";
import { clic } from "../travail/base";
import { cadre } from "./cadre";
import { CENTRE } from "./cartes";
import { CLIENTS, LEMAIRE } from "./clients";
import { Fond, Initiales, LARGE, Mots, T, Titre } from "./pieces";
import { CARTE, F, LA, LC, lie, MX, part, SERRE, va } from "./temps";

/** La carte de Lemaire, au retour : le message s'est replié dedans. */
export const Rentre: React.FC = () => {
  const t = useI(); if (t < F.plie + 4) return null; const G = CARTE(LEMAIRE), g = t < F.retour + 1 ? cadre(t) : G, o = borne((t - F.plie - 4) / 3), s = part(t, SERRE + 7, 10), c = CLIENTS[LEMAIRE], X0 = G.x + LC / 2, Y0 = G.y + G.h / 2, n = arrive(t, F.retour + 2, 10); if (s >= 1) return null;
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: 1 - borne((s - 0.75) * 4), transformOrigin: `${X0}px ${Y0}px`, transform: `translate(${lie(0, CENTRE.x - X0, s)}px,${lie(0, CENTRE.y - Y0, s)}px) scale(${lie(1, 0.06, s)})` }}>{t >= F.retour + 1 && <Fond q={g} fond="#fff4ec" filet="transparent" />}{t >= F.retour + 1 && <i style={{ position: "absolute", left: g.x, top: g.y, width: g.l, height: g.h, borderRadius: g.r, boxShadow: "inset 0 0 0 2px #f58a50" }} />}
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px,${g.y}px)`, opacity: o }}><div style={{ position: "absolute", left: 16, top: 16 }}><Initiales d={40} i={c.i} fond={O} c="#fff" /></div><T x={67} y={28} t={16.6} g={600} e={-0.018}>{c.n}</T><T x={67} y={48.5} t={14} c="#b98a6d">depuis le 5 août</T><T x={16} y={90} t={25} g={580} e={-0.035} c="#c4581a">Message envoyé</T>
      <T x={16} y={136} t={14.6} c="#8d6f5c">Validé par vous</T><i style={{ position: "absolute", left: 16, top: 152, width: LC - 32, height: 4, borderRadius: 2, background: "#fbd9c4" }} /><i style={{ position: "absolute", left: 16, top: 152, width: LC - 32, height: 4, borderRadius: 2, background: O, clipPath: `inset(0 ${(1 - n) * 100}% 0 0)` }} /></div></div>; };

/** La fin : les cartes se sont repliées dans le symbole. Le nom en sort, la phrase, le bouton, l'adresse. */
const L0 = F.logo;
export const Fin: React.FC = () => {
  const t = useI(); if (t < L0 - 6) return null; const n = 112, b = L0 + 38, ad = L0 + 52, K = L0 + 92, e = arrive(t, b, 11), W = 336, H = 66, BY = 712, m = va(t, L0 + 66, 24), q = va(t, K + 14, 16), x = lie(690, 446, m) + 180 * q, y = lie(1340, BY + 16, m) + 700 * q, k = clic(t, K), u = arrive(t, K + 4, 16);
  return <><div style={{ position: "absolute", left: CENTRE.x + 84, top: CENTRE.y - n * 0.58, height: n * 1.16, overflow: "hidden", display: "flex", fontSize: n, ...TITRE, lineHeight: 1.16, color: "#111214", paddingRight: 12 }}>{[..."Omega"].map((l, i) => { const a = arrive(t, L0 + i * 2, 12); return <span key={i} style={{ display: "inline-block", opacity: borne((t - L0 - i * 2) / 2), transform: a < 1 ? `translateX(${-(1 - a) * 90}px)` : undefined }}>{l}</span>; })}</div>
    <Titre de={L0 + 14} a={1e9} y={604} t={44} mots="remarque ce qui n’arrive plus." pas={2.6} />
    {t >= b && <div style={{ position: "absolute", left: MX - W / 2, top: BY - H / 2, width: W, height: H, borderRadius: 16, background: k > 0.4 || t > K + 2 ? "#e4631f" : O, display: "grid", placeItems: "center", color: "#fff", fontSize: 25, ...TITRE, fontWeight: 560, letterSpacing: "-.04em", opacity: borne((t - b) / 2), transform: `translateY(${(1 - e) * 34}px) scale(${1 - 0.035 * k})`, overflow: "hidden" }}><i style={{ position: "absolute", left: W * 0.62 - 220, top: -190, width: 440, height: 440, borderRadius: 220, background: "#fff", opacity: t < K ? 0 : 0.26 * (1 - borne((t - K - 3) / 10)), transform: `scale(${arrive(t, K, 13)})` }} /><span style={{ position: "relative" }}>Réserver mon appel offert</span></div>}
    {t >= ad && <><div style={{ position: "absolute", left: MX - (4.408 * 36) / 2, top: 800, height: 44, display: "flex", alignItems: "center" }}><Mots de={ad} t={36} mots="omegaai.fr" /></div><i style={{ position: "absolute", left: MX - (4.408 * 36) / 2, top: 848, width: 4.408 * 36, height: 3.5, borderRadius: 2, background: O, clipPath: `inset(0 ${(1 - u) * 100}% 0 0)` }} /></>}
    {y < 1330 && t > L0 + 66 && <Curseur x={x} y={y} k={0.7 - 0.08 * k} />}</>; };
void LARGE;
void LA;
