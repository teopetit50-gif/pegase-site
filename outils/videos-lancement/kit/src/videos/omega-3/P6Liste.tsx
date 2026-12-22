import React from "react";
import { Boxes, Check, Contact, FileText, FolderOpen, Inbox, Landmark, LineChart } from "lucide-react";
import { alpha, CARTE, E, INTER, melange, mix } from "../../kit/theme";
import { boite, borne, efface, flouV, impulsion, lin, Ligne, mesurer, monte, piste, q, useT } from "./base";
import { cadre } from "./cadre";
import { ENCRE, OMBRE_CARTE, ROUGE, Tuile3, VOILE } from "./objets";

/** Glissement lent de toute la scène vers le haut, comme sur la référence. */
export const montee = (t: number) => piste(t, [[16.6, 5], [17.6, 0], [18.9, -21], [19.4, -30], [20.9, -55], [21.8, -66]])[0];
/** La ligne d'avancement, en fraction de la carte. */
export const avance = (t: number) => piste(t, [[16.433, 0], [16.533, 0.03], [16.783, 0.07], [17.033, 0.12], [17.533, 0.2], [18.033, 0.28], [18.533, 0.36], [18.866, 0.42], [19.233, 0.47], [19.733, 0.55], [20.233, 0.635], [20.733, 0.715], [20.983, 0.77], [21.066, 0.85], [21.2, 1]])[0];

type L = { nom: string; icone: React.ReactNode; fond: string; n: string; mot: string; a: number; z: number; vue: (u: number) => React.ReactNode };
const I = 34, W = 1035;
const courbe = (pts: number[], w: number, h: number) => { const p = pts.map((v, i) => [(i / (pts.length - 1)) * w, h - v * h]); return p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = p[i - 1], m = (a + x) / 2; return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join(" "); };
const Trace: React.FC<{ u: number; pts: number[]; w: number; h: number; c?: string }> = ({ u, pts, w, h, c = ROUGE }) => {
  const t = useT(), d = courbe(pts, w, h), k = Math.min(pts.length - 1.001, u * (pts.length - 1)), i = Math.floor(k), f = k - i, e = f * f * (3 - 2 * f), y = h - mix(pts[i], pts[i + 1], e) * h, x = (k / (pts.length - 1)) * w;
  return (<svg width={w} height={h + 16} style={{ overflow: "visible", display: "block" }}><defs><linearGradient id={`tr${w}${c.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity=".2" /><stop offset="1" stopColor={c} stopOpacity=".02" /></linearGradient></defs>
    <g style={{ clipPath: `inset(-30px ${w - x}px -30px -10px)` }}><path d={`${d}L${w} ${h + 14}L0 ${h + 14}Z`} fill={`url(#tr${w}${c.slice(1)})`} /><path d={d} fill="none" stroke={c} strokeWidth="3.2" strokeLinecap="round" /></g>
    {u > 0.02 ? <><circle cx={x} cy={y} r={11 + 2 * Math.sin(t * 6)} fill={alpha(ROUGE, 0.18)} /><circle cx={x} cy={y} r="5.500" fill={ROUGE} stroke="#fff" strokeWidth="1.500" /></> : null}</svg>);
};
const pas = (u: number, i: number, n: number) => { const x = borne(u * (n + 1.2) * 0.8 - i * 0.8); return E.arrivee(x); };
const PREMIERE: L[] = [
  { nom: "Banque", icone: <Landmark size={I} />, fond: "linear-gradient(180deg,#2b2a2c,#111012)", n: "9", mot: "lignes rapprochées", a: 16.563, z: 16.933, vue: (u) => <div style={{ display: "flex", gap: 8 }}>{["#111012", "#d5132a", "#ff8a72", "#e8b04a"].map((c, i) => <div key={c} style={{ width: 27, height: 50, borderRadius: 7, background: c, display: "grid", placeItems: "center", color: "#fff", transform: `translateY(${(1 - pas(u, i, 4)) * 22}px) scale(${pas(u, i, 4)})` }}><Check size={16} strokeWidth={3.6} /></div>)}</div> },
  { nom: "Mails", icone: <Inbox size={I} />, fond: "linear-gradient(180deg,#e4263c,#c60d25)", n: "3", mot: "réponses rédigées", a: 17.238, z: 17.598, vue: (u) => <div style={{ display: "flex" }}>{["#f3c6a4", "#b9cdf2", "#d9c3f0"].map((c, i) => <div key={c} style={{ width: 48, height: 48, borderRadius: 30, background: c, border: "3px solid #fff", marginLeft: i ? -13 : 0, display: "grid", placeItems: "center", color: ["#9a5a2c", "#3f66b4", "#7a4bb0"][i], transform: `scale(${pas(u, i, 3)})`, boxSizing: "border-box" }}><Inbox size={22} strokeWidth={2.4} /></div>)}</div> },
  { nom: "Factures", icone: <FileText size={I} />, fond: "linear-gradient(180deg,#ff6a3c,#ef3a12)", n: "12", mot: "factures lues", a: 17.903, z: 18.263, vue: (u) => <div style={{ display: "flex", gap: 7 }}>{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ width: 25, height: 33, borderRadius: 5, background: "#fff", border: "2px solid #dcd8d2", boxSizing: "border-box", position: "relative", transform: `translateY(${(1 - pas(u, i, 6)) * 20}px)`, opacity: pas(u, i, 6) }}><div style={{ position: "absolute", left: 4, right: 4, top: 7, height: 2.5, background: ROUGE }} /><div style={{ position: "absolute", left: 4, right: 7, top: 13, height: 2.5, background: "#c9c4bd" }} /><div style={{ position: "absolute", left: 4, right: 4, top: 19, height: 2.5, background: "#c9c4bd" }} /></div>)}</div> },
  { nom: "Stock", icone: <Boxes size={I} />, fond: "linear-gradient(180deg,#2b2a2c,#111012)", n: "1", mot: "commande prête", a: 18.568, z: 18.913, vue: (u) => <Trace u={u} pts={[0.12, 0.16, 0.14, 0.36, 0.34, 0.48, 0.5, 0.85]} w={212} h={38} c="#161517" /> },
];
const SECONDE: L[] = [
  { nom: "Clients", icone: <Contact size={I} />, fond: "linear-gradient(180deg,#e4263c,#c60d25)", n: "8", mot: "messages rédigés", a: 19.213, z: 19.543, vue: (u) => <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 48 }}>{Array.from({ length: 8 }, (_, i) => <div key={i} style={{ width: 11, height: mix(8, 14 + i * 4.6, pas(u, i, 8)), borderRadius: 5, background: melange("#ff9d8c", ROUGE, i / 7) }} />)}</div> },
  { nom: "Documents", icone: <FolderOpen size={I} />, fond: "linear-gradient(180deg,#2b2a2c,#111012)", n: "Classés", mot: "à l’arrivée", a: 19.858, z: 20.213, vue: (u) => <div style={{ display: "flex" }}>{["#e6f1ff", "#e2f6e8", "#fdecee", "#efe8fb"].map((c, i) => <div key={c} style={{ width: 48, height: 48, borderRadius: 30, background: c, border: "3px solid #fff", marginLeft: i ? -9 : 0, display: "grid", placeItems: "center", color: ["#2f7de0", "#1f9a55", ROUGE, "#7a4bd0"][i], transform: `scale(${pas(u, i, 4)})`, boxSizing: "border-box" }}><FileText size={21} strokeWidth={2.4} /></div>)}</div> },
  { nom: "Trésorerie", icone: <LineChart size={I} />, fond: "linear-gradient(180deg,#ff6a3c,#ef3a12)", n: "À jour", mot: "chaque matin", a: 20.523, z: 20.878, vue: (u) => <Trace u={u} pts={[0.05, 0.1, 0.09, 0.28, 0.27, 0.4, 0.38, 0.55, 0.53, 0.68, 0.66, 0.92]} w={262} h={40} /> },
];

/** Une ligne : dormante, puis allumée (cadre, balayage rose, onde sur la coche), puis rangée. */
const Rang: React.FC<{ l: L; naissance: number }> = ({ l, naissance }) => {
  const t = useT(), on = q(t, l.a, l.a + 0.08, E.doux), teint = q(t, l.a + 0.07, l.a + 0.15, E.doux), ok = q(t, l.z, l.z + 0.13), range = q(t, l.z + 0.04, l.z + 0.14, E.doux), actif = on * (1 - range), u = borne((t - l.a - 0.07) / 0.27), det = q(t, l.a + 0.1, l.a + 0.26), bal = q(t, l.a, l.a + 0.19, lin), o1 = impulsion(t, l.z - 0.02, 0.05, 0.1), an = borne((t - l.z) / 0.21);
  const gris = mix(0.42, 1, teint);
  return (
    <div style={{ position: "absolute", inset: 0, borderRadius: 24, background: on < 0.01 ? "#fbf9f7" : melange("#f7f5f3", "#ffffff", actif), boxShadow: actif > 0.01 ? `0 0 0 2px rgba(222,217,211,${actif}), 0 12px 28px rgba(60,48,36,${0.1 * actif})` : undefined, fontFamily: INTER, opacity: naissance }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 24 }}>{bal > 0 && bal < 1 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: mix(-420, W, bal), width: 420, background: `linear-gradient(90deg,${alpha(ROUGE, 0)},${alpha(ROUGE, 0.13)},${alpha(ROUGE, 0)})` }} /> : null}</div>
      <div style={{ position: "absolute", left: 32, top: 22, width: 64, height: 64, borderRadius: 16, background: l.fond, color: "#fff", display: "grid", placeItems: "center", opacity: gris, filter: teint < 1 ? `saturate(${mix(0.35, 1, teint)})` : undefined }}>{l.icone}</div>
      <div style={{ position: "absolute", left: 120, top: 26, fontSize: 40, lineHeight: "54px", fontWeight: 600, letterSpacing: "-0.042em", color: on < 0.02 ? "#bdb9b3" : melange("#85817b", ENCRE, actif) }}>{l.nom}</div>
      <div style={{ position: "absolute", left: 356, top: 0, height: 108, display: "flex", alignItems: "center", opacity: on }}>{u > 0 ? l.vue(u) : null}</div>
      <div style={{ position: "absolute", right: 98, top: 29, fontSize: 32, lineHeight: "48px", letterSpacing: "-0.03em", fontWeight: 500, color: "#8b8883", whiteSpace: "nowrap", opacity: det, transform: `translateY(${(1 - det) * 26}px)`, filter: flouV((1 - det) * 4) }}><b style={{ color: ENCRE, fontWeight: 700 }}>{/^\d+$/.test(l.n) ? Math.round(+l.n * q(t, l.a + 0.09, l.a + 0.25, E.doux)) : l.n}</b> {l.mot}</div>
      {an > 0 && an < 1 ? <div style={{ position: "absolute", left: W - 54 - 24 - 36 * an, top: 30 - 36 * an, width: 48 + 72 * an, height: 48 + 72 * an, borderRadius: 90, border: `2.5px solid ${alpha(ROUGE, 0.7 * (1 - an))}`, boxSizing: "border-box" }} /> : null}
      {on > 0 && ok < 1 ? <svg width="48" height="48" viewBox="0 0 48 48" style={{ position: "absolute", left: W - 78, top: 30, opacity: on * (1 - ok), transform: `rotate(${(t - l.a) * 560}deg)` }}><circle cx="24" cy="24" r="19" fill="none" stroke="#ece8e3" strokeWidth="4" /><circle cx="24" cy="24" r="19" fill="none" stroke={ROUGE} strokeWidth="4" strokeLinecap="round" strokeDasharray={`${22 + 98 * borne((t - l.a - 0.04) / (l.z - l.a - 0.06)) ** 1.4} 200`} /></svg> : null}
      {ok > 0 ? <div style={{ position: "absolute", left: W - 78, top: 30, width: 48, height: 48, borderRadius: 30, background: "#141315", display: "grid", placeItems: "center", transform: `scale(${ok * (1 + 0.16 * o1)})` }}><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 12.800L10 17.500L19.200 7.200" fill="none" stroke="#fff" strokeWidth="3.300" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${q(t, l.z + 0.03, l.z + 0.13, E.doux)} 2`} /></svg></div> : null}
    </div>
  );
};

const Etat: React.FC = () => {
  const t = useT(), u1 = q(t, 19.34, 19.46, E.doux), u2 = q(t, 21.1, 21.32, E.recul), H = 50, mots = ["En cours…", "Presque fini", "Terminé"], w = [180, 208, 162], L_ = mix(mix(w[0], w[1], u1), w[2], u2), k = u1 + u2, pop = q(t, 16.02, 16.2), rond = 1 - q(t, 21.12, 21.24, lin);
  return (<div style={{ position: "absolute", right: 46, top: 47, width: L_, height: H, borderRadius: 26, background: VOILE, overflow: "hidden", opacity: borne(pop * 1.5) * (1 - q(t, 21.79, 21.87, E.doux)), transform: `scale(${mix(0.8, 1, pop)})`, boxShadow: u2 > 0 && u2 < 1 ? `0 0 0 ${8 * u2}px ${alpha(ROUGE, 0.1 * (1 - u2))}` : undefined }}>
    <div style={{ position: "absolute", left: 21, top: 15, width: 20, height: 20 }}>{rond > 0 ? <svg width="20" height="20" viewBox="0 0 20 20" style={{ transform: `rotate(${t * 430}deg)`, opacity: rond }}><circle cx="10" cy="10" r="8" fill="none" stroke={alpha(ROUGE, 0.2)} strokeWidth="2.400" /><path d="M10 2A8 8 0 0 1 18 10" fill="none" stroke={ROUGE} strokeWidth="2.400" strokeLinecap="round" /></svg> : null}{u2 > 0 ? <Check size={22} strokeWidth={3.4} color={ROUGE} style={{ position: "absolute", left: -1, top: -1, transform: `scale(${u2})` }} /> : null}</div>
    <div style={{ position: "absolute", left: 50, top: 0, transform: `translateY(${-k * H}px)`, filter: flouV(3 * (Math.sin(Math.PI * u1) + Math.sin(Math.PI * u2))), fontFamily: INTER, fontWeight: 600, fontSize: 24, letterSpacing: "-0.025em", color: ROUGE, whiteSpace: "nowrap" }}>{mots.map((m) => <div key={m} style={{ height: H, lineHeight: `${H - 1}px` }}>{m}</div>)}</div>
  </div>);
};

/** 16–21,95 s : la carte de liste. `devoile_` : part déjà dévoilée depuis la droite (elle recouvre la barre de demande). */
export const Carte6: React.FC<{ vue: number; sans?: boolean }> = ({ vue, sans }) => {
  const t = useT(), b = cadre(t), z = t > 21.7 ? 1 : (b[2] - b[0]) / 1120, r2 = q(t, 19.03, 19.19, E.recul), fin = q(t, 21.96, 22.0, lin), part = 1 - q(t, 21.8, 21.87, E.doux), etq = (s: string) => <div style={{ height: 34, lineHeight: "34px" }}>{s}</div>;
  const bord = { maskImage: `linear-gradient(90deg,transparent ${mix(106, -8, vue) - 1}%,#000 ${mix(106, -8, vue) + 3.5}%)` };
  return (<>
    {sans ? null : <div style={{ ...boite(b), background: "#fff", boxShadow: OMBRE_CARTE }} />}
    <div style={{ ...boite(b), overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1120, height: 900, transform: `scale(${z})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, ...(vue < 1 ? bord : {}) }}>
          <div style={{ position: "absolute", left: 43, top: 50, opacity: part }}><Tuile3 c={44} halo={0} /></div>
          <div style={{ position: "absolute", left: 104, top: 49, fontFamily: INTER, fontWeight: 600, fontSize: 35, lineHeight: "46px", letterSpacing: "-0.04em", color: ENCRE }}>Votre entreprise</div>
          <div style={{ position: "absolute", left: 47, top: 106, width: 1027, height: 4, borderRadius: 4, background: "#f0eeeb" }} />
          <div style={{ position: "absolute", left: 47, top: 126, height: 34, overflow: "hidden", fontFamily: INTER, fontWeight: 600, fontSize: 21, letterSpacing: "0.06em", color: "#9a948c", opacity: part }}><div style={{ transform: `translateY(${-34 * r2}px)`, filter: flouV(4 * Math.sin(Math.PI * r2)) }}>{etq("CETTE NUIT")}{etq("ET LE SUIVI")}</div></div>
          {PREMIERE.map((l, i) => {
            const s = q(t, 19.09 + i * 0.062, 19.215 + i * 0.062, E.doux), der = i === 3, ra = q(t, 21.955 + i * 0.03, 21.995 + i * 0.03, lin);
            return (<div key={l.nom} style={{ position: "absolute", left: 43, top: 178 + i * 123.5, width: W, height: 108, overflow: s > 0 && s < 1 ? "hidden" : undefined, borderRadius: 24, opacity: der ? 1 - s : 1, clipPath: ra > 0 ? `inset(${ra * 100}% 0 0 0)` : undefined, transform: der && s > 0 ? `translateY(${-s * 30}px)` : undefined }}>
              {s < 1 ? <div style={{ position: "absolute", inset: 0, transform: s > 0 && !der ? `translateY(${-s * 108}px)` : undefined, filter: s > 0 ? flouV(5 * Math.sin(Math.PI * s)) : undefined }}><Rang l={l} naissance={1} /></div> : null}
              {s > 0 && !der ? <div style={{ position: "absolute", inset: 0, transform: s < 1 ? `translateY(${(1 - s) * 108}px)` : undefined, filter: s < 1 ? flouV(5 * Math.sin(Math.PI * s)) : undefined }}><Rang l={SECONDE[i]} naissance={1} /></div> : null}
            </div>);
          })}
        </div>
        <Etat />
      </div>
    </div>
    {/* la ligne d'avancement, tête lumineuse */}
    {t > 16.42 && fin < 1 ? <Avance b={b} z={z} o={1 - fin} /> : null}
  </>);
};
const Avance: React.FC<{ b: number[]; z: number; o: number }> = ({ b, z, o }) => {
  const t = useT(), u = avance(t), w = 1027 * z * u, x = b[0] + 47 * z, y = b[1] + 106 * z, fl = impulsion(t, 21.18, 0.06, 0.2);
  return (<div style={{ position: "absolute", left: x, top: y, opacity: o }}>
    <div style={{ width: w, height: 4 * z, borderRadius: 4, background: `linear-gradient(90deg,${alpha(ROUGE, 0.55)},${ROUGE} 40%)` }} />
    <div style={{ position: "absolute", left: w - 7, top: 2 * z - 7, width: 14, height: 14, borderRadius: 9, background: ROUGE, boxShadow: `0 0 ${12 + 44 * fl}px ${4 + 16 * fl}px ${alpha("#ff4a5c", 0.45 + 0.4 * fl)}` }} />
  </div>);
};

/** Les titres mot à mot, un par ligne allumée. */
export const TitreListe: React.FC = () => {
  const t = useT(), T1 = 100, T2 = 90, P1 = "Banque. Mails. Factures. Stock.", P2 = "Clients. Documents. Trésorerie.", dy = montee(t), m = (x: number) => mesurer(P1, { taille: x, graisse: 600, chasse: -0.05, police: INTER }).w, k1 = Math.min(1, 1040 / m(T1)) * T1, k2 = Math.min(1, 1090 / mesurer(P2, { taille: T2, graisse: 600, chasse: -0.05, police: INTER }).w) * T2;
  return (<div style={{ position: "absolute", inset: 0, transform: `translateY(${dy}px)` }}>
    {t < 19.37 ? <Ligne x={960} ancre="c" base={219} texte={P1} taille={k1} chasse={-0.05} lettre={monte(t, [16.585, 17.245, 17.91, 18.575], k1, { lettre: 0.022, duree: 0.26 })} style={efface(q(t, 19.03, 19.355, E.doux), 1, 9)} /> : null}
    {t > 19.24 && t < 21.99 ? <Ligne x={960} ancre="c" base={217} texte={P2} taille={k2} chasse={-0.05} lettre={monte(t, [19.28, 19.865, 20.53], k2, { lettre: 0.018, duree: 0.26 })} style={efface(q(t, 21.8, 21.98, E.doux), -1, 3)} /> : null}
  </div>);
};

/** Le trajet de la tuile : bouton → droite → derrière la carte → gauche → descend la liste → remonte → redescend → file vers le bandeau. [x, y, côté] (centre) */
export const trajetTuile = (t: number) => piste(t, [[15.96, 1546, 700, 84], [16.05, 1541, 690, 106], [16.1, 1557, 684, 104], [16.15, 1607, 678, 103], [16.2, 1652, 692, 102], [16.25, 1646, 714, 102], [16.3, 1584, 740, 102], [16.36, 1440, 700, 102], [16.44, 480, 560, 102], [16.5, 352, 526, 102], [16.58, 330, 522, 102],
  // à chaque ligne finie, la tuile glisse vers la suivante et l'attend
  [16.913, 330, 522, 104], [16.95, 330, 537, 104], [17.033, 330, 585, 104], [17.116, 330, 626, 104], [17.2, 330, 634, 104], [17.533, 330, 630, 104], [17.616, 330, 662, 104], [17.7, 330, 706, 104], [17.783, 330, 740, 104], [17.866, 330, 746, 104], [18.203, 330, 742, 104], [18.283, 330, 775, 104], [18.366, 330, 819, 104], [18.45, 330, 850, 104], [18.533, 330, 855, 104],
  [18.84, 330, 850, 104], [18.92, 330, 836, 103], [18.97, 330, 790, 102], [19.05, 330, 650, 102], [19.1, 330, 581, 101], [19.15, 330, 525, 100], [19.2, 330, 487, 100], [19.3, 330, 480, 99], [19.493, 330, 480, 98], [19.566, 330, 497, 98], [19.65, 330, 541, 98], [19.733, 330, 581, 98], [19.816, 330, 589, 97], [20.163, 330, 587, 95], [20.233, 330, 618, 94], [20.316, 330, 662, 78], [20.4, 330, 698, 66], [20.483, 330, 702, 65], [21.2, 330, 702, 65], [21.75, 328, 690, 66],
  [21.85, 297, 680, 66], [21.9, 254, 655, 66], [21.95, 163, 577, 68], [22, 108, 456, 70], [22.05, 95, 370, 71], [22.1, 95, 331, 72], [22.22, 99, 319, 71], [22.3, 115, 320, 69], [22.4, 176, 324, 67], [22.5, 203, 325, 66]]);
export const TuileActrice: React.FC = () => {
  const t = useT(), [x, y, c] = trajetTuile(t), [xa, ya] = trajetTuile(t - 1 / 60), flou = t > 21.84 ? Math.min(6.5, Math.hypot(x - xa, y - ya) * 0.16) : 0, naissance = q(t, 15.96, 16.12), ouvre = q(t, 16.0, 16.16);
  return <div style={{ position: "absolute", left: x - c / 2, top: y - c / 2, transform: `scale(${mix(0.86, 1, naissance)})`, filter: flou > 0.5 ? `blur(${flou}px)` : undefined }}><Tuile3 c={c} ouvre={ouvre} style={{ borderRadius: mix(c / 2, c * 0.235, naissance) }} /></div>;
};
void CARTE;
