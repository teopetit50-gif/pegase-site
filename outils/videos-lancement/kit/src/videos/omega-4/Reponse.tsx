import React from "react";
import { AbsoluteFill } from "remotion";
import { Check, Ellipsis, Tag } from "lucide-react";
import { CARTE, CHIFFRE, E, GEIST, amorti, melange, mix, ms, p, useF } from "../../kit/theme";
import { Tuile } from "../../kit/Objets";
import { LANTERNE } from "./Fin";
import { ACCENT, Fleche, Onde, Reflet, Rouleaux, Titre } from "./pieces";

/** Le plan clé puis la réponse : la même pilule, du papier au bouton, du bouton à la liste des prix. */
const PIL = { x: 1012, y: 549, w: 404, h: 122, r: 61 }, PAN = { x: 300, y: 132, w: 1320, h: 816, r: 56 };
const OUI = { x: 60, y: 640, w: 330, h: 112 };
const ART: [string, string, string, string, number][] = [["Cartouche d’encre noire", "Réf. CE-N01", "6,20 €", "8,90 €", 0.78], ["Ramette A4, carton de 5", "Papier", "48,00 €", "62,00 €", 0.66], ["Classeur à levier", "Rangement", "2,40 €", "3,45 €", 0.72]];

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
  const pan = { x: mix(r0.x, PAN.x, k), y: mix(r0.y, PAN.y, kh), w: mix(r0.w, PAN.w, k), h: mix(r0.h, PAN.h, kh), r: mix(61 * z, PAN.r, k) }, noir = p(f, 936, 6, E.jet), dedans = p(f, 940, 7, E.doux);
  const px = mix(1560, b.x + b.w * 0.58, p(f, 984, 21, E.recul)), py = mix(1190, b.y + b.h * 0.60, p(f, 984, 21, E.recul));
  const msg = (d: number) => { const t = p(f, d, 14); return { opacity: Math.min(1, t * 2), transform: `translateY(${(1 - t) * 34}px) scale(${mix(0.94, 1, t)})`, transformOrigin: "0 100%", filter: t < 0.9 ? `blur(${(1 - t) * 7}px)` : undefined } as React.CSSProperties; };
  return <AbsoluteFill style={{ background: f < 850 ? undefined : "#fff", overflow: "hidden", clipPath: iris > 0 ? `circle(${mix(1240, 7, iris)}px at ${mix(960, LANTERNE.x, iris)}px ${mix(540, LANTERNE.y, iris)}px)` : undefined }}>
    {flot < 1 ? <AbsoluteFill>
      <Ouverture />
      {f > 903 ? <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - S * cx}px,${540 - S * cy}px) scale(${S})` }}>
        <div style={{ position: "absolute", left: pan.x, top: pan.y, width: pan.w, height: pan.h, borderRadius: pan.r, overflow: "hidden", background: noir <= 0 ? "#fff" : noir >= 1 ? "#0e0d0c" : `radial-gradient(circle at ${mix(62 * z, 97, k)}px ${mix(61 * z, 81, k)}px, #0e0d0c ${noir * 1500}px, #fff ${noir * 1500 + 60}px)`, boxShadow: `0 0 0 1.5px rgba(20,14,8,${0.07 * (1 - noir)}), 0 ${mix(14, 60, k)}px ${mix(38, 130, k)}px rgba(40,26,14,${mix(0.13, 0.32, k)}), 0 3px 8px rgba(40,26,14,.07)`, opacity: Math.min(1, ap * 2), transform: `translateY(${(1 - ap) * 74}px) scale(${mix(0.72, 1, ap)})`, filter: ap < 0.95 ? `blur(${(1 - ap) * 10}px)` : undefined }}>
          {roule < 1 ? <div style={{ position: "absolute", left: 124 * z, top: 0, height: PIL.h * z, display: "flex", alignItems: "center", fontFamily: GEIST, fontWeight: 600, fontSize: 63 * z, letterSpacing: "-0.043em", color: noir > 0.2 ? "#ffffff" : "#0f0f10", whiteSpace: "nowrap", opacity: 1 - roule, filter: roule > 0.02 ? `blur(${roule * 10}px)` : undefined, transform: `translateX(${roule * 40}px)` }}>quoi faire</div> : null}
          <div style={{ position: "absolute", left: mix(20 * z, 60, k), top: mix(19 * z, 44, k), width: 84, height: 84, transformOrigin: "0 0", transform: `scale(${mix(z, 74 / 84, k)})` }}><Tuile taille={84} eclat={0} /></div>
          <Reflet de={917} />
          {f > 938 ? <div style={{ position: "absolute", left: 0, top: 0, width: PAN.w, height: PAN.h, opacity: dedans, color: "#fff", fontFamily: GEIST, letterSpacing: "-0.025em" }}>
            <div style={{ position: "absolute", left: 60, right: 60, top: 44, display: "flex", alignItems: "center", gap: 22 }}><span style={{ width: 74, height: 74 }} /><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 34, fontWeight: 600, lineHeight: 1.12 }}>Omega</b><span style={{ fontSize: 22, color: "#98938c" }}>À l’instant</span></span><span style={{ width: 62, height: 62, borderRadius: 31, background: "#22201e", display: "grid", placeItems: "center" }}><Ellipsis size={30} color="#fff" /></span></div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 152, height: 1.5, background: "rgba(255,255,255,.10)" }} />
            <div style={{ position: "absolute", left: 60, top: 196, whiteSpace: "nowrap", background: "#2a2826", borderRadius: "38px 38px 38px 12px", padding: "30px 40px 32px", fontSize: 40, lineHeight: 1.28, color: "#efebe5", ...msg(943) }}>Papeteries Dumas a augmenté ses prix depuis mars.<br />Vos prix de vente n’ont pas bougé.</div>
            <div style={{ position: "absolute", left: 60, top: 398, background: "#2a2826", borderRadius: "38px 38px 38px 12px", padding: "34px 44px 38px", fontSize: 62, fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.04em", ...msg(961) }}>Je prépare la mise à jour ?</div>
            <div style={{ position: "absolute", left: OUI.x, top: OUI.y, width: OUI.w, height: OUI.h, borderRadius: OUI.h / 2, background: melange("#ffffff", ACCENT, vif), color: melange("#0f0f10", "#ffffff", vif), display: "grid", placeItems: "center", fontSize: 50, fontWeight: 600, ...msg(973), ...(f > 990 ? { transform: `scale(${1 - 0.045 * app})`, transformOrigin: "50% 50%" } : {}) }}>Oui</div>
            <div style={{ position: "absolute", left: OUI.x + OUI.w + 28, top: OUI.y, width: 420, height: OUI.h, borderRadius: OUI.h / 2, background: "#22201e", color: "#cfcac3", display: "grid", placeItems: "center", fontSize: 44, fontWeight: 500, ...msg(977) }}>Pas maintenant</div>
          </div> : null}
        </div>
      </div> : null}
    </AbsoluteFill> : null}
    {/* l'orange du bouton remplit l'écran ; la liste des prix arrive dessus */}
    {flot > 0 ? <div style={{ position: "absolute", left: mix(b.x, -280, flot), top: mix(b.y, -260, flot), width: mix(b.w, 2480, flot), height: mix(b.h, 1600, flot), borderRadius: mix(b.h / 2, 120, flot), background: melange(ACCENT, "#ec6a27", flot), overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, opacity: flot * (1 - iris), background: "radial-gradient(1200px 820px at 26% 12%, rgba(255,186,120,.62), transparent 70%), radial-gradient(1300px 900px at 92% 104%, rgba(176,58,14,.55), transparent 70%)" }} />{f < 1020 ? <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: GEIST, fontWeight: 600, letterSpacing: "-0.025em", fontSize: 50 * S * (1 + 0.9 * flot), color: "#fff", opacity: Math.max(0, 1 - flot * 1.7), filter: flot > 0.03 ? `blur(${flot * 14}px)` : undefined }}>Oui</span> : null}</div> : null}
    {iris > 0 ? <div style={{ position: "absolute", inset: 0, opacity: iris, background: `radial-gradient(circle at ${mix(960, LANTERNE.x, iris)}px ${mix(540, LANTERNE.y, iris)}px, #fff3dc 0, #ffc079 ${mix(400, 5, iris)}px, #f0702c ${mix(1100, 13, iris)}px)` }} /> : null}
    {f > 1014.9 && plie < 1 ? <div style={{ position: "absolute", inset: 0, perspective: 2400 }}><div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${mix(960, LANTERNE.x, plie)}px,${mix(540, LANTERNE.y, plie) + (1 - arr) * 620}px) rotateX(${(1 - arr) * 26 + 7 * inc}deg) rotateY(${-9 * inc}deg) rotateZ(${1.2 * inc}deg) scale(${Z * mix(1, 0.04, plie)}) translate(${-px0}px,${-py0}px)`, filter: arr < 0.93 || plie > 0.05 ? `blur(${(1 - arr) * 14 + plie * 7}px)` : undefined }}>
      <div style={{ position: "absolute", left: CA.x, top: CA.y, width: CA.w, height: CA.h, borderRadius: mix(48, 460, plie), background: "#fff", boxShadow: "0 0 0 14px rgba(255,240,226,.30), 0 60px 120px rgba(96,30,6,.36), 0 8px 24px rgba(96,30,6,.16)", overflow: "hidden", fontFamily: CARTE, color: "#1d1a17" }}>
        <div style={{ position: "absolute", left: 64, right: 64, top: 50, display: "flex", alignItems: "center", gap: 24 }}><span style={{ width: 82, height: 82, borderRadius: 24, background: "#fdeee3", display: "grid", placeItems: "center" }}><Tag size={38} color="#c2571d" /></span><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 42, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.1 }}>Prix de vente</b><span style={{ fontSize: 25, color: "#8b857d" }}>Articles achetés à Papeteries Dumas</span></span>
          <span style={{ fontSize: 26, color: "#8b857d" }}><b style={{ color: "#1d1a17", fontWeight: 600, fontFamily: CHIFFRE }}>{Math.min(3, Math.max(0, Math.floor((f - 1040) / 12) + 1))}</b> sur 3</span></div>
        <div style={{ position: "absolute", left: 64, right: 64, top: 168, display: "flex", gap: 44, fontSize: 25, color: "#8b857d", borderBottom: "1.5px solid rgba(30,22,14,.09)" }}>{["À revoir", "Ventes", "Achats", "Fournisseurs"].map((o, i) => <span key={o} style={{ paddingBottom: 16, position: "relative", ...(i ? {} : { color: "#1d1a17", fontWeight: 600 }) }}>{o}{i ? null : <i style={{ position: "absolute", left: 0, right: 0, bottom: -2, height: 4, borderRadius: 2, background: ACCENT }} />}</span>)}</div>
        <div style={{ position: "absolute", left: 64, right: 64, top: 246, display: "grid", gridTemplateColumns: "1fr 220px 250px 270px", fontSize: 22, color: "#8b857d", padding: "0 26px" }}><span>Article</span><span style={{ textAlign: "right" }}>Prix d’achat</span><span style={{ textAlign: "right" }}>Prix de vente</span><span style={{ paddingLeft: 60 }}>Marge</span></div>
        {ART.map((a, i) => { const d = 1027 + i * 12, t = p(f, d, 18), on = p(f, d - 4, 6) * (1 - p(f, d + 13, 12, E.doux)), ok = p(f, d + 13, 10), att = 1 - p(f, d - 3, 5, E.doux); return <div key={a[0]} style={{ position: "absolute", left: 64, right: 64, top: 300 + i * 152, height: 136, borderRadius: 26, display: "grid", gridTemplateColumns: "1fr 220px 250px 270px", alignItems: "center", padding: "0 26px", background: `rgba(253,238,227,${on})`, boxShadow: i < 2 ? `0 9px 0 -7.5px rgba(30,22,14,${0.1 * (1 - on)})` : undefined }}>
          <span><b style={{ fontSize: 33, fontWeight: 600, letterSpacing: "-0.01em", display: "block", lineHeight: 1.2 }}>{a[0]}</b><span style={{ fontSize: 22, color: "#8b857d" }}>{a[1]}</span></span>
          <span style={{ textAlign: "right", fontFamily: CHIFFRE, fontSize: 31, color: "#8b857d" }}>{a[2]}</span>
          <span style={{ position: "relative", display: "flex", justifyContent: "flex-end", fontFamily: CHIFFRE, fontWeight: 700, fontSize: 41, letterSpacing: "-0.03em", color: melange(ACCENT, "#1d1a17", ok) }}><span style={{ opacity: 1 - att, display: "flex", transform: "translateY(3px)" }}><Rouleaux texte={a[3]} de={d} duree={18} /></span>{att > 0 ? <span style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", opacity: att, fontFamily: CARTE, fontWeight: 500, fontSize: 24, letterSpacing: 0, color: "#8b857d", background: "#f4f0eb", borderRadius: 20, padding: "7px 18px", whiteSpace: "nowrap" }}>À revoir</span> : null}</span>
          <span style={{ paddingLeft: 60, display: "flex", alignItems: "center", gap: 18 }}><span style={{ flex: 1, height: 14, borderRadius: 7, background: "#f1ede8", overflow: "hidden" }}><span style={{ display: "block", height: 14, borderRadius: 7, background: ACCENT, width: `${100 * mix(0.16, a[4], t)}%` }} /></span><span style={{ width: 42, height: 42, borderRadius: 21, background: "#1d1a17", display: "grid", placeItems: "center", transform: `scale(${ok})` }}><Check size={24} color="#fff" strokeWidth={3} /></span></span></div>; })}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 126, background: "#faf7f3", borderTop: "1.5px solid rgba(30,22,14,.07)", display: "flex", alignItems: "center", gap: 20, padding: "0 64px" }}><Tuile taille={62} eclat={0} /><span style={{ fontSize: 31, fontWeight: 600, flex: 1 }}>Préparé par Omega, validé par vous.</span><span style={{ fontSize: 25, color: "#8b857d" }}>À l’instant</span></div>
      </div></div></div> : null}
    {f < 1014 ? <Onde de={clic} x={px} y={py} r={250} /> : null}
    {f > 983 && f < 1022 ? <Fleche x={px} y={py} s={mix(1.4, 3.1, mac)} appui={app} op={1 - p(f, 1011.5, 3.5, E.doux)} /> : null}
  </AbsoluteFill>;
};
