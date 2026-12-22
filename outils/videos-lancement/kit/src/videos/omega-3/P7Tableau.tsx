import React from "react";
import { AbsoluteFill } from "remotion";
import { Check, Contact, FileText, Inbox, Landmark, Moon } from "lucide-react";
import { alpha, CARTE, CHIFFRE, E, INTER, melange, mix } from "../../kit/theme";
import { boite, borne, efface, flouV, lin, Ligne, mesurer, monteLettres, piste, q, useT } from "./base";
import { cadre, coulee, poser } from "./cadre";
import { ENCRE, OMBRE_CARTE, ROUGE, Tuile3 } from "./objets";

const BASE = [138, 282, 1782, 977];
type K = { nom: string; icone: React.ReactNode; fond: string; mention: string; n: number; pts: number[]; pied: string };
const CARTES: K[] = [
  { nom: "Banque", icone: <Landmark size={24} strokeWidth={2.3} />, fond: "#121113", mention: "LIGNES RAPPROCHÉES", n: 9, pts: [0.04, 0.08, 0.14, 0.27, 0.46, 0.7, 0.94], pied: "Rien à faire." },
  { nom: "Mails", icone: <Inbox size={24} strokeWidth={2.3} />, fond: ROUGE, mention: "RÉPONSES RÉDIGÉES", n: 3, pts: [0.14, 0.22, 0.3, 0.36, 0.5, 0.68, 0.84], pied: "À relire, puis à envoyer." },
  { nom: "Factures", icone: <FileText size={24} strokeWidth={2.3} />, fond: "#f04a1c", mention: "FACTURES LUES", n: 12, pts: [0.08, 0.2, 0.36, 0.44, 0.4, 0.62, 0.86], pied: "À valider." },
  { nom: "Clients", icone: <Contact size={24} strokeWidth={2.3} />, fond: "#121113", mention: "MESSAGES RÉDIGÉS", n: 8, pts: [0.03, 0.06, 0.12, 0.2, 0.44, 0.72, 0.95], pied: "À valider." },
];
/** Rouleau : le chiffre défile puis se cale, flou à la vitesse. */
const Compte: React.FC<{ n: number; a: number }> = ({ n, a }) => {
  const t = useT(), h = 112, v = (x: number) => q(x, a, a + 0.95, E.arrivee), dix = Math.floor(n / 10), un = n % 10;
  const col = (cible: number, tours: number, cle: string) => { const p0 = v(t) * (tours * 10 + cible), vit = Math.abs(p0 - v(t - 1 / 60) * (tours * 10 + cible)) * h; return (<span key={cle} style={{ display: "inline-block", width: 62, height: h, overflow: "hidden", position: "relative", maskImage: "linear-gradient(180deg,transparent 0,#000 12%,#000 88%,transparent 100%)" }}><span style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-((p0 % 10) * h)}px)`, filter: flouV(Math.min(16, vit * 0.3)) }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => <span key={i} style={{ display: "block", height: h, lineHeight: `${h}px` }}>{d}</span>)}</span></span>); };
  return <div style={{ fontFamily: CHIFFRE, fontWeight: 700, fontSize: 104, letterSpacing: "-0.03em", color: ENCRE, height: h, display: "flex" }}>{dix ? col(dix, 0, "d") : null}{col(un, 1, "u")}</div>;
};
const Courbe: React.FC<{ pts: number[]; u: number; k: number }> = ({ pts, u, k }) => {
  const t = useT(), w = 316, h = 54, P = pts.map((v, i) => [(i / (pts.length - 1)) * w, h - v * h]), d = P.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = P[i - 1], m = (a + x) / 2; return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join(" "), [fx, fy] = P[P.length - 1], on = q(u, 0.94, 1, lin), o1 = ((t * 0.8 + k * 0.27) % 1);
  if (u <= 0) return null;
  return (<svg width={w} height={h + 12} style={{ overflow: "visible", display: "block" }}><defs><linearGradient id={`c7${k}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={ROUGE} stopOpacity="0" /><stop offset="1" stopColor={ROUGE} stopOpacity=".17" /></linearGradient></defs>
    <g style={{ clipPath: `inset(-30px ${(1 - u) * w}px -20px -10px)` }}><path d={`${d}L${w} ${h + 10}L0 ${h + 10}Z`} fill={`url(#c7${k})`} /><path d={d} fill="none" stroke={ROUGE} strokeWidth="3.300" strokeLinecap="round" /></g>
    {on > 0 ? <g opacity={on}><circle cx={fx} cy={fy} r={7 + 13 * o1} fill={alpha(ROUGE, 0.2 * (1 - o1))} /><circle cx={fx} cy={fy} r="11.500" fill={alpha(ROUGE, 0.17)} /><circle cx={fx} cy={fy} r="5.800" fill={ROUGE} /></g> : null}</svg>);
};

/** 21,75–26 s : la ligne d'avancement s'épaissit en bandeau, les cartes se déplient dessous. À la fin le noir coule sur tout. */
export const Tableau: React.FC = () => {
  const t = useT(), noir = t > 25.5, bn = cadre(t), b = noir ? cadre(25.5) : bn, p0 = poser(b, BASE), W = bn[2] - bn[0];
  const bord = coulee(t), sous = noir && bord > 640 ? bord - 12 : b[1], bc = noir ? [b[0], sous, b[2], piste(t, [[25.5, b[3]], [25.8, b[3]], [25.9, 950], [25.933, 941], [25.967, 933], [26, 928], [26.067, 923]])[0], b[4]] : b;
  const reste = 1 - q(t, 25.8, 25.93, E.doux), rc = sous > b[1] ? `0 0 ${b[4]}px ${b[4]}px` : b[4], vide = bc[3] <= bc[1] + 2;
  // le bandeau : de la ligne d'avancement au haut de la carte
  const [lx0, ly0, lx1, ly1] = piste(t, [[21.76, 445, 319, 446, 324], [21.82, 425, 317, 510, 331], [21.9, 386, 313, 772, 360], [21.95, 306, 306, 1080, 406], [22.0, 231, 301, 1372, 456], [22.05, 186, 295, 1640, 490], [22.1, b[0], b[1], b[2] + 4, b[1] + 220 * p0.s]]);
  const front = q(t, 21.8, 22.1, lin), sortie = 1 - q(t, 25.72, 25.92, E.doux), entete = q(t, 22.22, 22.5) * sortie;
  const pose = t >= 22.1, bas = noir ? coulee(t) - 22 : pose ? b[1] + 220 * p0.s : ly1;
  const rayon = b[4];
  return (<>
    {vide || t < 22.055 ? null : <div style={{ ...boite(bc), borderRadius: rc, background: melange("#ffffff", "#f0f0f3", q(t, 22.06, 22.24, E.doux)), boxShadow: OMBRE_CARTE }} />}
    <div style={{ ...boite(bc), borderRadius: rc, overflow: "hidden", display: vide ? "none" : undefined }}><div style={{ position: "absolute", left: -b[0], top: -sous, width: 1920, height: 1080 }}>
      <div style={{ position: "absolute", inset: 0, ...p0 }}>
        {CARTES.map((c, i) => {
          const d = 22.0 + i * 0.03, n = q(t, d, d + 0.13, E.doux), g = 166 + i * 403, bl = q(t, 24.18 + i * 0.11, 24.5 + i * 0.11), v = q(t, 22.66 + i * 0.11, 22.9 + i * 0.11);
          return n <= 0 ? null : (
            <div key={c.nom} style={{ position: "absolute", left: g, top: 530, width: 380, height: 419, borderRadius: 28, background: "#fff", maskImage: n < 1 ? `linear-gradient(180deg,#000 ${n * 125 - 25}%,transparent ${n * 125}%)` : undefined, boxShadow: "0 1px 3px rgba(40,34,44,.05)", fontFamily: CARTE }}>
              <div style={{ position: "absolute", left: 31, top: 30, width: 42, height: 42, borderRadius: 12, background: c.fond, color: "#fff", display: "grid", placeItems: "center" }}>{c.icone}</div>
              <div style={{ position: "absolute", left: 87, top: 29, fontWeight: 600, fontSize: 33, lineHeight: "44px", letterSpacing: "-0.012em", color: ENCRE }}>{c.nom}</div>
              <div style={{ position: "absolute", right: 25, top: 32, height: 40, borderRadius: 22, background: "#e6f4ea", color: "#1f8a4c", fontWeight: 600, fontSize: 22, display: "flex", alignItems: "center", gap: 7, padding: "0 14px 0 11px", opacity: v, transform: `scale(${mix(0.6, 1, v)})` }}><Check size={20} strokeWidth={3.4} />Fait</div>
              <div style={{ position: "absolute", left: 33, top: 91, fontWeight: 500, fontSize: 21, letterSpacing: "0.045em", lineHeight: "28px", color: "#8c8a90" }}>{c.mention}</div>
              <div style={{ position: "absolute", left: 29, top: 116 }}><Compte n={c.n} a={22.14 + i * 0.07} /></div>
              <div style={{ position: "absolute", left: 32, top: 236, opacity: 1 - q(t, 25.88, 25.99, E.doux) }}><Courbe pts={c.pts} u={q(t, 22.52 + i * 0.13, 23.0 + i * 0.13, E.doux)} k={i} /></div>
              <div style={{ position: "absolute", left: 32, top: 311, width: 316, height: 80, borderRadius: 16, border: "1.5px solid #ecebef", boxSizing: "border-box", padding: "10px 17px", opacity: bl * reste, transform: `translateY(${(1 - bl) * 14}px)`, filter: bl < 0.95 ? `blur(${(1 - bl) * 8}px)` : undefined }}><div style={{ fontSize: 21, fontWeight: 500, lineHeight: "27px", color: "#8c8a90" }}>Pour vous, ce matin</div><div style={{ fontSize: 25, fontWeight: 600, lineHeight: "30px", letterSpacing: "-0.01em", color: ENCRE, whiteSpace: "nowrap" }}>{c.pied}</div></div>
            </div>);
        })}
      </div>
    </div>
    </div>
    {/* bandeau noir et rouge */}
    <div style={{ ...(noir ? boite([bn[0], bn[1], bn[2], Math.max(bas, bn[1] + 60), 0]) : pose ? boite(b) : { position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }), ...(noir ? { borderRadius: `${bn[4]}px ${bn[4]}px 0 0` } : {}), overflow: "hidden" }}>
      <div style={{ position: "absolute", ...(pose ? { left: 0, top: 0, width: W, height: bas - (noir ? bn[1] : b[1]) } : { left: lx0, top: ly0, width: lx1 - lx0, height: ly1 - ly0, borderRadius: `${mix(2, rayon, front ** 3)}px ${mix(2, rayon, front ** 3)}px 0 0`, clipPath: "inset(-20% -60px -20% 0)" }) }}>
        <div style={{ position: "absolute", inset: 0, background: "#08080a" }} />
        <AbsoluteFill style={{ background: `radial-gradient(37% ${noir ? "330px" : "150%"} at 81% ${noir ? "106px" : "48%"}, #6a0c19 0%, #4a0913 32%, rgba(30,6,11,.6) 64%, rgba(8,8,10,0) 100%)`, opacity: q(t, 21.95, 22.25, E.doux) * (1 - q(t, 25.7, 25.92, E.doux)) }} />
        {!pose ? <><div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: "72%", background: "linear-gradient(90deg,rgba(213,19,42,0),rgba(150,14,32,.75) 55%,#d5132a 88%,#e2213a 100%)", borderRadius: "inherit" }} />
          <div style={{ position: "absolute", top: -(ly1 - ly0) * 0.12, bottom: -(ly1 - ly0) * 0.12, right: -34, width: 70, background: "radial-gradient(closest-side,rgba(226,33,58,.95),rgba(226,33,58,.5) 55%,rgba(226,33,58,0))", filter: "blur(7px)" }} /></> : null}
        {t > 21.86 && t < 22.16 ? <div style={{ position: "absolute", left: -(pose ? b[0] : lx0), top: -(pose ? b[1] : ly0), width: 0, height: 0 }}><Ligne x={b[0] + 104} base={b[1] + 84} texte="Votre entreprise" taille={35} chasse={-0.04} couleur="#fff" masque={false} lettre={t < 22.015 ? undefined : (i) => { const v = borne((t - 22.015 - i * 0.004) / 0.075); return { y: v * v * 46, o: 1 - v }; }} /></div> : null}
        {t < 22.35 && pose ? <AbsoluteFill style={{ background: "linear-gradient(90deg,rgba(213,19,42,0) 45%,rgba(190,16,38,.8) 90%,#d5132a)", opacity: 0.6 * (1 - q(t, 22.1, 22.24, E.doux)) }} /> : null}
      </div>
    </div>
    {/* contenu du bandeau */}
    {entete > 0 ? <div style={{ position: "absolute", inset: 0, ...p0, opacity: borne(entete * 1.4), fontFamily: CARTE, color: "#fff" }}>
      <div style={{ position: "absolute", left: 303, top: 312, fontWeight: 700, fontSize: 36, lineHeight: "48px", letterSpacing: "-0.01em", transform: `translateX(${(1 - q(t, 22.3, 22.6)) * -40}px)`, opacity: q(t, 22.34, 22.5, lin) }}>Omega</div>
      <div style={{ position: "absolute", left: 184, top: 381, fontWeight: 700, fontSize: 48, lineHeight: "58px", letterSpacing: "-0.012em", whiteSpace: "nowrap", transform: `translateY(${(1 - q(t, 22.24, 22.54)) * 26}px)` }}>Cette nuit, de 22 h à 6 h</div>
      <div style={{ position: "absolute", left: 185, top: 440, fontWeight: 500, fontSize: 26, lineHeight: "34px", color: "#a3a0a6", whiteSpace: "nowrap", transform: `translateY(${(1 - q(t, 22.3, 22.6)) * 26}px)` }}>Banque · Mails · Factures · Stock · Clients · Documents · Trésorerie</div>
    </div> : null}
    {t > 22.04 && sortie > 0 ? <div style={{ position: "absolute", inset: 0, ...p0, opacity: sortie * q(t, 22.04, 22.17, E.doux) }}>
      <div style={{ position: "absolute", left: 1563, top: 322, width: 140, height: 140, borderRadius: 34, background: "linear-gradient(160deg,#1a1719,#0b0a0b)", border: `3px solid ${ROUGE}`, boxSizing: "border-box", display: "grid", placeItems: "center", transform: `rotate(${mix(-13, -6, q(t, 22.04, 22.4))}deg) scale(${mix(0.86, 1, q(t, 22.04, 22.3))})`, boxShadow: `0 0 34px ${alpha(ROUGE, 0.65)}, 0 0 90px ${alpha(ROUGE, 0.35)}` }}><Moon size={70} color="#fff" fill="#fff" strokeWidth={1.5} /></div>
    </div> : null}
    {t > 22.4 && entete > 0 ? <div style={{ position: "absolute", inset: 0, ...p0, opacity: entete }}><div style={{ position: "absolute", left: 202, top: 304 }}><Tuile3 c={66} halo={0.5} /></div></div> : null}
  </>);
};

/** 25,5–26,1 s : le bord bas du noir, ondulé et doux, qui descend sur les cartes puis sur l'image. */
export const Coulee: React.FC = () => {
  const t = useT(), b = cadre(t), y = coulee(t), lie = mix(34, 78, q(t, 25.7, 25.86, E.doux)), h = lie + 6, w = b[2] - b[0], am = 8 * q(t, 25.52, 25.7, E.doux), n = 48;
  const bord = Array.from({ length: n + 1 }, (_, i) => { const x = (i / n) * w; return `L${(w - x).toFixed(1)} ${(h - 6 + am * Math.sin((w - x) / 62 + t * 5) * (0.75 + 0.25 * Math.sin((w - x) / 240 + t * 3))).toFixed(1)}`; }).join("");
  return (<div style={{ position: "absolute", left: b[0], top: y - h + 6, width: w, height: h + 26, overflow: "hidden" }}>
    <svg width={w} height={h + 26} style={{ position: "absolute", left: 0, top: 0, filter: "blur(5.5px)" }}><defs><linearGradient id="coul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#08080a" stopOpacity={0} /><stop offset={(lie - 26) / (h + 8)} stopColor="#08080a" stopOpacity="1" /></linearGradient></defs><path d={`M-20 0H${w + 20}V${h - 6}${bord}L-20 ${h - 6}Z`} fill="url(#coul)" /></svg>
  </div>);
};

/** 22–25,75 s : « Tout ce qui revient, chaque jour. » puis, lettre à lettre et en rouge, « Déjà fait. » */
export const TitreTableau: React.FC = () => {
  const t = useT(); if (t < 21.98 || t > 25.8) return null;
  const A = "Tout ce qui revient, chaque jour.", B = "Déjà fait.", u = q(t, 23.5, 23.76, E.recul), s = mix(1, 0.885, u), y = mix(184, 80, u), z = 1 + 0.0035 * (t - 22), o1 = q(t, 25.26, 25.5, E.doux), o2 = q(t, 25.32, 25.57, E.doux), g = q(t, 23.68, 24.0, E.doux) * (1 - q(t, 24.05, 24.6, E.doux)), w = mesurer(B, { taille: 131, graisse: 600, chasse: -0.053, police: INTER }).w, tete = 960 - w / 2 + w * q(t, 23.7, 24.0, lin);
  return (<div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: "960px 120px" }}>
    <div style={{ position: "absolute", left: 960, top: y, width: 0, height: 0, transform: `scale(${s})` }}><Ligne x={0} ancre="c" base={0} texte={A} taille={80} chasse={-0.04} lettre={monteLettres(t, 21.97, 80, 0.0095)} style={efface(o1, 1, 9)} /></div>
    {g > 0 ? <div style={{ position: "absolute", left: tete - 330, top: 20, width: 560, height: 300, background: `radial-gradient(closest-side,${alpha(ROUGE, 0.24)},${alpha(ROUGE, 0)})`, opacity: g }} /> : null}
    {t > 23.66 ? <Ligne x={960} ancre="c" base={213} texte={B} taille={131} couleur={ROUGE} lettre={monteLettres(t, 23.68, 131, 0.021)} style={efface(o2, 1, 9)} /> : null}
  </div>);
};
void flouV;
