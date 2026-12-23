import { CalendarDays, FileText, Landmark, Package, Truck, type LucideIcon } from "lucide-react";
import React from "react";
import { freine, part } from "../../kit/Mouvement";
import { Boule, choix, teint, texte } from "../../kit/Nuit";
import { E, GEIST, mix, p, useF } from "../../kit/theme";
import { abs, D, Gros, lin, Phrase, Scene, va, vient } from "./monde";
import { Gelule } from "./donnees";

/* ═══ 22 et 23 · Evey 1131 à 1215 ═══ les fils s'étendent depuis la règle jusqu'aux bords ; la lumière file dans un fil, puis dans un autre. Ensuite la
   règle se referme en sceau, la coche se trace. Fils de 2 px, bleu clair, sans halo. */
const FILS = [[1672, 226, 1760], [1752, 112, 1850], [1862, -20, 1960]].flatMap(([x, y, d]) => [1, -1].map((k) => { const Y = (v: number) => (k > 0 ? v : 1080 - v); return `M1290 540 H${x - 170} C ${x - 20} ${Y(540)}, ${x} ${Y(y + 210)}, ${x} ${Y(y + 150)} C ${x} ${Y(y + 60)}, ${d - 60} ${Y(y)}, ${d} ${Y(y)} H2100`; })).concat(["M1290 540 H2100"]);
/** [fil, côté, départ] : jamais plus de deux à la fois. */
const PASSAGES: [number, 1 | -1, number][] = [[0, 1, 5], [3, -1, 9], [6, 1, 17], [1, -1, 21], [2, 1, 28]];
export const VingtDeuxTrois: React.FC = () => {
  const f = useF(), t = f - D.vingtdeux; if (t < 0 || f >= D.vingtquatre) return null;
  const q = va(f, D.vingttrois, 9, 3), u = f - D.vingttrois, w = mix(740, 440, q), h = mix(256, 440, q), net = p(f, D.vingttrois - 11, 6, lin), co = p(u, 1, 7, E.jet), an = p(u, -3, 12, E.jet), etend = p(t, 0, 9, E.jet), rentre = p(f, D.vingttrois - 7, 9, E.chute);
  return <Scene de={D.vingtdeux} a={D.vingtquatre} e={{ s: 1.55 }} v={{ s: 0.72 }}>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }} fill="none" strokeLinecap="round">{([1, -1] as const).map((k) => <g key={k} transform={k < 0 ? "translate(1920 0) scale(-1 1)" : undefined}>
      {rentre >= 1 ? null : FILS.map((d, i) => <path key={d} d={d} pathLength={100} stroke={teint("#9fc0ff")} strokeOpacity={0.6} strokeWidth={2} strokeDasharray={`${100 * etend * (1 - rentre)} 200`} style={{ opacity: i > 5 ? 0.9 : 1 }} />)}
      {PASSAGES.filter(([, c]) => c === k).map(([i, , a]) => { const v = p(t, a, 13, E.doux); return v <= 0 || v >= 1 || rentre > 0 ? null : <path key={a} d={FILS[i]} pathLength={100} stroke={teint("#f2f7ff")} strokeWidth={3.5} strokeDasharray="26 200" strokeDashoffset={26 - 140 * v} />; })}</g>)}</svg>
    <div style={abs(960 - w / 2 - 26, 540 - h / 2 - 26, w + 52, h + 52, { borderRadius: 300, background: teint("linear-gradient(180deg,rgba(40,58,110,.34),rgba(70,110,220,.3))"), boxShadow: teint("inset 0 0 0 2px rgba(170,196,255,.26)"), transform: `scale(${mix(0.9, 1, an)})`, opacity: an })} />
    <div style={abs(960 - w / 2, 540 - h / 2, w, h, { borderRadius: 300, background: teint("linear-gradient(180deg,#0c0f19,#111a33 60%,#16264f)"), boxShadow: teint("inset 0 0 0 2px rgba(190,208,255,.3), inset 0 2px 1px rgba(255,255,255,.24), 0 40px 90px rgba(6,10,40,.5)"), display: "grid", placeItems: "center", overflow: "hidden" })}>
      {net < 1 ? <Gros t={58} style={{ gridArea: "1/1", fontWeight: 500, letterSpacing: "-0.04em", opacity: 1 - net, filter: net ? `blur(${9 * net}px)` : undefined }}>La règle est enregistrée.</Gros> : null}
      {f > D.vingttrois - 6 ? <svg width={250} height={250} viewBox="-50 -50 100 100" style={{ gridArea: "1/1", transform: `rotate(${mix(-40, 0, an)}deg) scale(${mix(0.6, 1, an)})`, opacity: p(f, D.vingttrois - 6, 4, lin) }}><path d={Array.from({ length: 22 }, (_, i) => { const a = (i * Math.PI) / 11 - Math.PI / 2, r = i % 2 ? 36 : 43; return `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; }).join(" ") + "Z"} fill={choix("#1b2546", "#1f5bff")} stroke={teint("#fff")} strokeWidth={3.4} strokeLinejoin="round" /><path d="M-15 1.500 L-4.500 12 L16 -11" fill="none" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - co} stroke={teint("#fff")} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={co ? 1 : 0} /></svg> : null}</div></Scene>;
};

/* ═══ 24 et 25 · Evey 1216 à 1328 ═══ la question seule ; la réponse la remplace mot sur mot, la gélule se resserre et les trois pièces qui la prouvent s'allument une à une */
const AUTOUR: [number, number, number, LucideIcon, string][] = [[372, 322, 128, FileText, "24 demandées"], [1536, 312, 124, Package, "12 en stock"], [1372, 804, 138, Truck, "200 jeudi"], [520, 812, 112, CalendarDays, ""], [1010, 210, 82, Landmark, ""]];
/** Une pièce allumée : bleu clair, l'icône au trait. */
const Allumee: React.FC<{ I: LucideIcon; d: number; k?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ I, d, k = 1, style, children }) => <span style={{ width: d, height: d, borderRadius: d, flex: "none", display: "grid", placeItems: "center", overflow: "hidden", background: choix("radial-gradient(110% 110% at 34% 14%,#ffffff 12%,#e6e1ff 52%,#b4a8f6 100%)", "radial-gradient(110% 110% at 34% 14%,#f4f8ff 8%,#c3d7ff 52%,#7ea6ff 100%)"), opacity: k, ...style }}>{children ?? <I size={d * 0.44} strokeWidth={1.6} color={teint("#1c1636")} />}</span>;
const Mots: React.FC<{ m: string[]; de: number; cad: number; fin?: number }> = ({ m, de, cad, fin = 1e9 }) => { const f = useF(); return <div style={{ gridArea: "1/1", ...texte, fontFamily: GEIST, fontSize: 84, fontWeight: 500, letterSpacing: "-0.045em", whiteSpace: "pre", color: teint("#fff") }}>{m.map((w, i) => { const t = f - de - i * cad, s = p(f, fin + i * 0.7, 4, E.chute), o = t < 0 ? 0 : mix(0.34, 1, p(t, 0, 6, lin)) * (1 - s); return <React.Fragment key={i}><span style={{ display: "inline-block", opacity: o, transform: `translateY(${(1 - vient(t, 0, 7)) * 22 - 34 * s}px)` }}>{w}</span>{i < m.length - 1 ? " " : ""}</React.Fragment>; })}</div>; };
export const VingtQuatreCinq: React.FC = () => {
  const f = useF(), t = f - D.vingtquatre, u = f - D.vingtcinq; if (t < 0 || f >= D.vingtsix) return null;
  const g = p(u, -6, 12, E.recul), w = mix(1190, 790, g);
  return <Scene de={D.vingtquatre} a={D.vingtsix} e={{ s: 1.55 }} v={{ s: 2.7 }} d={10} derive={-0.0002}>
    <Gelule x={30} y={152} w={1860} h={776} fond={teint("linear-gradient(180deg,rgba(40,40,48,.5),rgba(56,52,72,.32) 60%,rgba(150,130,230,.2))")} bord={0.06} />
    <Gelule x={186} y={312} w={1548} h={456} fond={teint("linear-gradient(180deg,rgba(30,30,37,.62),rgba(40,38,52,.5))")} bord={0.08} />
    {AUTOUR.map(([x, y, r, I, n], i) => { const a = 2 + i * 7, on = n ? p(u, a, 3, lin) : 0, e = n ? p(u, a + 2, 8, E.jet) : 0, k = 1 + 0.1 * Math.sin(Math.PI * p(u, a, 10, E.jet)), dy = 7 * Math.sin((t + i * 23) / 26); return <div key={i} style={{ position: "absolute", left: x, top: y + dy, transform: `scale(${n ? k : 1})` }}>
      <div style={abs(-r, -r, 2 * r, 2 * r, { borderRadius: 2 * r, background: teint("linear-gradient(180deg,rgba(22,22,28,.94),rgba(48,42,70,.9))"), boxShadow: teint("inset 0 0 0 1.500px rgba(255,255,255,.12), inset 0 2px 1px rgba(255,255,255,.3)"), display: "grid", placeItems: "center" })}><I size={r * 0.86} strokeWidth={1.5} color={teint("#85839a")} /></div>
      {on ? <Allumee I={I} d={2 * r} k={on} style={{ position: "absolute", left: -r, top: -r }} /> : null}
      {e ? <div style={{ ...abs(0, r - 40, undefined, 84), transform: `translateX(-50%) translateY(${(1 - e) * -30}px) scale(${mix(0.8, 1, e)})`, opacity: p(u, a + 2, 4, lin), padding: "0 38px", borderRadius: 84, display: "flex", alignItems: "center", background: teint("#17141f"), boxShadow: teint("inset 0 0 0 2px rgba(255,255,255,.16), 0 14px 34px rgba(0,0,0,.45)") }}><Gros t={48} style={{ fontWeight: 500 }}>{n}</Gros></div> : null}</div>; })}
    <Boule x={960} y={540} d={396 * (1 + 0.05 * Math.sin(Math.PI * p(u, -4, 16, E.doux)))} tour={mix(60, 78, p(t, 0, 50, lin)) + 90 * p(u, -4, 20, E.recul)} sombre />
    <Gelule x={960 - w / 2} y={456} w={w} h={168} fond={teint("linear-gradient(90deg,rgba(34,34,42,.94),rgba(66,52,78,.62) 34%,rgba(92,60,104,.5) 50%,rgba(66,52,78,.62) 66%,rgba(34,34,42,.94))")} flou={24} bord={0.22} style={{ overflow: "hidden" }}>
      {u < 4 ? <Mots m={["Puis-je", "livrer", "Bertin & Cie ?"]} de={D.vingtquatre - 4} cad={4} fin={D.vingtcinq - 7} /> : null}{u > -3 ? <Mots m={["Oui,", "dès", "jeudi."]} de={D.vingtcinq - 1} cad={3} /> : null}</Gelule></Scene>;
};

/* ═══ 26 et 27 · Evey 1329 à 1445 ═══ la promesse ; les trois pièces passent l'une après l'autre à la place du « o ». Puis cette pastille grandit,
   monte et devient la boule d'Omega : la fin naît de la phrase. Tout est posé à 38 images de la fin, seule la lumière respire. */
const OX = 568, OY = 543, OD = 50;
export const VingtSixSept: React.FC = () => {
  const f = useF(), t = f - D.vingtsix, u = f - D.vingtsept; if (t < 0) return null;
  const k = freine(f + 0.5, D.vingtsix, 3.6), s0 = 0.58 ** k, z = va(f, D.vingtsept, 9, 3.6), sort = part(f + 0.5, D.vingtsept + 3, 11), roule = p(t, 13, 8, E.recul) + p(t, 27, 8, E.recul), nb = p(u, 1, 7, lin);
  const bx = mix(960 + (OX - 960) * s0, 960, z), by = mix(540 + (OY - 540) * s0, 306, z), bd = mix(OD * s0, 338, z), desc = 1 - vient(u, 1, 13), bt = vient(u, 5, 13);
  return <>
    {u > 0 ? <svg width={1920} height={1080} style={{ position: "absolute", transform: `translateY(${-420 * desc}px)`, opacity: 1 - desc * 0.6 }}><defs><clipPath id="f4p"><circle cx={960} cy={-333} r={771} /></clipPath><linearGradient id="f4g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={choix("#c98a3a", "#1f5bff")} stopOpacity=".0" /><stop offset="1" stopColor={choix("#c98a3a", "#5b8dff")} stopOpacity=".34" /></linearGradient></defs><g clipPath="url(#f4p)"><rect width={1920} height={460} fill="url(#f4g)" /></g><circle cx={960} cy={-333} r={770} fill="none" stroke={teint("rgba(170,200,255,.5)")} strokeWidth={2} /><circle cx={930} cy={-1140} r={1439} fill="none" stroke={teint("rgba(170,200,255,.24)")} strokeWidth={2} /></svg> : null}
    {sort < 1 ? <div style={{ position: "absolute", inset: 0, transform: `translateY(${620 * sort}px) scale(${s0 * (1 + 0.12 * sort)})`, opacity: 1 - p(sort, 0.55, 0.45, lin) }}><Phrase y={490} de={D.vingtsix - 5} cad={4} m={[{ el: <>Il</> }, { el: <>c<span style={{ display: "inline-block", width: 52 }} />mprend</> }, "votre", "entreprise."]} /></div> : null}
    {nb < 1 ? <Allumee I={FileText} d={bd} style={{ position: "absolute", left: bx - bd / 2, top: by - bd / 2, opacity: p(t, 1, 3, lin) * (1 - nb) }}><span style={{ gridArea: "1/1", position: "relative", width: "100%", height: "100%" }}>{[FileText, Package, Truck].map((I, i) => <span key={i} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", transform: `translateY(${(i - roule) * 100}%)` }}><I size={bd * 0.56} strokeWidth={1.9} color={teint("#0d1c46")} /></span>)}</span></Allumee> : null}
    {u > 0 ? <div style={{ position: "absolute", inset: 0, opacity: nb }}><Boule x={bx} y={by} d={bd} tour={-20 - 120 * (1 - z)} net symbole sombre /></div> : null}
    {u > 2 ? <><div style={{ ...texte, ...abs(0, 486, 1920), textAlign: "center", fontFamily: GEIST, fontWeight: 600, fontSize: 168, letterSpacing: "-0.055em", lineHeight: 1.2 }}>{[..."Omega"].map((c, i) => <span key={i} style={{ display: "inline-block", opacity: p(u, 3 + i * 1.4, 4, lin), transform: `translateY(${(1 - vient(u, 3 + i * 1.4, 10)) * -46}px)` }}>{c}</span>)}</div>
      <div style={abs(716, 716, 488, 174, { transform: `translateY(${(1 - bt) * 260}px)`, opacity: p(u, 5, 4, lin), borderRadius: 90, background: VIFB, boxShadow: teint("inset 0 2px 1px rgba(255,255,255,.34), 0 30px 80px rgba(31,91,255,.4)"), display: "grid", placeItems: "center" })}><Gros t={50} style={{ fontWeight: 500, letterSpacing: "-0.035em" }}>Réserver un appel</Gros></div>
      <div style={{ ...texte, ...abs(0, 938, 1920), textAlign: "center", fontFamily: GEIST, fontSize: 46, fontWeight: 500, color: teint("#dfe6f8"), letterSpacing: "-0.02em", opacity: p(u, 9, 6, lin), transform: `translateY(${(1 - vient(u, 9, 12)) * 90}px)` }}>omegaai.fr</div></> : null}</>;
};
const VIFB = choix("linear-gradient(100deg,#1a1c26,#0d0e14)", "linear-gradient(100deg,#1f5bff,#3f7dff)");
