import { Calculator, Landmark, type LucideIcon, Package, ReceiptText, ShoppingCart, Smartphone } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ENCRE, fonte, GRIS, Noir, O, Pastille, Signe } from "../../kit/Braise";
import { fonce, freine, lance, recule } from "../../kit/Elan";
import { va } from "../../kit/Passages";
import { E, GEIST, melange, mix, useF } from "../../kit/theme";
import { Feu, lin, masque, Phr, Vue } from "./outils";

const img = (n: string) => staticFile(`decor/${n}.webp`);
/** Des mesures relevées image par image, reliées sans rupture. */
const releve = (f: number, k: number[], v: number[]) => { if (f <= k[0]) return v[0]; if (f >= k[k.length - 1]) return v[v.length - 1]; const i = k.findIndex((_, j) => f < k[j + 1]), t = (f - k[i]) / (k[i + 1] - k[i]); return v[i] + (v[i + 1] - v[i]) * t; };

/** Les lettres tombent en désordre, pas dans l'ordre du mot, puis se rangent toutes presque ensemble (spark 2,07 à 2,70 s). */
const Tombe: React.FC<{ de: number; children: string }> = ({ de, children }) => { const f = useF(), dy = [70, -150, 96, -96, 150, -60, 40], dx = [0, 26, -14, 40, 10, 54, 30]; return <>{[...children].map((c, i) => { const a = de + ((i * 7) % 11) * 0.7, t = va(f, de + 7 + i * 0.3, de + 17 + i * 0.3, E.recul), n = va(f, a, a + 3, E.jet); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: n, transform: `translate(${dx[i % 7] * (1 - t) * 1.5}px,${dy[i % 7] * (1 - t) * 0.9}px) rotate(${(i % 2 ? 9 : -7) * (1 - t)}deg)` }}>{c}</span>; })}</>; };
/* d’après spark 2,9 s : le titre tombe en désordre et se range, les cinq avis se posent */
/** Un logiciel ouvert (21st.dev 31788) : son icône et son nom, rien d'autre. */
const Nom: React.FC<{ x: number; y: number; k?: number; genre: "blanc" | "noir" | "orange"; i: LucideIcon; children: string }> = ({ x, y, k = 1, genre, i: I, children }) => { const s = genre === "noir", or = genre === "orange"; return <div style={{ ...fonte, position: "absolute", left: x, top: y, height: 150 * k, display: "flex", alignItems: "center", gap: 28 * k, padding: `0 ${46 * k}px 0 ${30 * k}px`, borderRadius: 24 * k, boxSizing: "border-box", background: s ? "linear-gradient(100deg,#1d1613,#0b0a09)" : or ? "#f0762f" : "#fff", border: s ? "1.5px solid #38302b" : undefined, boxShadow: "0 24px 50px rgba(0,0,0,.35)", color: s ? "#fff" : ENCRE, fontSize: 50 * k, fontWeight: 600, letterSpacing: "-0.04em", whiteSpace: "nowrap" }}><span style={{ width: 92 * k, height: 92 * k, borderRadius: 16 * k, flex: "none", display: "grid", placeItems: "center", background: s ? "#fff" : or ? "#0c0a09" : O }}><I size={44 * k} color={or ? "#fff" : "#0c0a09"} strokeWidth={2} /></span>{children}</div>; };
const Epars: React.FC<{ de: number }> = ({ de }) => {
  const f = useF(), pose = (a: number, y: number, x = 0): React.CSSProperties => { const t = va(f, de + a, de + a + 15); return { position: "absolute", inset: 0, transform: `translate(${(1 - t) * x}px,${(1 - t) * y}px)`, opacity: va(f, de + a, de + a + 3, lin) }; };
  return <AbsoluteFill style={{ background: "#000" }}>
    <AbsoluteFill style={{ background: "radial-gradient(75% 62% at 100% -6%,#9a6a42,transparent 75%),radial-gradient(75% 66% at 0% -6%,#8e5c34,transparent 78%),linear-gradient(180deg,#4a2603 0%,#2a1402 26%,#000 62%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 196, transform: "translateY(-50%)", textAlign: "center", fontFamily: GEIST, fontSize: 156, fontWeight: 400, letterSpacing: "-0.06em", lineHeight: 1.12, color: "#f7f5f3", whiteSpace: "nowrap" }}><Tombe de={de + 4}>Cinq logiciels ouverts.</Tombe></div>
    <div style={pose(9, 90)}><Nom x={184} y={512} k={0.86} genre="orange" i={Package}>Stock</Nom></div>
    <div style={pose(5, 60)}><Img src={img("ecrans-epars")} style={{ position: "absolute", left: 206, top: 168, width: 1500, ...masque("radial-gradient(50% 56% at 50% 50%,#000 62%,transparent 98%)") }} /></div>
    <div style={pose(12, 60, 90)}><Nom x={1372} y={418} k={0.94} genre="noir" i={ShoppingCart}>Achats</Nom></div>
    <div style={pose(15, 120, -140)}><Nom x={84} y={700} k={1.06} genre="blanc" i={ReceiptText}>Ventes</Nom></div>
    <div style={pose(18, 120, 140)}><Nom x={1420} y={706} k={1} genre="blanc" i={Landmark}>Banque</Nom></div>
    <div style={pose(21, 180)}><Nom x={616} y={868} k={1} genre="noir" i={Calculator}>Comptabilité</Nom></div>
  </AbsoluteFill>;
};
const Etiquette: React.FC<{ mot: string; k?: number }> = ({ mot, k = 1 }) => <span style={{ background: O, color: "#fff", height: 80, borderRadius: 12, padding: "0 26px", display: "flex", alignItems: "center", boxShadow: "0 12px 30px rgba(0,0,0,.25)", fontFamily: GEIST, fontSize: 52, fontWeight: 500, letterSpacing: "-0.045em", transform: `scale(${k})`, whiteSpace: "nowrap" }}>{mot}</span>;
const Ecran: React.FC<{ w: number; h: number; src: string; mot: string; z: number; ou: number; feu: number; angle: number; k: number }> = ({ w, h, src, mot, z, ou, feu, angle, k }) => <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, borderRadius: 36, overflow: "hidden" }}><Feu de={feu} angle={angle}><Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})`, transformOrigin: "50% 52%" }} /></Feu><div style={{ position: "absolute", left: 0, right: 0, top: h * ou, transform: "translateY(-50%)", display: "flex", justifyContent: "center" }}><Etiquette mot={mot} k={k} /></div></div>;

/**
 * PLANS 1 À 5 (d’après spark 0 à 8,3 s) : un seul objet. La pastille « 38 » gonfle et devient la scène ; la scène se referme et devient le curseur ;
 * le curseur devient « à jour ? » ; la pastille devient l'étiquette « Celui-ci ? » ; le téléphone glisse, l'ordinateur naît.
 */
const A = 48, B = 96, C = 160, D = 219; export const D_QUESTION = 276;
const TEXTE = "Mais lequel est ";
export const Question: React.FC = () => {
  const f = useF();
  /* 1. la phrase, puis la pastille qui gonfle (spark 1,80 à 2,43) */
  const q = va(f, A, A + 20, E.recul), w1 = mix(142.6, 1920, q), h1 = mix(99.4, 1080, q), x1 = mix(1104.6, 0, q), y1 = mix(490.3, 0, q), pousse = lance(f, A + 9, 9, 1100, 2.2), k1 = fonce(f, A + 9, 9, 1.5, 2);
  /* 2. la scène se referme (spark 3,37 à 4,27) */
  const g = f - B, w2 = releve(g, [0, 3, 5, 8, 9, 11, 14, 19], [1920, 1890, 1750, 1170, 740, 404, 142, 63]), h2 = releve(g, [0, 5, 8, 9, 11, 14, 19], [1080, 1080, 930, 790, 550, 394, 330]), r2 = releve(g, [0, 5, 9, 11, 14], [0, 170, 150, 202, 71]);
  const ouvert = f < B, W = ouvert ? w1 : w2, H = ouvert ? h1 : h2, X = ouvert ? x1 : 960 - w2 / 2, Y = ouvert ? y1 : 540 - h2 / 2, r = ouvert ? 14.6 + 130 * Math.sin(Math.PI * Math.min(1, q * 0.92)) * (1 - q) + 40 * q * (1 - q) : r2;
  const zs = ouvert ? 0.72 + 0.28 * q : Math.max(0.55, W / 1920) * 0.12 + 0.88 * (W > 1000 ? 1 : 0.9), plein = ouvert ? 1 - va(f, A + 4, A + 12, lin) : va(g, 7, 11, lin);
  /* 3. le curseur tape, puis s'élargit et devient la pastille (spark 3,83 à 5,70) */
  const zt = mix(3.2, 1, va(f, B + 14, B + 28, E.doux)), n = Math.min(TEXTE.length, Math.max(0, Math.floor((f - B - 13) / 1.55) + 1)), fini = B + 13 + TEXTE.length * 1.55, o = va(f, fini, fini + 5, E.jet), o2 = va(f, fini + 4, fini + 14, E.jet);
  const cw = mix(mix(releve(g, [11, 14, 19, 28], [404 / 3.2, 142 / 3.2, 63 / 2.6, 7]), 66, o), 291.6, o2), ch = mix(releve(g, [11, 14, 19, 28], [550 / 3.2, 394 / 3.2, 128, 92]), 99.4, o);
  /* 4. la pastille rétrécit, passe au centre et devient l'étiquette du téléphone (spark 5,83 à 6,30) */
  const s = f - C, dedans = s < 8, zr = s <= 0 ? 1 : mix(1, 0.22, va(s, 0, 8, (t) => t ** 2.2)), zc = va(s, 1, 8, (t) => t ** 2), tel = recule(f, C + 8, 1.28, 4), et = mix(0.25, 1, va(s, 8, 19, E.jet));
  /* 5. le téléphone glisse, l'ordinateur naît (spark 6,77 à 7,23) */
  const G = va(f, D, D + 11, E.recul), av = freine(f, C + 21, 420, 3.6), cad = va(f, D + 19, D + 28), tr = va(f, D + 24, D + 30, E.jet), et2 = va(f, D + 27, D + 37), pc = va(f, D + 2, D + 22);
  return <Noir><Vue fin={D_QUESTION} sort="R" zf={0.89}>
    {f < A + 10 ? <div style={{ position: "absolute", inset: 0, transform: `scale(${k1})`, transformOrigin: "1176px 540px" }}>
      <Phr x={379.5} y={540} blanc de={1} l={[["Vous venez de livrer"]]} style={{ marginLeft: -pousse }} /><Phr x={1267.4} y={540} blanc de={24} l={[["articles."]]} style={{ marginLeft: pousse }} />
      {f < A ? <div style={{ position: "absolute", left: 1104.6, top: 490.3, transform: `scale(${mix(0.6, 1, va(f, 17, 26, E.jet))})`, transformOrigin: "0 50%", visibility: f < 17 ? "hidden" : undefined, fontFamily: GEIST, fontSize: 84, lineHeight: 1, letterSpacing: "-0.05em" }}><Pastille><span style={{ width: 88.5, textAlign: "center", fontFeatureSettings: "'tnum'" }}>{Math.round(38 * va(f, 18, 38, E.jet))}</span></Pastille></div> : null}</div> : null}
    {f >= A && g < 12 ? <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${X}px,${Y}px)`, width: W, height: H, borderRadius: r, overflow: "hidden", background: "#000" }}>
      <div style={{ position: "absolute", left: W / 2 - 960, top: H / 2 - 540, width: 1920, height: 1080, transform: `scale(${zs})` }}><Epars de={A + 1} /></div>
      {plein > 0 ? <div style={{ position: "absolute", inset: 0, opacity: plein, background: ouvert ? `linear-gradient(180deg,#ff8437,${O} ${60 - 20 * q}%,${melange("#f8722a", "#2a1002", q * 2)})` : `linear-gradient(170deg,#ff8437 20%,#ffb68a)` }} /> : null}
      {ouvert && q < 0.3 ? <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "#fff", fontFamily: GEIST, fontWeight: 600, fontSize: 73 * (1 + q), letterSpacing: "-0.035em", opacity: 1 - q / 0.3, filter: `blur(${q * 30}px)` }}>38</div> : null}</div> : null}
    {g >= 12 && dedans ? <div style={{ position: "absolute", inset: 0, transform: `translate(${-268 * zc}px,0px) scale(${zr})`, transformOrigin: "1228px 540px" }}><div style={{ position: "absolute", inset: 0, transform: `scale(${zt})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: GEIST, fontSize: 84, fontWeight: 400, letterSpacing: "-0.05em", whiteSpace: "pre", color: "#f7f5f3" }}>
      <span>{[...TEXTE.slice(0, n)].map((c, i) => <span key={i} style={{ color: n - i <= 3 && f < fini + (i - TEXTE.length + 4) * 2 ? melange("#f7f5f3", O, 1 - (n - i - 1) * 0.22) : undefined }}>{c}</span>)}</span>
      <span style={{ width: cw, height: ch, borderRadius: mix(cw / 2, 14.6, o2), flex: "none", overflow: "hidden", display: "flex", alignItems: "center", background: o > 0 ? `linear-gradient(180deg,${melange("#ffffff", "#ff8437", o * 1.5)},${melange("#ffffff", O, o * 1.5)} 60%,${melange("#ffffff", "#f8722a", o * 1.5)})` : melange("#ffb68a", "#ffffff", va(g, 13, 19, lin)), fontSize: 73.08, fontWeight: 600, letterSpacing: "-0.035em", paddingLeft: 27 * o2, boxSizing: "border-box", color: "#fff" }}>{["à ", "jour ", "?"].map((m, i) => <span key={m} style={{ visibility: f < fini + 5 + i * 3 ? "hidden" : undefined }}>{m}</span>)}</span></div></div> : null}
    {s >= 8 ? <>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${mix(700, -332, G)}px,${mix(84, 110, G)}px) scale(${tel * mix(1, 0.944, G)})`, width: 515, height: 913, transformOrigin: `${50}% ${50}%` }}><Ecran w={515} h={913} src="ecran-stock" mot="Celui-ci ?" z={1.36} ou={0.53} feu={C + 7} angle={-16} k={et / tel} /></div>
      {/* l'avis qui sort du cadre : spark 2,9 s, avis 21st.dev 31788 */}
      {f >= C + 21 ? <div style={{ ...fonte, position: "absolute", left: 610, top: 676, transform: `translate(${-1240 * G}px,${av}px)`, width: 700, height: 190, boxSizing: "border-box", borderRadius: 44, background: "#fff", display: "flex", alignItems: "center", gap: 34, padding: "0 44px", letterSpacing: "-0.035em", color: ENCRE }}><span style={{ width: 104, height: 104, borderRadius: 28, background: "#f4f4f2", display: "grid", placeItems: "center", flex: "none" }}><ReceiptText size={50} strokeWidth={1.7} /></span><div><div style={{ fontSize: 42, fontWeight: 600 }}>Vente du 20 novembre</div><div style={{ fontSize: 36, color: GRIS, marginTop: 4 }}>24 cartouches sont parties.</div></div></div> : null}</> : null}
    {f >= D + 1 ? <div style={{ position: "absolute", left: 208, top: 110, width: 1530, height: 860, transform: `translateX(${(1 - pc) * 120}px) scale(${1.07 - 0.07 * pc})` }}><Ecran w={1530} h={860} src="ecran-article" mot="Ou celui-là ?" z={1.1} ou={0.6} feu={D + 1} angle={-112} k={mix(0.3, 1, va(f, D + 3, D + 14, E.jet))} /></div> : null}
    {cad > 0 ? <><span style={{ position: "absolute", left: 660, top: 344, width: 214, height: 184, borderRadius: 26, border: `4px solid ${O}`, boxSizing: "border-box", transform: `scale(${1.5 - 0.5 * cad})`, opacity: va(f, D + 19, D + 22, lin) }} /><span style={{ position: "absolute", left: 874, top: 434, width: 108 * tr, height: 4, background: O }} />
      {et2 > 0 ? <span style={{ ...fonte, position: "absolute", left: 980, top: 394, height: 84, borderRadius: 22, padding: "0 30px", display: "flex", alignItems: "center", gap: 16, background: "#fff", boxShadow: "0 20px 44px rgba(0,0,0,.35)", fontSize: 36, fontWeight: 500, letterSpacing: "-0.035em", transform: `scale(${0.5 + 0.5 * et2})`, transformOrigin: "0 50%", opacity: va(f, D + 27, D + 30, lin) }}><Smartphone size={34} strokeWidth={2} />Le téléphone en compte 36.</span> : null}</> : null}
  </Vue></Noir>;
};

/** L'anneau : un croissant de braise, jamais un trait. */
const Anneau: React.FC<{ d: number; ang: number; ep: number; o?: number }> = ({ d, ang, ep, o = 1 }) => <div style={{ position: "absolute", left: 960 - d / 2, top: 540 - d / 2, width: d, height: d, borderRadius: d, opacity: o, transform: `rotate(${ang}deg)`, background: "conic-gradient(transparent 0deg,#7a3d0c 70deg,#8a4610 150deg,#5a2c08 230deg,transparent 320deg)", ...masque(`radial-gradient(circle at 54% 47%,transparent ${ep}%,#000 71%)`) }} />;
/** Le signe recule, les anneaux s'ouvrent autour et sortent (spark 9,03 à 9,70 s, puis 46,53 à 47,17 s). `t` : images depuis son apparition. */
const taille = (t: number) => releve(t, [0, 1, 2, 3, 5, 8, 12, 16, 20], [600, 500, 420, 370, 330, 300, 272, 252, 240]);
const Anneaux: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => { const u = 1 - Math.exp(-Math.max(0, t) / 13); return t <= 0 || o <= 0 ? null : <><Anneau d={620 + 2300 * u} ang={150 + t * 5} ep={52} o={o * Math.min(1, t / 3)} /><Anneau d={380 + 1450 * u} ang={10 + t * 7} ep={46} o={o * Math.min(1, t / 2)} /></>; };
const Braise: React.FC<{ s: number; o: number }> = ({ s, o }) => o <= 0 ? null : <><div style={{ position: "absolute", left: 960 - s * 0.75, top: 540 - s * 0.75, width: s * 1.5, height: s * 1.5, borderRadius: s * 0.52, background: "#b8520f", filter: "blur(90px)", opacity: 0.85 * o }} /><div style={{ position: "absolute", left: 960 - s * 0.56, top: 540 - s * 0.56, width: s * 1.12, height: s * 1.12, borderRadius: s * 0.32, background: "#c65d20", boxShadow: "0 0 70px 14px rgba(236,110,34,.8)", opacity: o }} /></>;

/** PLANS 6 À 8 (spark 8,37 à 10,67 s) : les lettres géantes, leur lumière devient le signe, les anneaux s'ouvrent, le nom s'écrit. */
export const D_NOM = 70;
export const LeNom: React.FC = () => {
  const f = useF(), z = recule(f, 0, 1.75, 3.6), clair = va(f, 0, 9, lin), feu = va(f, 1, 11), fond = va(f, 13, 19, E.doux), t = f - 19, nomQ = va(f, 33, 46), S = f < 33 ? taille(t) : mix(taille(14), 158, nomQ), gx = mix(960, 740, nomQ);
  const mot = (flou: number, m: string, bg: string) => <div style={{ position: "absolute", left: 0, right: 0, top: 286, textAlign: "center", fontFamily: GEIST, fontSize: 468, fontWeight: 400, letterSpacing: "-0.055em", lineHeight: 1.05, color: "transparent", backgroundImage: bg, backgroundClip: "text", WebkitBackgroundClip: "text", filter: flou ? `blur(${flou}px)` : undefined, ...masque(m) }}>Ouvrez</div>;
  const a = 46 - 60 * va(f, 1, 8), b = 58 + 60 * va(f, 1, 10);
  return <Noir><Vue fin={D_NOM} sort="R" zf={0.8}>
    {f < 20 ? <>
      <div style={{ position: "absolute", inset: -140, filter: "blur(30px)", opacity: feu * (1 - fond), transform: `translateY(${(1 - feu) * 260 + 120 * fond}px)`, background: "radial-gradient(48% 66% at 5% 96%,#ffcfa6 0%,#e98d55 34%,rgba(110,58,24,.7) 66%,transparent 100%),radial-gradient(54% 60% at 96% 104%,#ff8a48 0%,#e2672a 38%,rgba(120,52,14,.6) 70%,transparent 100%),radial-gradient(44% 26% at 50% 100%,#8a4c22,transparent)" }} />
      <div style={{ position: "absolute", inset: 0, transform: `scale(${z * (1 - 0.12 * fond)})`, filter: `brightness(${0.32 + 0.68 * clair}) blur(${fond * 46}px)`, opacity: 1 - va(f, 16, 20, lin), ...masque(`linear-gradient(90deg,transparent ${a - 5}%,#000 ${a}%,#000 ${b}%,transparent ${b + 5}%)`) }}>
        {mot(0, "linear-gradient(90deg,#000 44%,transparent 55%)", "radial-gradient(22% 60% at 24% 40%,#ffb27c,transparent),linear-gradient(100deg,#e5662a 14%,#ff9a5e 30%,#ff8240 46%,#6b3413 60%)")}
        {mot(11 - 5 * va(f, 6, 14), "linear-gradient(90deg,transparent 43%,#000 54%,#000 74%,transparent 82%)", "radial-gradient(16% 30% at 60% 62%,#d8cfc8,transparent),linear-gradient(180deg,#b7602b 30%,#8a5a3c 52%,#c9b5a6 70%,#8d7c71 88%)")}
        {mot(3, "linear-gradient(90deg,transparent 73%,#000 81%)", "linear-gradient(180deg,#d9702f 30%,#7d5138 52%,#e3b894 88%)")}</div></> : null}
    {f > 13 ? <div style={{ position: "absolute", left: 960 - 520, top: 540 - 520, width: 1040, height: 1040, borderRadius: 520, background: "radial-gradient(closest-side,rgba(255,170,112,.95),rgba(240,112,40,.7) 46%,transparent)", filter: "blur(36px)", transform: `scale(${mix(1.5, 0.72, va(f, 13, 21, E.doux))})`, opacity: fond * (1 - va(f, 20, 27, lin)) }} /> : null}
    <Anneaux t={t} o={1 - va(f, 34, 48, lin)} />
    {t >= -1 ? <><Braise s={S} o={va(f, 18, 19.5, lin) * (1 - va(f, 20, 27, lin))} /><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${gx - S / 2}px,${540 - S / 2}px)`, opacity: va(f, 18, 20, lin), filter: f < 21 ? `blur(${(21 - f) * 5}px)` : undefined }}><Signe t={S} encre /></div></> : null}
    <span style={{ position: "absolute", left: 859, top: 540, transform: "translateY(-50%)", fontFamily: GEIST, fontSize: 136, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1, color: "#f3f1f2" }}>{[..."Omega"].map((c, i) => { const d = 40 + i * 2.4, u = va(f, d, d + 7, E.jet); return <span key={i} style={{ display: "inline-block", visibility: f < d ? "hidden" : undefined, opacity: 0.35 + 0.65 * u, transform: `translateX(${(1 - u) * 26}px)` }}>{c}</span>; })}</span>
  </Vue></Noir>;
};

/** PLANS 32 ET 33 (spark 46,53 à 49,67 s) : le noir revient sur le signe, une lame de lumière traverse l'écran et découvre le nom. */
export const D_PORTE = 84;
export const LaPorte: React.FC = () => {
  const f = useF(), L = 17, q = va(f, L, L + 11), lame = releve(f, [L, L + 1, L + 3, L + 6, L + 9, L + 13], [-80, 560, 800, 975, 1050, 1080]), S = f < L ? taille(f + 1) : mix(taille(L + 1), 151.7, q), gx = mix(960, 499.8, q), traine = 1 - va(f, L + 6, L + 10, lin), long = Math.max(0, lame) * (1 - 0.9 * va(f, L + 3, L + 10, E.doux)), pose = va(f, L + 6, L + 14, lin);
  return <Noir><Vue fin={D_PORTE} sort="R" zf={0.86}>
    <Anneaux t={f + 1} o={1 - va(f, L + 2, L + 12, lin)} /><Braise s={S} o={1 - va(f, 1, 8, lin)} />
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${gx - S / 2}px,${mix(540, 537.8, q) - S / 2}px)` }}><Signe t={S} encre /></div>
    {f > L ? <>
      {traine > 0 && lame > 0 ? <><div style={{ position: "absolute", left: lame - long, top: 312, width: long, height: 460, opacity: 0.75 * traine, filter: "blur(26px)", background: "radial-gradient(82% 48% at 92% 50%,rgba(255,122,43,.95) 30%,rgba(196,84,20,.55) 62%,transparent 100%)" }} />
        <div style={{ position: "absolute", left: lame - long, top: 422, width: long, height: 240, opacity: traine, background: "linear-gradient(90deg,rgba(255,122,43,0) 10%,rgba(255,122,43,.8) 58%,#ffb488 88%,#fff3ea)", ...masque("radial-gradient(100% 84% at 100% 50%,#000 52%,transparent 96%)") }} /></> : null}
      <span style={{ position: "absolute", left: 614, top: 537.8, transform: "translateY(-50%)", fontFamily: GEIST, fontSize: 130.56, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1.2, color: "#f3f1f2", clipPath: `inset(0 ${Math.max(0, 614 + 411 - lame)}px 0 0)`, visibility: f < L + 5 ? "hidden" : undefined }}>Omega</span>
      <div style={{ position: "absolute", left: 1086, top: 302, width: 834, height: 480, opacity: pose, filter: "blur(17px)", transform: `scaleX(${0.4 + 0.6 * va(f, L + 6, L + 20)})`, transformOrigin: "0 50%" }}><div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 28%,10% 17%,26% 7%,110% 2%,110% 98%,26% 93%,10% 83%,0 72%)" }}><div style={{ position: "absolute", left: -120, top: -140, width: 760, height: 760, background: "radial-gradient(76% 34% at 18% 50%,#ff8a42 0%,rgba(244,112,40,.92) 34%,rgba(150,66,14,.6) 62%,transparent 100%)" }} /></div></div>
      <div style={{ position: "absolute", left: 0, top: 422, transform: `translateX(${lame}px)`, width: 62, height: 240, background: "linear-gradient(90deg,#ff7a2b 0 8px,#fff7f0 12px,rgba(255,214,184,.85) 34%,transparent)" }} />
      <Phr x={1166} y={541} taille={48} graisse={400} ligne={1.1} blanc de={L + 8} cad={2.4} l={[["Toute votre gestion"], ["dans un seul logiciel."]]} style={{ letterSpacing: "-0.035em" }} /></> : null}
  </Vue></Noir>;
};

/** PLAN 34 (spark 49,67 à 52 s) : une image noire, puis les mots un à un, l'adresse en dernier. Tout s'arrête. */
export const D_FIN = 72;
export const LaFin: React.FC = () => <Noir><Vue fin={999} entre="R" z={1.3}><Phr y={540} blanc de={1} cad={5} l={[["Réservez", { p: "un appel" }, "aujourd’hui."]]} /><Phr y={686} taille={60} blanc de={22} l={[["omegaai.fr"]]} style={{ letterSpacing: "-0.035em" }} /></Vue></Noir>;
