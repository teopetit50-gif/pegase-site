import React from "react";
import { Img, staticFile } from "remotion";
import { BOITES, Fenetre } from "../../kit/omega";
import { borne, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { M, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { useT } from "../travail/base";

/**
 * « VOS ÉQUIPES, DÉCHARGÉES ». Une seule horloge, `t`, en images à 30 i/s depuis le début du film.
 * Un seul fil : Anne-Marie Roux demande un rendez-vous. Alice y passe sa matinée ; puis Omega prépare tout, Alice relit et valide.
 * Mêmes trajets et même règle du repos que le film modèle (travail/base.tsx) : un écran arrive, se pose, et ne bouge plus d'un pixel.
 */
export const F = {
  ecrit: 0, message: 54, cherche: 146, agendas: 204, recopie: 344, matinee: 407, tout: 491, charge: 584, voici: 643, meme: 724, suivi: 1170, rien: 1360, clients: 1416, reste: 1474, logo: 1528, appel: 1622, fin: 1714,
};
/** Ce qu'on tape : lettre par lettre, avec la barre qui n'existe que pendant la frappe. */
export const Saisie: React.FC<{ x: number; y: number; t: number; c: string; de: number; v: string; pas?: number; barre?: string; g?: number }> = ({ x, y, t: c, c: teinte, de, v, pas = 0.8, barre = "#f07a42", g = 400 }) => {
  const t = useT(), n = Math.max(0, Math.min(v.length, Math.floor((t - de) / pas) + 1)), ecrit = t > de - 3 && t < de + (v.length + 4) * pas;
  return <div style={{ position: "absolute", left: x, top: y, transform: "translateY(-50%)", fontSize: c, fontWeight: g, letterSpacing: "-.02em", lineHeight: 1.25, whiteSpace: "pre", color: teinte, display: "flex", alignItems: "center" }}>{v.slice(0, n)}{ecrit && <i style={{ width: Math.max(1.2, c * 0.11), height: c * 1.16, marginLeft: c * 0.12, borderRadius: 1, background: barre }} />}</div>;
};
/** Un titre au centre, au-dessus d'une fenêtre, remplacé par le suivant. */
export const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number }> = ({ de, a, mots, cle, q = 0 }) => { const t = useI(), s = borne((t - a) / 5); return t < de - 1 || t > a + 5 ? null : <div style={{ position: "absolute", left: 0, width: 1280, top: 40, height: 64, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, ...TITRE, color: "#111214", gap: 12, opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}><span style={{ display: "flex", gap: 9.5 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}</span>{cle && <Cle de={de + q} t={46}>{cle}</Cle>}</div>; };

/** La grande ombre d'une carte, en image (outils/ombres.py) : en CSS, le navigateur la coupe net au format final. */
export const Ombre: React.FC<{ l: number; h: number; o?: number }> = ({ l, h, o = 1 }) => o <= 0 ? null : <Img src={staticFile(`decor/ombre-${l}x${h}.png`)} style={{ position: "absolute", left: -120, top: -120, width: l + 240, height: h + 240, maxWidth: "none", opacity: o }} />;
/** Une vraie fenêtre d'Omega (kit/omega.tsx) sur cette ombre. */
export const Posee: React.FC<{ nom: string; x: number; y: number; s: number; ombre?: number; children?: React.ReactNode }> = ({ nom, x, y, s, ombre = 1, children }) => { const b = BOITES[nom]; return <>
  <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${s})` }}><Ombre l={b.l} h={b.h} o={ombre} /><i style={{ position: "absolute", inset: 0, borderRadius: 11, boxShadow: `0 0 0 1px rgba(20,18,16,${0.09 * ombre}), 0 2px 5px rgba(40,34,28,${0.05 * ombre})` }} /></div>
  <Fenetre nom={nom} x={x} y={y} s={s} ombre={0}>{children}</Fenetre></>; };

/** Un cache blanc posé DANS la fenêtre : ce dont on ne parle pas s'efface avec elle, sans bord qui traverse l'écran. `bord` = largeur du fondu à gauche. */
export const Cache: React.FC<{ x: number; y: number; l: number; h: number; o: number; bord?: number }> = ({ x, y, l, h, o, bord = 0 }) => o <= 0 ? null : <i style={{ position: "absolute", left: x, top: y, width: l, height: h, opacity: Math.min(1, o), background: bord ? `linear-gradient(90deg,rgba(255,255,255,0),#fff ${bord}px)` : "#fff" }} />;

/** Le courriel du client, 520 × 420 : le même au début, au milieu de la matinée, puis avec Omega. `marque` : le fond de couleur derrière « la semaine prochaine ». */
export const Courriel: React.FC<{ marque?: number }> = ({ marque = 0 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 420 }}><Ombre l={520} h={420} /><div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "#fff", color: "#141312", boxShadow: "0 0 0 1px rgba(40,30,20,.08)" }}>
    <span style={{ position: "absolute", left: 32, top: 28, width: 46, height: 46, borderRadius: 23, background: "#fdeadf", color: "#c4592a", fontSize: 16.5, fontWeight: 600, letterSpacing: "-.01em", display: "grid", placeItems: "center" }}>AR</span>
    <T x={92} y={41} t={17} g={600} e={-0.02}>Anne-Marie Roux</T><T x={92} y={62} t={13.4} c="#7f8184">Roux Conseil</T><T x={488} y={41} t={14} c="#7f8184" a="d">9 h 04</T>
    <i style={{ position: "absolute", left: 32, top: 96, width: 456, height: 1, background: "#eeeae5" }} />
    <T x={32} y={131} t={22} g={600} e={-0.03}>Demande de rendez-vous</T>
    <div style={{ position: "absolute", left: 32, top: 160, width: 470, fontSize: 18.5, lineHeight: "30px", letterSpacing: "-.015em", color: "#34332f" }}>Bonjour,<br />Pouvez-vous passer <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap", margin: "0 5px" }}><i style={{ position: "absolute", left: -6, right: -6, top: 2, bottom: 1, borderRadius: 6, background: "#fdd9c3", transformOrigin: "0 50%", transform: `scaleX(${marque})` }} /><span style={{ position: "relative" }}>la semaine prochaine</span></span><br />pour prendre les mesures de la salle de réunion&nbsp;?<br />Anne-Marie Roux</div>
    <span style={{ position: "absolute", left: 32, top: 336, width: 456, height: 52, borderRadius: 13, background: "#faf7f4", boxShadow: "inset 0 0 0 1px #eee8e1" }}><T x={20} y={26} t={15.5} c="#a19c96">Répondre à Anne-Marie Roux</T></span>
  </div></div>
);
