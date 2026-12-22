import React from "react";
import { AbsoluteFill } from "remotion";
import { Check, Ellipsis, Tag } from "lucide-react";
import { CARTE, CHIFFRE, E, GEIST, melange, mix, p, useF } from "../../kit/theme";
import { Tuile } from "../../kit/Objets";
import { ACCENT, Fleche, Onde, Reflet, Rouleaux, Titre } from "./pieces";

/** Le plan clé puis la réponse : la même pilule, du papier au bouton, du bouton à la liste des prix. */
const PIL = { x: 1012, y: 549, w: 404, h: 122, r: 61 }, PAN = { x: 300, y: 132, w: 1320, h: 816, r: 56 };
const OUI = { x: 74, y: 640, w: 330, h: 112 };
const ART: [string, string, string, string, number][] = [["Cartouche d'encre noire", "Réf. CE-N01", "6,20 €", "8,90 €", 0.78], ["Ramette A4, carton de 5", "Papier", "48,00 €", "62,00 €", 0.66], ["Classeur à levier", "Rangement", "2,40 €", "3,45 €", 0.72]];

const Ouverture: React.FC = () => { const f = useF(), gris = p(f, 890, 14, E.doux), m = p(f, 888, 20, E.recul), sort = p(f, 934, 10, E.sortie), z = 1 + Math.max(0, f - 850) * 0.00055;
  return <AbsoluteFill style={{ transform: `scale(${z})` }}>
    <div style={{ position: "absolute", left: 0, width: 1920, top: mix(478, 396, m), opacity: 1 - sort, filter: sort > 0.02 ? `blur(${sort * 9}px)` : undefined, transform: `translateY(${-sort * 40}px)` }}><Titre lignes={[["Il ne vous montre pas un tableau."]]} de={852} taille={104} aligne="center" couleur={melange("#0f0f10", "#b4b0aa", gris)} style={{ left: 0, width: 1920 }} /></div>
    {f > 893 ? <div style={{ opacity: 1 - sort, filter: sort > 0.02 ? `blur(${sort * 9}px)` : undefined, transform: `translateX(${-sort * 60}px)` }}><Titre lignes={[["Il vous dit"]]} de={896} taille={104} aligne="right" couleur="#0f0f10" style={{ right: 1920 - 984, top: 552 }} /></div> : null}
  </AbsoluteFill>; };

export const Reponse: React.FC = () => {
  const f = useF(), z = 1 + Math.max(0, f - 850) * 0.00055, ap = p(f, 905, 17), k = p(f, 936, 20, E.recul), roule = p(f, 936, 9, E.sortie);
  const r0 = { x: 960 + (PIL.x - 960) * z, y: 540 + (PIL.y - 540) * z, w: PIL.w * z, h: PIL.h * z };
  // caméra : macro sur « Oui »
  const mac = p(f, 984, 20, E.recul), clic = 1008, app = f >= clic ? Math.max(0, 1 - Math.abs(f - clic - 1.5) / 3.5) : 0, S = mix(1, 3.5, mac) * (1 + Math.max(0, f - 960) * 0.0006), cx = mix(960, PAN.x + OUI.x + OUI.w / 2 + 26, mac), cy = mix(540, PAN.y + OUI.y + OUI.h / 2 - 6, mac);
  const X = (x: number) => 960 + S * (x - cx), Y = (y: number) => 540 + S * (y - cy);
  const b = { x: X(PAN.x + OUI.x), y: Y(PAN.y + OUI.y), w: OUI.w * S, h: OUI.h * S }, g = p(f, 1013, 20, E.recul), vif = p(f, clic, 5, E.arrivee), pale = p(f, 1014, 12, E.doux);
  const carte = { x: mix(b.x, 260, g), y: mix(b.y, 96, g), w: mix(b.w, 1400, g), h: mix(b.h, 888, g), r: mix(b.h / 2, 52, g) };
  // dans la liste : on suit les lignes, puis recul
  const suit = p(f, 1020, 14, E.recul) * (1 - p(f, 1058, 20, E.recul)), pas = mix(0, 1, p(f, 1034, 24, E.doux)), Z = 1 + 0.42 * suit, oy = mix(356, 660, pas), lent = 1 + Math.max(0, f - 1074) * 0.0007;
  const pan = { x: mix(r0.x, PAN.x, k), y: mix(r0.y, PAN.y, k), w: mix(r0.w, PAN.w, k), h: mix(r0.h, PAN.h, k), r: mix(61 * z, PAN.r, k) }, noir = p(f, 938, 9, E.doux), dedans = p(f, 948, 12, E.doux);
  const px = mix(1560, b.x + b.w * 0.58, p(f, 984, 21, E.recul)), py = mix(1190, b.y + b.h * 0.60, p(f, 984, 21, E.recul));
  const msg = (d: number) => { const t = p(f, d, 14); return { opacity: Math.min(1, t * 2), transform: `translateY(${(1 - t) * 34}px) scale(${mix(0.94, 1, t)})`, transformOrigin: "0 100%", filter: t < 0.9 ? `blur(${(1 - t) * 7}px)` : undefined } as React.CSSProperties; };
  const iris = p(f, 1084, 16, E.recul);
  return <AbsoluteFill style={{ background: "#fff", overflow: "hidden", clipPath: iris > 0 ? `circle(${mix(1240, 7, iris)}px at 960px ${mix(540, 690, iris)}px)` : undefined }}>
    <AbsoluteFill style={{ opacity: 1 - g }}>
      <Ouverture />
      {f > 903 ? <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - S * cx}px,${540 - S * cy}px) scale(${S})` }}>
        <div style={{ position: "absolute", left: pan.x, top: pan.y, width: pan.w, height: pan.h, borderRadius: pan.r, overflow: "hidden", background: melange("#ffffff", "#0e0d0c", noir), boxShadow: `0 0 0 1.5px rgba(20,14,8,${0.07 * (1 - noir)}), 0 ${mix(14, 60, k)}px ${mix(38, 130, k)}px rgba(40,26,14,${mix(0.13, 0.32, k)}), 0 3px 8px rgba(40,26,14,.07)`, opacity: Math.min(1, ap * 2), transform: `translateY(${(1 - ap) * 74}px) scale(${mix(0.72, 1, ap)})`, filter: ap < 0.95 ? `blur(${(1 - ap) * 10}px)` : undefined }}>
          {roule < 1 ? <div style={{ position: "absolute", left: 20 * z, top: 0, height: PIL.h * z, display: "flex", alignItems: "center", gap: 20, fontFamily: GEIST, fontWeight: 600, fontSize: 63 * z, letterSpacing: "-0.043em", color: "#0f0f10", whiteSpace: "nowrap", opacity: 1 - roule, transform: `translateY(${-roule * 70}px)` }}><Tuile taille={84 * z} eclat={0} />quoi faire</div> : null}
          <Reflet de={917} />
          {f > 944 ? <div style={{ position: "absolute", left: 0, top: 0, width: PAN.w, height: PAN.h, opacity: dedans, color: "#fff", fontFamily: GEIST, letterSpacing: "-0.025em" }}>
            <div style={{ position: "absolute", left: 60, right: 60, top: 44, display: "flex", alignItems: "center", gap: 22 }}><Tuile taille={74} eclat={0} /><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 34, fontWeight: 600, lineHeight: 1.12 }}>Omega</b><span style={{ fontSize: 22, color: "#98938c" }}>À l'instant</span></span><span style={{ width: 62, height: 62, borderRadius: 31, background: "#22201e", display: "grid", placeItems: "center" }}><Ellipsis size={30} color="#fff" /></span></div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 152, height: 1.5, background: "rgba(255,255,255,.10)" }} />
            <div style={{ position: "absolute", left: 60, top: 196, maxWidth: 980, background: "#2a2826", borderRadius: "38px 38px 38px 12px", padding: "30px 40px 32px", fontSize: 40, lineHeight: 1.28, color: "#efebe5", ...msg(953) }}>Papeteries Dumas a augmenté ses prix depuis mars.<br />Vos prix de vente n'ont pas bougé.</div>
            <div style={{ position: "absolute", left: 60, top: 398, background: "#2a2826", borderRadius: "38px 38px 38px 12px", padding: "34px 44px 38px", fontSize: 62, fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.04em", ...msg(964) }}>Je prépare la mise à jour ?</div>
            <div style={{ position: "absolute", left: OUI.x, top: OUI.y, width: OUI.w, height: OUI.h, borderRadius: OUI.h / 2, background: melange("#ffffff", ACCENT, vif), color: melange("#0f0f10", "#ffffff", vif), display: "grid", placeItems: "center", fontSize: 50, fontWeight: 600, ...msg(973), ...(f > 990 ? { transform: `scale(${1 - 0.045 * app})`, transformOrigin: "50% 50%" } : {}) }}>Oui</div>
            <div style={{ position: "absolute", left: OUI.x + OUI.w + 28, top: OUI.y, width: 420, height: OUI.h, borderRadius: OUI.h / 2, background: "#22201e", color: "#cfcac3", display: "grid", placeItems: "center", fontSize: 44, fontWeight: 500, ...msg(977) }}>Pas maintenant</div>
          </div> : null}
        </div>
      </div> : null}
    </AbsoluteFill>
    {/* le bouton s'ouvre et devient la liste des prix */}
    {g > 0 ? <div style={{ position: "absolute", inset: 0, transform: `scale(${Z * lent})`, transformOrigin: `960px ${oy}px` }}>
      <div style={{ position: "absolute", left: carte.x, top: carte.y, width: carte.w, height: carte.h, borderRadius: carte.r, background: melange(ACCENT, "#ffffff", pale), boxShadow: `0 0 0 1.5px rgba(20,14,8,${0.06 * pale}), 0 50px 130px rgba(40,26,14,.17), 0 6px 20px rgba(40,26,14,.06)`, overflow: "hidden", fontFamily: CARTE, color: "#1d1a17" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1400, height: 888, opacity: p(f, 1022, 9, E.doux) }}>
          <div style={{ position: "absolute", left: 64, right: 64, top: 50, display: "flex", alignItems: "center", gap: 24 }}><span style={{ width: 82, height: 82, borderRadius: 24, background: "#fdeee3", display: "grid", placeItems: "center" }}><Tag size={38} color="#c2571d" /></span><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 42, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.1 }}>Prix de vente</b><span style={{ fontSize: 25, color: "#8b857d" }}>Articles achetés à Papeteries Dumas</span></span>
            <span style={{ fontSize: 26, color: "#8b857d", fontFamily: CARTE }}><b style={{ color: "#1d1a17", fontWeight: 600, fontFamily: CHIFFRE }}>{Math.min(3, Math.max(0, Math.floor((f - 1036) / 12) + 1))}</b> sur 3</span></div>
          <div style={{ position: "absolute", left: 64, right: 64, top: 172, height: 6, borderRadius: 3, background: "#f1ede8", overflow: "hidden" }}><div style={{ height: 6, borderRadius: 3, background: ACCENT, width: `${100 * p(f, 1026, 38, E.doux)}%` }} /></div>
          <div style={{ position: "absolute", left: 64, right: 64, top: 206, display: "grid", gridTemplateColumns: "1fr 220px 250px 270px", fontSize: 22, color: "#8b857d", padding: "0 26px" }}><span>Article</span><span style={{ textAlign: "right" }}>Prix d'achat</span><span style={{ textAlign: "right" }}>Prix de vente</span><span style={{ paddingLeft: 60 }}>Marge</span></div>
          {ART.map((a, i) => { const d = 1027 + i * 12, t = p(f, d, 18), on = p(f, d - 3, 6) * (1 - p(f, d + 14, 12, E.doux)), ok = p(f, d + 13, 10); return <div key={a[0]} style={{ position: "absolute", left: 64, right: 64, top: 250 + i * 152, height: 136, borderRadius: 26, display: "grid", gridTemplateColumns: "1fr 220px 250px 270px", alignItems: "center", padding: "0 26px", background: `rgba(253,238,227,${on})`, boxShadow: `inset 0 -1.5px 0 rgba(30,22,14,${0.07 * (1 - on)})` }}>
            <span><b style={{ fontSize: 33, fontWeight: 600, letterSpacing: "-0.01em", display: "block", lineHeight: 1.2 }}>{a[0]}</b><span style={{ fontSize: 22, color: "#8b857d" }}>{a[1]}</span></span>
            <span style={{ textAlign: "right", fontFamily: CHIFFRE, fontSize: 31, color: "#8b857d" }}>{a[2]}</span>
            <span style={{ display: "flex", justifyContent: "flex-end", fontFamily: CHIFFRE, fontWeight: 700, fontSize: 41, letterSpacing: "-0.03em", color: melange(ACCENT, "#1d1a17", ok) }}><Rouleaux texte={a[3]} de={d} duree={18} /></span>
            <span style={{ paddingLeft: 60, display: "flex", alignItems: "center", gap: 18 }}><span style={{ flex: 1, height: 14, borderRadius: 7, background: "#f1ede8", overflow: "hidden" }}><span style={{ display: "block", height: 14, borderRadius: 7, background: ACCENT, width: `${100 * mix(0.16, a[4], t)}%` }} /></span><span style={{ width: 42, height: 42, borderRadius: 21, background: "#1d1a17", display: "grid", placeItems: "center", transform: `scale(${ok})` }}><Check size={24} color="#fff" strokeWidth={3} /></span></span></div>; })}
          <div style={{ position: "absolute", left: 64, right: 64, top: 748, display: "flex", alignItems: "center", gap: 20, opacity: p(f, 1062, 12), transform: `translateY(${(1 - p(f, 1062, 14)) * 20}px)` }}><Tuile taille={58} eclat={0} /><span style={{ fontSize: 30, fontWeight: 500, flex: 1 }}>Préparé par Omega, validé par vous.</span><span style={{ fontSize: 25, color: "#8b857d" }}>À l'instant</span></div>
        </div>
      </div></div> : null}
    <Onde de={clic} x={px} y={py} r={250} />
    {f > 983 && f < 1026 ? <Fleche x={px} y={py} s={mix(1.4, 3.1, mac)} appui={app} op={1 - p(f, 1015, 8, E.doux)} /> : null}
  </AbsoluteFill>;
};
