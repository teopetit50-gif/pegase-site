import React from "react";
import { Check, PenLine } from "lucide-react";
import { AbsoluteFill } from "remotion";
import { E, IMPRIME, amorti, mix, p, suivre, useF } from "../../kit/theme";
import { FlouMouvement, vitesse } from "../../kit/Transitions";
import { FIN_E, ICONE } from "./Acte2";
import { Arc, Balaye, CHIF, Coche10, Iris10, lin, mel, T, UI, VOIX } from "./Pieces";

/* ───────── 552-650 · la banque ───────── */
const VIRE = FIN_E + 1; /* 553 */
export const TOUCHE = 583, PAPIER = 641;
const EV = [{ x: 0, v: 51409.96 }, { x: 600, v: 55270.36, n: "Menuiserie Roux", m: "+3 860,40 €" }, { x: 1180, v: 52970.36, n: "Loyer du dépôt", m: "−2 300,00 €" }, { x: 1760, v: 54210.36, n: "Atelier Bertin", m: "+1 240,00 €" }, { x: 2700, v: 55600 }];
const yv = (v: number) => 872 - ((v - 51409.96) / 3860.4) * 262;
const valeur = (x: number) => { if (x <= 0) return EV[0].v; const i = Math.max(0, EV.findIndex((e, k) => k < EV.length - 1 && x >= e.x && x < EV[k + 1].x)), a = EV[i], b = EV[i + 1], t = (x - a.x) / (b.x - a.x); return mix(a.v, b.v, (1 - Math.cos(Math.PI * t)) / 2); };
const yx = (x: number) => (x < 0 ? yv(EV[0].v) + 30 * Math.sin((x / 460) * Math.PI) ** 2 : yv(valeur(x)));
const trace = (a: number, b: number) => { let s = ""; for (let x = a; x <= b; x += 12) s += `${s ? "L" : "M"}${x.toFixed(1)} ${yx(x).toFixed(1)}`; return s; };
/** Abscisse du disque sur la courbe. */
const bx = (f: number) => mix(150, 1760, p(f, TOUCHE, PAPIER - TOUCHE - 4, (t) => 0.55 * t + 0.45 * E.doux(t)));
const camX = (f: number) => mix(-250, bx(Math.max(f, TOUCHE)) - 1130, p(f, VIRE + 8, TOUCHE - VIRE + 6, E.doux));
export const euros = (v: number) => { const [a, b] = v.toFixed(2).split("."); return `${a.replace(/\B(?=(\d{3})+(?!\d))/g, " ")},${b} €`; };
/** Position du disque à l'écran, de l'icône jusqu'à la courbe, puis avec elle. */
const POSE = { x: 640, y: 470 };
export const disque = (f: number) => {
  if (f >= TOUCHE) return { x: bx(f) - camX(f), y: yx(bx(f)) - 34, c: 68 };
  const g = p(f, VIRE, 15, E.milieu), q = p(f, 570, TOUCHE - 570, (t) => t), fx = bx(TOUCHE) - camX(TOUCHE), fy = yx(bx(TOUCHE)) - 34;
  const ax = mix(ICONE.x, POSE.x, g), ay = mix(ICONE.y, POSE.y, g);
  return { x: mix(ax, fx, E.doux(q)), y: mix(ay, fy, q * q) - Math.sin(q * Math.PI) * 70, c: mix(mix(58, 172, g), 68, E.jet(q)) };
};
export const Banque: React.FC = () => {
  const f = useF(), cx = camX(f), b = f < TOUCHE ? mix(-900, bx(TOUCHE), p(f, 573, TOUCHE - 573, E.doux)) : bx(f), av = mix(-600, 2700, p(f, 566, 20, E.jet)), d = disque(f), v = f < TOUCHE && f > 570 ? vitesse((q) => disque(q).y, f) : 0;
  const som = Math.max(51409.96, f < TOUCHE ? 51409.96 : valeur(bx(f))), choc = p(f, TOUCHE, 14, E.jet), s = 1 + Math.max(0, f - 566) * 0.0009;
  const rond = p(f, 562, 9, E.jet), trait = p(f, VIRE + 2, 6, lin);
  return (
    <AbsoluteFill style={{ transformOrigin: "1130px 540px", transform: `scale(${s})` }}>
      {f >= 566 ? (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <linearGradient id="aire10" x1="0" y1="600" x2="0" y2="1080" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={T.turqVif} stopOpacity=".2" /><stop offset="1" stopColor={T.turqVif} stopOpacity="0" /></linearGradient>
            <linearGradient id="plein10" x1={b - 900} y1="0" x2={b} y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffffff" /><stop offset=".7" stopColor="#ffffff" /><stop offset="1" stopColor={T.turqVif} /></linearGradient>
          </defs>
          <g transform={`translate(${-cx} 0)`}>
            <path d={trace(-900, Math.max(-876, av))} fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="3.4" strokeLinecap="round" />
            {b > -880 ? <><path d={`${trace(-900, b)} L${b} 1100 L-900 1100Z`} fill="url(#aire10)" /><path d={trace(-900, b)} fill="none" stroke="url(#plein10)" strokeWidth="5" strokeLinecap="round" /></> : null}
            {EV.slice(1, 4).map((e, i) => { const o = p(av, e.x - 60, 200, lin), ok = f >= TOUCHE ? p(b, e.x - 26, 60, lin) : 0, y = yv(e.v); return <g key={i} opacity={o}><line x1={e.x} x2={e.x} y1={y + 24} y2={1100} stroke="#fff" strokeOpacity={0.2 + 0.24 * ok} strokeWidth="2" /><circle cx={e.x} cy={y} r={mix(13, 20, ok)} fill="#04090a" stroke={mel("#8c9698", "#ffffff", ok)} strokeWidth="4.5" /></g>; })}
            {choc > 0 && choc < 1 ? <ellipse cx={bx(TOUCHE)} cy={yx(bx(TOUCHE))} rx={40 + 170 * choc} ry={8 + 34 * choc} fill="none" stroke={T.turqVif} strokeWidth={3} opacity={0.8 * (1 - choc)} /> : null}
          </g>
        </svg>
      ) : null}
      {EV.slice(1, 4).map((e, i) => {
        const q = [598.5, 612.5, 628][i], x = e.x - cx, y = yv(e.v), bas = i < 2;
        return f > q - 4 ? <div key={i} style={{ position: "absolute", left: x + (bas ? 30 : -14), top: bas ? y + (i ? 40 : 108) : y - 190, ...UI, opacity: p(x, 10, 130, lin) * (1 - p(f, PAPIER + 1, 4, lin)) }}><div style={{ fontSize: 34, fontWeight: 430, color: "#93a0a1" }}><Balaye de={q - 3} duree={9} couleur="#93a0a1" flou={3}>{e.n}</Balaye></div><div style={{ fontSize: 50, fontWeight: 500, letterSpacing: "-0.03em", fontFeatureSettings: CHIF, color: "#fff" }}><Balaye de={q - 1} duree={10} flou={4}>{e.m}</Balaye></div></div> : null;
      })}
      <div style={{ ...UI, position: "absolute", left: 176, top: 128, color: "#fff", opacity: 1 - p(f, PAPIER + 1, 4, lin) }}>
        <div style={{ fontSize: 44, fontWeight: 460 }}><Balaye de={567} duree={10}>Compte courant</Balaye></div>
        <div style={{ fontSize: 158, fontWeight: 330, letterSpacing: "-0.05em", lineHeight: 1.14, marginLeft: -6, fontFeatureSettings: CHIF, wordSpacing: "-0.08em" }}><Balaye de={570} duree={12} flou={10}>{euros(som)}</Balaye></div>
        <div style={{ fontSize: 38, fontWeight: 430, color: "#8d999a", marginTop: 4 }}><Balaye de={575} duree={11} couleur="#8d999a" flou={4}>Rapproché ligne à ligne</Balaye></div>
      </div>
      {f < PAPIER + 2 ? (
        <FlouMouvement vy={v * 0.8} style={{ position: "absolute", left: d.x - d.c / 2, top: d.y - d.c / 2, width: d.c, height: d.c }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: mix(0.27, 0.5, rond) * d.c, background: `rgba(245,247,247,${trait})`, boxShadow: `0 0 ${60 * trait}px rgba(140,240,236,${0.34 * trait}), 0 20px 40px -14px rgba(0,0,0,${0.5 * trait})`, display: "grid", placeItems: "center", overflow: "hidden" }}><PenLine size={d.c * 0.56} strokeWidth={1.6} color={mel("#ffffff", "#0b0b0c", trait)} style={{ opacity: 1 - p(f, 561, 6, lin) }} /></div>
        </FlouMouvement>
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────── 641-702 · « Tout est prêt. » : la lumière du disque inonde l'écran, il reste un point ───────── */
export const GONFLE = 691;
const TP = 262, FX = 960 - (5.62 * TP) / 2 - 26, BASE = 628, PX = FX + 5.62 * TP * 0.984 + 28, PY = BASE - 21;
const point = (f: number) => { const a = disque(PAPIER), t = p(f, PAPIER + 1, 15, E.recul); return { x: mix(a.x, PX, t), y: mix(a.y, PY, t) - Math.sin(t * Math.PI) * 130, c: mix(68, 42, t) }; };
export const Pret: React.FC = () => {
  const f = useF(), d = point(f), a = disque(PAPIER), s = 1 + (f - PAPIER) * 0.0011;
  return (
    <>
      <Iris10 de={PAPIER - 1} x={a.x} y={a.y} vite={1.25}><AbsoluteFill style={{ background: T.papier }} /></Iris10>
      <AbsoluteFill style={{ background: T.papier, opacity: p(f, PAPIER + 9, 3, lin) }} />
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <div style={{ ...VOIX, position: "absolute", left: FX, top: BASE - TP * 0.95, fontSize: TP, lineHeight: 1.2, color: T.encre }}><Balaye de={PAPIER + 6} duree={13} a={GONFLE} dureeSortie={8} couleur={T.encre} teinte={T.turq} flou={12}>Tout est prêt</Balaye></div>
        {f < GONFLE ? <FlouMouvement vx={vitesse((q) => point(q).x, f) * 0.6} style={{ position: "absolute", left: d.x - d.c / 2, top: d.y - d.c / 2, width: d.c, height: d.c }}><div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: mel("#f5f7f7", T.encre, p(f, PAPIER, 4, lin)) }} /></FlouMouvement> : null}
      </AbsoluteFill>
    </>
  );
};

/* ───────── 691-876 · la fiche ───────── */
const LF = 760, HF = 528, HF2 = 664;
const LIGNES = [["12", "factures", "lues"], ["8", "messages", "rédigés"], ["6", "relances", "écrites"], ["3", "réponses", "rédigées"]];
export const DOCS = 735, RANGE = 802, CLIC = 857, NUIT = 872;
const ombre = "0 2px 5px rgba(40,34,24,.05), 0 18px 34px -10px rgba(60,50,36,.12), 26px 46px 90px -20px rgba(70,58,40,.20)";

/* ── les trois documents ── */
const encre: React.CSSProperties = { ...UI, color: T.encre };
const Ligne: React.FC<{ a: React.ReactNode; b: React.ReactNode; h?: number; fort?: boolean; doux?: boolean; haut?: boolean }> = ({ a, b, h = 62, fort, doux, haut }) => <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: h, borderTop: haut === false ? undefined : "1.5px solid #ecebe7", fontSize: fort ? 34 : 27, fontWeight: fort ? 600 : 440, color: doux ? "#807f7b" : T.encre }}><span>{a}</span><span style={{ fontFeatureSettings: CHIF }}>{b}</span></div>;
/** Didone à pleins renforcés : à la taille d'affichage, ses déliés disparaissent. */ const PLEIN: React.CSSProperties = { fontVariationSettings: '"opsz" 20' };
const DocFacture: React.FC = () => (
  <div style={{ ...encre, padding: "54px 52px 0" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ fontFamily: IMPRIME, ...PLEIN, fontSize: 84, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1 }}>Facture</span><span style={{ fontSize: 30, fontWeight: 520 }}>F-2053</span></div>
    <div style={{ margin: "34px 0 34px", fontSize: 27, color: "#807f7b", lineHeight: 1.42 }}>Client<br /><span style={{ color: T.encre, fontSize: 34, fontWeight: 560 }}>Atelier Bertin</span></div>
    <Ligne a="Câble 2,5 mm², couronne 100 m" b="1 240,00 €" h={74} /><Ligne a="Disjoncteur 16 A" b="480,00 €" h={74} /><Ligne a="Gaine ICTA 20, couronne 100 m" b="360,00 €" h={74} />
    <div style={{ height: 20 }} />
    <Ligne a="Hors taxes" b="2 080,00 €" doux h={56} /><Ligne a="TVA 20 %" b="416,00 €" doux haut={false} h={48} /><Ligne a="Toutes taxes" b="2 496,00 €" fort h={88} />
  </div>
);
const DocBanque: React.FC = () => {
  const L = 632, H0 = 214, pt = (x: number) => ({ x: (x / 1760) * L, y: ((yx(x) - 600) / 290) * H0 }), d = Array.from({ length: 89 }, (_, i) => pt(i * 20)).map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join("");
  return (
    <div style={{ ...UI, color: "#fff", padding: "48px 52px" }}>
      <div style={{ fontSize: 34, fontWeight: 460 }}>Compte courant</div>
      <div style={{ fontSize: 100, fontWeight: 340, letterSpacing: "-0.05em", lineHeight: 1.2, fontFeatureSettings: CHIF, wordSpacing: "-0.08em", marginLeft: -4 }}>54 210,36 €</div>
      <div style={{ fontSize: 28, fontWeight: 430, color: "#8d999a" }}>3 mouvements rapprochés</div>
      <svg width={L} height={330} viewBox={`0 -20 ${L} 330`} style={{ display: "block", marginTop: 26, overflow: "visible" }}>
        {[600, 1180, 1760].map((x) => <line key={x} x1={pt(x).x} x2={pt(x).x} y1={-14} y2={H0 + 44} stroke="#fff" strokeOpacity=".16" strokeWidth="2" />)}
        <path d={d} fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
        {[600, 1180, 1760].map((x) => <circle key={x} cx={pt(x).x} cy={pt(x).y} r="12" fill="#07090a" stroke="#fff" strokeWidth="4" />)}
        {["Roux", "Loyer", "Bertin"].map((n, i) => <text key={n} x={pt([600, 1180, 1760][i]).x} y={H0 + 84} textAnchor={i === 2 ? "end" : "middle"} fill="#7f8b8c" fontFamily="Inter" fontSize="27" fontWeight="440" letterSpacing="-.5">{n}</text>)}
      </svg>
    </div>
  );
};
const DocReponse: React.FC = () => (
  <div style={{ ...encre, padding: "72px 54px" }}>
    <div style={{ fontSize: 27, color: "#807f7b" }}>Réponse à une demande de devis</div>
    <div style={{ fontFamily: IMPRIME, ...PLEIN, fontSize: 72, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.1, margin: "14px 0 26px" }}>Vos 40 prises,<br />notre proposition</div>
    <div style={{ fontSize: 30, fontWeight: 440, lineHeight: 1.5, color: "#3b3b3d" }}>Bonjour, voici notre proposition<br />pour vos 40 prises.</div>
  </div>
);
const PIECES = [
  { K: DocFacture, x: -806, y: -52, w: 700, h: 800, r: 26, fond: "#ffffff", aplat: "#bfeeea", rot: -1.2 },
  { K: DocBanque, x: 782, y: -206, w: 736, h: 632, r: 48, fond: "#07090a", aplat: "#0d7f7d", rot: 0.8 },
  { K: DocReponse, x: 330, y: 520, w: 760, h: 600, r: 26, fond: "#ffffff", aplat: "#d5f4f1", rot: 0.6 },
];

const Curseur10: React.FC<{ x: number; y: number; appui: number; o: number }> = ({ x, y, appui, o }) => (
  <svg viewBox="0 0 48 48" width={104} height={104} style={{ position: "absolute", left: x - 14, top: y - 12, opacity: o, transform: `scale(${1 - 0.14 * appui})`, transformOrigin: "14% 12%", filter: "drop-shadow(0 10px 14px rgba(0,0,0,.26))" }}><path d="M7 6 L40.500 20.500 L26.200 25.600 L20.400 40 Z" fill="#08080a" stroke="#fff" strokeWidth="3" strokeLinejoin="round" /></svg>
);

export const Fiche: React.FC = () => {
  const f = useF(), u = f - GONFLE;
  /* le point gonfle, s'éclaircit, devient fiche */
  const g = p(f, GONFLE, 8.5, E.chute), m = f < GONFLE + 7.5 ? 0 : amorti(f, GONFLE + 7.5, 3.6), pied = amorti(f, RANGE + 8, 4.2), dep = p(f, RANGE + 1, 15, E.recul);
  const ferme = p(f, CLIC + 5, 10, E.recul), rentre = p(f, CLIC + 6, 13, E.recul);
  const H = mix(HF, HF2, pied), s0 = 1 + (GONFLE - PAPIER) * 0.0011, x0 = 960 + (PX - 960) * s0, y0 = 540 + (PY - 540) * s0;
  const X = (q: number) => mix(mix(mix(x0, 960, amorti(q, GONFLE + 2, 4.2)), 1378, p(q, RANGE + 1, 15, E.recul)), 960, p(q, CLIC + 6, 13, E.recul)), Y = mix(mix(y0, 540, amorti(f, GONFLE + 2, 4.2)), 540, dep);
  const cote = mix(42, 300, g), w = mix(mix(cote, LF, m), 132, ferme), h = mix(mix(cote, H, m), 132, ferme), r = mix(mix(cote / 2, 38, m), 66, ferme);
  const fond = ferme > 0 ? "#ffffff" : mel(mel(T.encre, "#9fa6a7", p(f, GONFLE + 1, 5, lin)), "#ffffff", p(f, GONFLE + 5, 5, lin));
  /* caméra : elle recule pour laisser place aux documents, puis revient */
  const cam = suivre<{ s: number }>(f, [{ f: GONFLE, s: 1 }, { f: 731, s: 1.045, ease: lin }, { f: 748, s: 0.815, ease: E.recul }, { f: RANGE, s: 0.79, ease: lin }, { f: RANGE + 16, s: 1, ease: E.recul }, { f: CLIC + 6, s: 1.035, ease: lin }, { f: CLIC + 18, s: 1, ease: E.recul }]).s;
  const tour = ((f - DOCS) * 0.115 * Math.PI) / 180, contenu = p(f, CLIC + 4, 4, lin);
  /* curseur : sort de derrière la fiche, descend les lignes, clique */
  const cur = suivre<{ x: number; y: number }>(f, [{ f: RANGE + 8, x: 1560, y: 330 }, { f: RANGE + 17, x: 1660, y: 418, ease: E.jet }, { f: RANGE + 35, x: 1640, y: 660, ease: E.doux }, { f: CLIC - 5, x: 1638, y: 806, ease: E.recul }, { f: CLIC + 12, x: 1644, y: 812, ease: lin }]);
  const appui = f < CLIC ? p(f, CLIC - 3, 3, lin) : 1 - p(f, CLIC + 1, 6, lin), onde = p(f, CLIC, 13, E.jet);
  const survol = f > RANGE + 14 && f < CLIC - 12 ? Math.min(3, Math.max(0, (cur.y - 372) / 92)) : -1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${cam})` }}>
        {/* documents */}
        {PIECES.map((d, k) => {
          const de = DOCS + k * 1.9, a = RANGE + k * 1.4; if (f < de || f > a + 7) return null;
          const e = amorti(f, de, 2.6), z = p(f, a, 6.5, E.chute), n = e * (1 - z), c = p(f, de + 3.5 + k * 0.9, 14, E.jet) * (1 - p(f, a - 5, 5, lin));
          const px = d.x * Math.cos(tour) - d.y * Math.sin(tour), py = d.x * Math.sin(tour) + d.y * Math.cos(tour), masque = c < 1 ? `linear-gradient(100deg,#000 ${c * 140 - 40}%,transparent ${c * 140}%)` : undefined;
          return (
            <FlouMouvement key={k} vx={e < 0.97 ? Math.abs(px) * 0.09 * (1 - e) : z * 34} style={{ position: "absolute", left: 960 + px * n - d.w / 2, top: 540 + py * n - d.h / 2, width: d.w, height: d.h, transform: `rotate(${d.rot * n}deg) scale(${mix(0.55, 1, n)})`, opacity: p(f, de, 1.5, lin) }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: d.r, overflow: "hidden", background: `linear-gradient(100deg,${d.fond} ${c * 150 - 60}%,${d.aplat} ${c * 150}%)`, boxShadow: ombre }}><div style={{ position: "absolute", inset: 0, maskImage: masque, WebkitMaskImage: masque }}><d.K /></div></div>
            </FlouMouvement>
          );
        })}
        {/* la fiche */}
        <FlouMouvement vx={vitesse(X, f) * 0.5} style={{ position: "absolute", left: X(f) - w / 2, top: Y - h / 2, width: w, height: h }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: r, background: fond, boxShadow: `0 0 0 1.5px rgba(60,50,36,${0.05 * m}), ${ombre}`, overflow: "hidden", opacity: 1 }}>
            {ferme > 0 ? <div style={{ position: "absolute", inset: 0, background: `linear-gradient(215deg,#63e6dd,#0a8f8d)`, opacity: p(f, CLIC + 6, 6, lin) }} /> : null}
            <div style={{ position: "absolute", left: "50%", top: 0, width: LF, height: HF2, marginLeft: -LF / 2, opacity: 1 - contenu }}>
              <div style={{ ...UI, position: "absolute", left: 50, right: 50, top: 0, height: 122, display: "flex", alignItems: "center", fontSize: 50, fontWeight: 600, letterSpacing: "-0.035em", borderBottom: `2px solid rgba(20,20,20,${0.08 * p(f, GONFLE + 11, 8, lin)})` }}>
                <Balaye de={GONFLE + 11} duree={11} couleur={T.encre} teinte={T.turq}>Prêt à valider</Balaye>
                <span style={{ marginLeft: "auto", fontSize: 32, fontWeight: 440, letterSpacing: "-0.02em" }}><Balaye de={GONFLE + 12} duree={9} couleur="#8b8b90" teinte={T.turq} flou={3}>Mardi</Balaye></span>
              </div>
              {LIGNES.map(([n, a, b], i) => {
                const q = 713 + i * 4.6, t = p(f, q, 9, lin), o = p(f, GONFLE + 11 + i * 1.5, 5, lin), sv = survol < 0 ? 0 : Math.max(0, 1 - Math.abs(survol - i) * 1.5);
                return (
                  <div key={i} style={{ ...UI, position: "absolute", left: 26, right: 26, top: 136 + i * 92, height: 92, borderRadius: 24, background: `rgba(12,179,176,${0.09 * sv})`, padding: "0 24px", display: "flex", alignItems: "center", gap: 26, fontSize: 46, fontWeight: 470, letterSpacing: "-0.034em", opacity: o }}>
                    <span style={{ width: 58, height: 58, display: "grid", placeItems: "center" }}>{t > 0.02 ? <Coche10 t={t} taille={58} /> : <Arc taille={46} couleur={T.turq} epais={3} />}</span>
                    <span><span style={{ fontWeight: 640, color: T.encre, fontFeatureSettings: CHIF, display: "inline-block", width: 58, textAlign: "right", marginRight: 16 }}><Balaye de={GONFLE + 12 + i * 2} duree={8} couleur={T.encre} teinte={T.turq} flou={4}>{n}</Balaye></span><Balaye de={GONFLE + 13 + i * 2} duree={9} couleur={T.encre} teinte={T.turq} flou={4}>{a}</Balaye><span style={{ whiteSpace: "pre" }}> </span><Balaye de={q + 1} duree={14} couleur={T.encre} teinte={T.turqVif} bande={0.9} flou={4}>{b}</Balaye></span>
                  </div>
                );
              })}
              <div style={{ ...UI, position: "absolute", left: 50, right: 50, top: 530, height: 88, display: "flex", gap: 18, opacity: p(f, RANGE + 10, 7, lin), transform: `translateY(${(1 - pied) * 26}px)`, fontSize: 40, fontWeight: 540 }}>
                <span style={{ flex: 1, borderRadius: 26, boxShadow: "inset 0 0 0 2.5px #e3e2df", display: "grid", placeItems: "center", color: "#55555a" }}>Corriger</span>
                <span style={{ flex: 1.35, borderRadius: 26, background: `linear-gradient(180deg,${mel("#2c2c30", "#12b9b6", appui)},${mel("#08080a", "#078280", appui)})`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.2), 0 14px 26px -12px rgba(0,0,0,.45)", transform: `scale(${1 - 0.045 * appui})` }}><Check size={38} strokeWidth={2.4} />Valider</span>
              </div>
            </div>
            {ferme > 0 ? <svg viewBox="0 0 58 58" width={132} height={132} style={{ position: "absolute", left: "50%", top: "50%", marginLeft: -66, marginTop: -66 }}><path d="M18.4 29.8 L25.7 37 L40 21.8" fill="none" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p(f, CLIC + 11, 7, E.jet)} 2`} /></svg> : null}
          </div>
        </FlouMouvement>
        {onde > 0 && onde < 1 ? [1, 0.6].map((k) => <div key={k} style={{ position: "absolute", left: 1638 - 190 * k * onde, top: 806 - 190 * k * onde, width: 380 * k * onde, height: 380 * k * onde, borderRadius: "50%", border: `3px solid ${T.turq}`, background: `rgba(12,179,176,${0.12 * (1 - onde)})`, opacity: 1 - onde }} />) : null}
        <Curseur10 x={cur.x} y={cur.y} appui={appui} o={p(f, RANGE + 9, 3, lin) * (1 - p(f, CLIC + 6, 5, lin))} />
      </AbsoluteFill>
      <div style={{ ...VOIX, position: "absolute", left: 122, top: 540 - 170, fontSize: 147, lineHeight: 1.16, color: T.encre, transform: `translateX(${-rentre * 60}px)`, opacity: u > 0 ? 1 : 0 }}>
        <div><Balaye de={RANGE + 9} duree={12} a={CLIC + 4} dureeSortie={7} couleur={T.encre} teinte={T.turq} flou={8}>Vous relisez.</Balaye></div>
        <div><Balaye de={CLIC - 21} duree={12} a={CLIC + 5} dureeSortie={7} couleur={T.encre} teinte={T.turq} flou={8}>Vous validez.</Balaye></div>
      </div>
    </AbsoluteFill>
  );
};

