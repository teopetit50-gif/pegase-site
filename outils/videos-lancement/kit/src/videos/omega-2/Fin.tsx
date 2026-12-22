import { CalendarCheck } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Mots } from "../../kit/Mots";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, INTER, mix } from "../../kit/theme";
import { im, q, useT } from "./outils";

/** LE RECUL ET LA FIN : la fenêtre entière, puis de trois quarts, puis repliée dans le bouton rouge. */
export const TOURNE: [number, number] = [31.35, 32.3], REPLI: [number, number] = [33.55, 34.2];
const BTN = { x: 118 + 372, y: 606, w: 744, h: 122 }, FW = 1744, FH = 822, derive = (t: number) => 1 + 0.006 * (t - 30.9);
/** Transformation de la fenêtre à l'écran (posée au centre par la caméra). */
export const fenetreA = (t: number) => { const a = q(t, TOURNE[0], TOURNE[1], E.recul), b = q(t, REPLI[0], REPLI[1], E.milieu); return { x: mix(500 * a, BTN.x - 960, b), y: mix(16 * a, BTN.y - 540, b), ry: -17 * a * (1 - q(t, REPLI[0] - 0.1, REPLI[0] + 0.2, E.doux)), s: mix(1 - 0.07 * a, BTN.w / FW, b), o: t < REPLI[0] + 0.33 ? 1 : 0, b }; };
export const styleFenetre = (t: number): React.CSSProperties => { if (t < TOURNE[0]) return {}; const g = fenetreA(t); return { opacity: g.o, transform: `perspective(2600px) translate(${g.x}px,${g.y}px) rotateY(${g.ry}deg) scale(${g.s})` }; };

export const PHRASES: { de: number; a: number; x: number; y: number; taille: number; texte: string; centre?: boolean }[] = [
  { de: 18.95, a: 20.24, x: 92, y: 226, taille: 96, texte: "Le stock\nest réservé." },
  { de: 21.24, a: 22.74, x: 1306, y: 366, taille: 90, texte: "La commande\npart chez le\nfournisseur." },
  { de: 23.4, a: 24.85, x: 92, y: 420, taille: 96, texte: "La facture\nest prête." },
  { de: 25.45, a: 26.62, x: 1344, y: 168, taille: 90, texte: "La banque\nla reconnaît." },
  { de: 27.55, a: 29.5, x: 92, y: 868, taille: 112, texte: "La comptabilité s’écrit." },
  { de: 32.0, a: 33.5, x: 104, y: 400, taille: 104, texte: "Une saisie.\nEt tout suit." },
];
export const Phrases: React.FC = () => { const t = useT(); return <>{PHRASES.map((p) => (t < p.de - 0.1 || t > p.a + 0.5 ? null : <div key={p.texte} style={{ position: "absolute", left: p.x, top: p.y, transform: p.centre ? "translateX(-50%)" : undefined }}><Mots morceaux={[p.texte]} de={im(p.de)} a={im(p.a)} sortie="flou" mode="mot" cadence={3} taille={p.taille} aligne={p.centre ? "center" : "left"} interligne={1.09} /></div>))}</>; };

export const Fin: React.FC = () => {
  const t = useT(); if (t < REPLI[0]) return null; const g = fenetreA(t), r = q(t, REPLI[0] + 0.04, REPLI[0] + 0.31, E.doux), plein = q(t, REPLI[1] - 0.06, REPLI[1] + 0.22, E.milieu), lib = q(t, REPLI[1] + 0.08, REPLI[1] + 0.48), w = FW * g.s * mix(derive(t), 1, g.b), h = mix(FH * g.s * derive(t), BTN.h, q(t, REPLI[0] + 0.3, REPLI[1] + 0.06, E.milieu)), dot = q(t, REPLI[0] + 0.24, REPLI[1], E.milieu), px = mix(0.1635, 0.103, dot) * w, py = mix(0.868, 0.5, dot) * h, pr = mix(mix(15, 19, dot), w, plein), logo = q(t, 34.35, 34.8), url = q(t, 34.6, 35.05);
  return (<AbsoluteFill style={{ fontFamily: INTER }}>
    <div style={{ position: "absolute", left: 118, top: 92, display: "flex", alignItems: "center", gap: 18, fontSize: 50, fontWeight: 600, letterSpacing: "-0.045em", color: C.encre, opacity: logo, transform: `translateY(${(1 - logo) * 14}px)`, filter: logo < 0.97 ? `blur(${(1 - logo) * 8}px)` : undefined }}><Tuile taille={62} eclat={0.4} />Omega</div>
    <div style={{ position: "absolute", left: 112, top: 204 }}><Mots morceaux={["Toute votre entreprise.\nAu même endroit."]} de={im(34.05)} mode="mot" cadence={3.4} taille={136} aligne="left" interligne={1.07} chasse={-0.052} /></div>
    <div style={{ position: "absolute", left: 960 + g.x - w / 2, top: 540 + g.y - h / 2, width: w, height: h, borderRadius: mix(40, 38, g.b), opacity: r, background: "linear-gradient(180deg,#ffffff,#f7f7f9)", boxShadow: `0 0 0 1px rgba(28,36,48,.05), 0 30px 46px -16px ${alpha("#1c2c38", 0.42 * (1 - plein))}, 0 30px 46px -16px ${alpha("#8c0b24", 0.55 * plein)}`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontSize: 46, fontWeight: 600, letterSpacing: "-0.04em", whiteSpace: "nowrap", overflow: "hidden" }}>{/* la coche au bout du trait : c'est elle qui remplit le bouton */}<div style={{ position: "absolute", inset: 0, clipPath: `circle(${pr}px at ${px}px ${py}px)`, background: "linear-gradient(180deg,#e8304b,#dc1230)", boxShadow: "inset 0 2px 0 rgba(255,255,255,.34)" }} /><span style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, opacity: lib, filter: lib < 0.97 ? `blur(${(1 - lib) * 8}px)` : undefined }}><CalendarCheck size={48} strokeWidth={2.2} />Réserver un appel<span style={{ marginLeft: 16, background: "#fff", borderRadius: 40, height: 66, padding: "0 26px", display: "flex", alignItems: "center", fontSize: 36, color: "#c40f2b" }}>Offert</span></span></div>
    <div style={{ position: "absolute", right: 118, top: 92, height: 62, display: "flex", alignItems: "center", fontSize: 46, fontWeight: 600, letterSpacing: "-0.04em", color: C.encre, opacity: url, transform: `translateY(${(1 - url) * 14}px)`, filter: url < 0.97 ? `blur(${(1 - url) * 8}px)` : undefined }}>omegaai.fr</div>
  </AbsoluteFill>);
};
