import React from "react";
import { AbsoluteFill } from "remotion";
import { Tag } from "lucide-react";
import { Avancee, Etat, Puce, TITRE, base } from "../../kit/Cartes";
import { E, GEIST, amorti, melange, mix, ms, p, useF } from "../../kit/theme";
import { Tuile } from "../../kit/Objets";
import { LANTERNE } from "./Fin";
import { ARTICLES, EcartMini, Euros, MATIERE, Pastille, TableauxFlous } from "./cartes4";
import { ACCENT, Fleche, Onde, Reflet, Soir, Titre } from "./pieces";

/** Le plan clé puis la réponse : la même pilule, du papier au bouton, du bouton à la liste des prix. */
const PIL = { x: 1012, y: 549, w: 404, h: 122, r: 61 }, PAN = { x: 300, y: 132, w: 1320, h: 816, r: 56 };
const OUI = { x: 60, y: 640, w: 330, h: 112 };
const CREME = "#f6f2ec", LISERE = "inset 0 0 0 1.5px rgba(70,44,26,.05)";

const Ouverture: React.FC = () => { const f = useF(), gris = p(f, 890, 14, E.doux), m = p(f, 888, 20, E.recul), sort = p(f, 934, ms(190), E.doux), z = 1 + Math.max(0, f - 850) * 0.001;
  return <AbsoluteFill style={{ transform: `scale(${z})` }}>
    <div style={{ position: "absolute", left: 0, width: 1920, top: mix(478, 396, m), opacity: 1 - sort, filter: sort > 0.02 ? `blur(${sort * 16}px)` : undefined, transform: `scale(${1 + sort * 0.05})` }}><Titre lignes={[["Il ne vous montre pas un tableau."]]} de={844} taille={104} aligne="center" couleur={melange("#0f0f10", "#b4b0aa", gris)} style={{ left: 0, width: 1920 }} /></div>
    {f > 893 ? <div style={{ opacity: 1 - sort, filter: sort > 0.02 ? `blur(${sort * 16}px)` : undefined, transform: `translateX(${-sort * 70}px)` }}><Titre lignes={[["Il vous dit"]]} de={896} taille={104} aligne="right" couleur="#0f0f10" style={{ right: 1920 - 984, top: 552 }} /></div> : null}
  </AbsoluteFill>; };

export const Reponse: React.FC = () => {
  const f = useF(), z = 1 + Math.max(0, f - 850) * 0.001, ap = p(f, 905, 17), k = amorti(f, 936, ms(150)), kh = amorti(f, 936, ms(95)), roule = p(f, 936, ms(160), E.doux);
  const r0 = { x: 960 + (PIL.x - 960) * z, y: 540 + (PIL.y - 540) * z, w: PIL.w * z, h: PIL.h * z };
  // caméra : macro sur « Oui »
  const mac = p(f, 984, 20, E.recul), clic = 1008, app = f >= clic ? Math.max(0, 1 - Math.abs(f - clic - 1.5) / 3.5) : 0, S = mix(1, 3.5, mac) * (1 + Math.max(0, f - 960) * 0.0006), cx = mix(960, PAN.x + OUI.x + OUI.w / 2 - 4, mac), cy = mix(540, PAN.y + OUI.y + OUI.h / 2 - 6, mac);
  const X = (x: number) => 960 + S * (x - cx), Y = (y: number) => 540 + S * (y - cy);
  const b = { x: X(PAN.x + OUI.x), y: Y(PAN.y + OUI.y), w: OUI.w * S, h: OUI.h * S }, vif = p(f, clic, 5, E.arrivee);
  const flot = f > 1023 ? 1 : amorti(f, 1011.3, ms(85)), arr = p(f, 1015, 20, E.arrivee), CA = { x: 260, y: 78, w: 1400, h: 924 };
  // dans la liste : macro qui descend de ligne en ligne, puis recul
  const suit = 1 - p(f, 1058, 19, E.recul), rang = p(f, 1036, 12, E.recul) + p(f, 1048, 12, E.recul), LY = (i: number) => CA.y + 300 + i * 152 + 68;
  const Z = mix(1, 1.4, suit) * (1 + Math.max(0, f - 1020) * 0.0009), px0 = mix(960, 948, suit), py0 = mix(540, LY(0) + 40 + rang * 118, suit), inc = suit;
  const plie = p(f, 1080, 11, E.chute), iris = p(f, 1085, 13, E.milieu);
  const pan = { x: mix(r0.x, PAN.x, k), y: mix(r0.y, PAN.y, kh), w: mix(r0.w, PAN.w, k), h: mix(r0.h, PAN.h, kh), r: mix(61 * z, PAN.r, k) }, dw = PAN.w - pan.w, dedans = p(f, 940, 7, E.doux);
  const px = mix(1560, b.x + b.w * 0.665, p(f, 984, 21, E.recul)), py = mix(1190, b.y + b.h * 0.63, p(f, 984, 21, E.recul));
  const msg = (d: number) => { const t = p(f, d, 14); return { opacity: Math.min(1, t * 2), transform: `translateY(${(1 - t) * 34}px) scale(${mix(0.94, 1, t)})`, transformOrigin: "0 100%", filter: t < 0.9 ? `blur(${(1 - t) * 7}px)` : undefined } as React.CSSProperties; };
  const COL = "1fr 190px 256px 300px", faits = Math.min(3, Math.max(0, Math.floor((f - 1044) / 12) + 1));
  return <AbsoluteFill style={{ background: f < 854 ? undefined : "#fff", overflow: "hidden", clipPath: iris > 0 ? `circle(${mix(1240, 7, iris)}px at ${mix(960, LANTERNE.x, iris)}px ${mix(540, LANTERNE.y, iris)}px)` : undefined }}>
    {flot < 1 ? <AbsoluteFill>
      <Soir o={p(f, 845.5, 8.5, E.doux)} vif={1 - p(f, 850, 40)} />
      <TableauxFlous de={849} fin={886} />
      <Ouverture />
      {f > 903 ? <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - S * cx}px,${540 - S * cy}px) scale(${S})` }}>
        <div style={{ position: "absolute", left: pan.x, top: pan.y, width: pan.w, height: pan.h, borderRadius: pan.r, overflow: "hidden", background: "#fff", boxShadow: `0 0 0 1.5px rgba(70,40,24,.05), 0 ${mix(14, 70, k)}px ${mix(38, 120, k)}px ${mix(0, -24, k)}px rgba(130,68,34,${mix(0.16, 0.46, k)}), 0 3px 8px rgba(90,50,28,.08)`, opacity: Math.min(1, ap * 2), transform: `translateY(${(1 - ap) * 74}px) scale(${mix(0.72, 1, ap)})`, filter: ap < 0.95 ? `blur(${(1 - ap) * 10}px)` : undefined }}>
          {roule < 1 ? <div style={{ position: "absolute", left: 124 * z, top: 0, height: PIL.h * z, display: "flex", alignItems: "center", fontFamily: GEIST, fontWeight: 600, fontSize: 63 * z, letterSpacing: "-0.043em", color: "#0f0f10", whiteSpace: "nowrap", opacity: 1 - roule, filter: roule > 0.02 ? `blur(${roule * 10}px)` : undefined, transform: `translateX(${roule * 40}px)` }}>quoi faire</div> : null}
          <div style={{ position: "absolute", left: mix(20 * z, 60, k), top: mix(19 * z, 44, k), width: 84, height: 84, zIndex: 2, transformOrigin: "0 0", transform: `scale(${mix(z, 74 / 84, k)})` }}><Tuile taille={84} eclat={0} /></div>
          <Reflet de={917} />
          {f > 938 ? <div style={{ position: "absolute", left: 0, top: 0, width: PAN.w, height: PAN.h, opacity: dedans, color: "#17140f", fontFamily: GEIST, letterSpacing: "-0.025em" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(1000px 520px at 12% 0%, rgba(255,226,204,.5), transparent 70%)", borderRadius: PAN.r }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 222, background: "linear-gradient(180deg,#fcfaf7,#f7f3ee)", borderTop: "1.5px solid #ede8e2" }} />
            <div style={{ position: "absolute", left: 60, right: 60 + dw, top: 44, display: "flex", alignItems: "center", gap: 22 }}><span style={{ width: 74, height: 74 }} /><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 38, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.1 }}>Omega</b><span style={{ fontSize: 25, color: "#8b857d" }}>À l’instant</span></span>
              <Etat ton="ambre" taille={27}>À valider</Etat></div>
            {/* le constat, avec sa preuve : les deux prix qui se rejoignent */}
            <div style={{ position: "absolute", left: 60, top: 158, width: 1200 - dw, height: 206, overflow: "hidden", boxSizing: "border-box", background: CREME, boxShadow: LISERE, borderRadius: "38px 38px 38px 12px", display: "flex", alignItems: "center", padding: "0 44px 0 40px", ...msg(943) }}><span style={{ flex: 1, fontSize: 39, fontWeight: 500, lineHeight: 1.24, letterSpacing: "-0.03em", color: "#7a736a", whiteSpace: "nowrap" }}><b style={{ fontWeight: 600, color: "#17140f" }}>Papeteries Dumas</b> a augmenté<br />ses prix depuis mars.<br /><b style={{ fontWeight: 600, color: "#17140f" }}>Vos prix de vente</b> n’ont pas bougé.</span><EcartMini w={430} h={136} de={949} clair /></div>
            {/* rien n’est vide en attendant : les boutons en creux, puis Omega qui écrit */}
            {([[OUI.x, OUI.w, 973], [OUI.x + OUI.w + 28, 420, 977]] as const).map(([x, w, d]) => <div key={x} style={{ position: "absolute", left: x, top: OUI.y, width: w, height: OUI.h, borderRadius: OUI.h / 2, background: "#f1ede7", opacity: 1 - p(f, d + 2, 6) }} />)}
            {f < 963 ? <div style={{ position: "absolute", left: 60, top: 392, width: 168, height: 92, background: CREME, boxShadow: LISERE, borderRadius: "38px 38px 38px 12px", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, ...msg(947), opacity: p(f, 947, 5) * (1 - p(f, 960, 3)) }}>{[0, 1, 2].map((i) => { const o = 0.5 + 0.5 * Math.sin((f - 947) / 2.1 - i * 1.1); return <span key={i} style={{ width: 17, height: 17, borderRadius: 9, background: "#6d665e", opacity: mix(0.3, 0.95, o), transform: `translateY(${-6 * o}px)` }} />; })}</div> : null}
            <div style={{ position: "absolute", left: 60, top: 392, background: CREME, boxShadow: LISERE, borderRadius: "38px 38px 38px 12px", padding: "36px 46px 41px", fontSize: 68, fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.043em", whiteSpace: "nowrap", ...msg(961) }}>Je prépare la mise à jour ?</div>
            <div style={{ position: "absolute", right: 60, top: OUI.y, height: OUI.h, display: "flex", alignItems: "center", gap: 24, fontSize: 30, fontWeight: 500, color: "#8b857d", ...msg(980) }}>3 articles<span style={{ display: "flex" }}>{ARTICLES.map((o, i) => <Pastille key={o.nom} I={o.I} m={o.m} taille={68} style={{ marginLeft: i ? 10 : 0 }} />)}</span></div>
            <div style={{ position: "absolute", left: OUI.x, top: OUI.y, width: OUI.w, height: OUI.h, borderRadius: OUI.h / 2, background: `linear-gradient(180deg, ${melange("#ff8f4e", "#ffa063", vif)}, ${melange("#ec6420", "#f47a35", vif)})`, boxShadow: "inset 0 2px 0 rgba(255,255,255,.42), 0 3px 8px rgba(120,50,14,.2), 0 22px 36px -14px rgba(170,72,22,.7)", color: "#fff", display: "grid", placeItems: "center", fontSize: 52, fontWeight: 600, letterSpacing: "-0.035em", ...msg(973), ...(f > 990 ? { transform: `scale(${1 - 0.045 * app})`, transformOrigin: "50% 50%" } : {}) }}>Oui</div>
            <div style={{ position: "absolute", left: OUI.x + OUI.w + 28, top: OUI.y, width: 420, height: OUI.h, borderRadius: OUI.h / 2, background: "#fff", boxShadow: "inset 0 0 0 1.5px rgba(70,44,26,.10), 0 3px 8px rgba(90,50,28,.07)", color: "#3b352e", display: "grid", placeItems: "center", fontSize: 44, fontWeight: 500, letterSpacing: "-0.03em", ...msg(977) }}>Pas maintenant</div>
          </div> : null}
        </div>
      </div> : null}
    </AbsoluteFill> : null}
    {/* le bouton s'ouvre en lumière du soir ; la liste des prix arrive dessus */}
    {flot > 0 ? <div style={{ position: "absolute", left: mix(b.x, -280, flot), top: mix(b.y, -260, flot), width: mix(b.w, 2480, flot), height: mix(b.h, 1600, flot), borderRadius: mix(b.h / 2, 120, flot), background: melange("#f47a35", "#ffd9bf", Math.min(1, flot * 1.15)), overflow: "hidden" }}>{f < 1020 ? <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: GEIST, fontWeight: 600, letterSpacing: "-0.025em", fontSize: 50 * S * (1 + 0.9 * flot), color: "#fff", opacity: Math.max(0, 1 - flot * 1.7), filter: flot > 0.03 ? `blur(${flot * 14}px)` : undefined }}>Oui</span> : null}</div> : null}
    {flot > 0 ? <Soir o={p(f, 1011.5, 8, E.doux)} vif={0.5} sud={70} /> : null}
    {iris > 0 ? <div style={{ position: "absolute", inset: 0, opacity: iris, background: `radial-gradient(circle at ${mix(960, LANTERNE.x, iris)}px ${mix(540, LANTERNE.y, iris)}px, #fffaf0 0, #ffe6c8 ${mix(400, 5, iris)}px, #ffbe8c ${mix(1100, 13, iris)}px)` }} /> : null}
    {f > 1014.9 && plie < 1 ? <div style={{ position: "absolute", inset: 0, perspective: 2400 }}><div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${mix(960, LANTERNE.x, plie)}px,${mix(540, LANTERNE.y, plie) + (1 - arr) * 620}px) rotateX(${(1 - arr) * 26 + 7 * inc}deg) rotateY(${-9 * inc}deg) rotateZ(${1.2 * inc}deg) scale(${Z * mix(1, 0.04, plie)}) translate(${-px0}px,${-py0}px)`, filter: arr < 0.93 || plie > 0.05 ? `blur(${(1 - arr) * 14 + plie * 7}px)` : undefined }}>
      <div style={{ position: "absolute", left: CA.x, top: CA.y, width: CA.w, height: CA.h, borderRadius: mix(48, 460, plie), background: "#fff", boxShadow: "0 0 0 1px rgba(110,60,30,.07), 0 0 0 17px rgba(255,255,255,.5), 0 0 0 18.5px rgba(255,255,255,.5), 0 90px 120px -34px rgba(140,70,34,.5), 0 10px 26px rgba(140,70,34,.12)", overflow: "hidden", ...base }}>
        <div style={{ position: "absolute", left: 64, right: 64, top: 44, display: "flex", alignItems: "center", gap: 26 }}><Puce taille={96} couleurs={MATIERE.couchant}><Tag size={48} strokeWidth={2.2} /></Puce><span style={{ flex: 1 }}><b style={{ ...TITRE, display: "block", fontSize: 52 }}>Prix de vente</b><span style={{ fontSize: 27, fontWeight: 500, color: "#8b857d" }}>Articles achetés à Papeteries Dumas</span></span>
          <span style={{ textAlign: "right" }}><span style={{ display: "block", fontSize: 27, fontWeight: 500, color: "#8b857d", marginBottom: 12 }}><b style={{ color: "#1d1a17", fontWeight: 600 }}>{faits}</b> sur 3 articles</span><span style={{ display: "flex", gap: 8 }}>{[0, 1, 2].map((i) => <span key={i} style={{ width: 66, height: 10, borderRadius: 5, background: "#efece7", overflow: "hidden" }}><span style={{ display: "block", height: 10, borderRadius: 5, width: `${100 * p(f, 1037 + i * 12, 9)}%`, background: "linear-gradient(90deg,#ff9b58,#ec6420)" }} /></span>)}</span></span></div>
        <div style={{ position: "absolute", left: 64, right: 64, top: 172, display: "flex", gap: 48, fontSize: 28, fontWeight: 600, letterSpacing: "-0.018em", color: "#958f87", borderBottom: "2px solid #ece9e4" }}>{["À revoir", "Ventes", "Achats", "Fournisseurs"].map((o, i) => <span key={o} style={{ padding: "0 3px 15px", position: "relative", color: i ? undefined : "#1d1a17" }}>{o}{i ? null : <i style={{ position: "absolute", left: 0, right: 0, bottom: -3, height: 4, borderRadius: 3, background: ACCENT }} />}</span>)}</div>
        <div style={{ position: "absolute", left: 64, right: 64, top: 250, display: "grid", gridTemplateColumns: COL, fontSize: 24, fontWeight: 500, color: "#958f87", padding: "0 24px" }}><span>Article</span><span style={{ textAlign: "right" }}>Prix d’achat</span><span style={{ textAlign: "right" }}>Prix de vente</span><span style={{ paddingLeft: 54 }}>Marge</span></div>
        {[443, 595].map((y, i) => { const act = (k: number) => p(f, 1023 + k * 12, 6) * (1 - p(f, 1040 + k * 12, 12, E.doux)); return <span key={y} style={{ position: "absolute", left: 88, right: 88, top: y, height: 2, background: "#efece7", opacity: 1 - Math.max(act(i), act(i + 1)) }} />; })}
        {ARTICLES.map((o, i) => { const d = 1027 + i * 12, on = p(f, d - 4, 6) * (1 - p(f, d + 13, 12, E.doux)), att = 1 - p(f, d - 3, 5, E.doux), bal = p(f, d - 2, 18, E.doux); return <div key={o.nom} style={{ position: "absolute", left: 64, right: 64, top: 300 + i * 152, height: 136, boxSizing: "border-box", borderRadius: 30, display: "grid", gridTemplateColumns: COL, alignItems: "center", padding: "0 24px", overflow: "hidden", background: "#fff", zIndex: on > 0 ? 2 : 1, boxShadow: `0 0 0 ${2.5 * on}px rgba(240,112,44,.42), 0 ${22 * on}px ${40 * on}px -${14 * on}px rgba(130,56,14,${0.4 * on})` }}>
          {bal > 0 && bal < 1 ? <span style={{ position: "absolute", top: 0, bottom: 0, width: 420, left: mix(-420, 1290, bal), background: "linear-gradient(90deg, transparent, rgba(240,112,44,.16), transparent)" }} /> : null}
          <span style={{ display: "flex", alignItems: "center", gap: 24, position: "relative", whiteSpace: "nowrap" }}><Pastille I={o.I} m={o.m} taille={82} /><span><b style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.024em", display: "block", lineHeight: 1.18 }}>{o.nom}</b><span style={{ fontSize: 26, fontWeight: 500, color: "#8b857d" }}>{o.sous}</span></span></span>
          <span style={{ display: "flex", justifyContent: "flex-end", position: "relative" }}><Euros v={o.achat} taille={34} couleur="#8b857d" doux="#b3ada5" graisse={500} /></span>
          <span style={{ position: "relative", height: 56, display: "flex", justifyContent: "flex-end", alignItems: "center" }}>{f > d - 1 ? <Euros v={o.vente} taille={50} de={d} couleur="#1d1a17" /> : null}{att > 0 ? <span style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", opacity: att }}><Etat ton="ambre" taille={25}>À revoir</Etat></span> : null}</span>
          <span style={{ paddingLeft: 54, display: "flex", alignItems: "center", gap: 22, position: "relative" }}><span style={{ flex: 1, height: 16, borderRadius: 8, background: "#f0ede8", boxShadow: "inset 0 1px 2px rgba(40,30,20,.09)" }}><span style={{ display: "block", height: 16, borderRadius: 8, background: "linear-gradient(90deg,#ff9b58,#ec6420)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.35)", width: `${100 * mix(0.16, o.marge, p(f, d, 18))}%` }} /></span><Avancee debut={d - 3} fin={d + 16} taille={48} /></span></div>; })}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 126, background: "linear-gradient(180deg,#fbf9f6,#f6f2ed)", borderTop: "1.5px solid #ece8e2", display: "flex", alignItems: "center", gap: 22, padding: "0 64px" }}><Tuile taille={64} eclat={0} /><span style={{ fontSize: 33, fontWeight: 600, letterSpacing: "-0.024em", flex: 1 }}>Préparé par Omega, validé par vous.</span><span style={{ fontSize: 27, fontWeight: 500, color: "#8b857d" }}>À l’instant</span></div>
      </div></div></div> : null}
    {f < 1014 ? <Onde de={clic} x={px} y={py} r={250} /> : null}
    {f > 983 && f < 1022 ? <Fleche x={px} y={py} s={mix(1.4, 3.1, mac)} appui={app} op={1 - p(f, 1011.5, 3.5, E.doux)} /> : null}
  </AbsoluteFill>;
};
