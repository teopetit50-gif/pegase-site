import React from "react";
import { BookOpenText, FileText } from "lucide-react";
import { CARTE, CHIFFRE, E, melange, mix } from "../../kit/theme";
import { lin, q, useT } from "./outils";
import { Contenu, forme, nb, T } from "./Carte";

/** 27,9 → 29,6 s. « La comptabilité s'écrit. » : deux onglets, puis l'écriture qui s'équilibre. */
export const P14Compta: React.FC = () => {
  const t = useT(), g = q(t, 28.2, 28.46, E.recul), c = (x: number) => 1 - (1 - x) ** 2.4, u = q(t, 28.26, 28.62, c), dev = q(t, 28.2, 28.44, E.doux), bas = forme(t).y + forme(t).h;
  const Boite: React.FC<{ i: number; val: string; a: string; b: string }> = ({ i, val, a, b }) => <div style={{ position: "absolute", left: 688 + i * 154, top: 364, width: 141, height: 101, borderRadius: 16, background: "linear-gradient(180deg,#f9f9fc,#f5f5fa)", boxShadow: "0 0 0 1.3px #e6e6ee" }}><T x={14} y={28} s={22.5} f={CHIFFRE} g={500} style={{ letterSpacing: "-.06em" }}>{val}</T><T x={15} y={57} s={16} c="#5c5c63">{a}</T><T x={15} y={77} s={16} c="#5c5c63">{b}</T></div>;
  const barres: [string, number, string][] = [["Clients", 1, "2 580"], ["Ventes", 2150 / 2580, "2 150"], ["TVA", 430 / 2580, "430"], ["Écart", 0, "0"]];
  return (<Contenu de={27.9} a={29.56} x0={651} y0={188} w0={525}>
    <BookOpenText size={34} color="#c2123a" strokeWidth={2.1} style={{ position: "absolute", left: 687, top: 217 }} /><T x={743} y={235} s={26} g={600}>Comptabilité</T>
    <T x={797} y={280} s={21} d="c" g={550} c={melange("#17171a", "#8a8a92", g)}>Pièces</T><T x={1023} y={280} s={21} d="c" g={550} c={melange("#8a8a92", "#17171a", g)}>Écriture</T>
    <div style={{ position: "absolute", left: 686, width: 452, top: 311, height: 1.4, background: "#ececf0" }} /><div style={{ position: "absolute", left: mix(686, 912, g), width: mix(226, 226, g), top: 309, height: 4, borderRadius: 2, background: "#b80f3a" }} />
    <div style={{ position: "absolute", left: 668, top: 314, width: 492, height: 740, overflow: "hidden" }}>{t < 28.32 ? <div style={{ position: "absolute", left: -668, top: -314, width: 1920, height: 1080, opacity: 1 - q(t, 28.18, 28.3, lin), filter: t > 28.19 ? `blur(${q(t, 28.18, 28.3, lin) * 10}px)` : undefined }}>
      {/* onglet 1 : les pièces */}
      <T x={690} y={354} s={35} f={CHIFFRE}>12</T><T x={750} y={356} s={19} c="#128a53">factures lues</T><T x={690} y={398} s={18} c="#5c5c63">Lues cette nuit, classées par fournisseur</T>
      <svg viewBox="0 0 460 150" style={{ position: "absolute", left: 688, top: 430, width: 460 }}><defs><linearGradient id="g14" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8436b" stopOpacity=".34" /><stop offset="1" stopColor="#e8436b" stopOpacity=".04" /></linearGradient></defs><path d="M40 62 L78 60 L116 60 L154 66 L192 65 L230 62 L268 52 L306 50 L344 49 L382 52 L420 36 L420 140 L40 140Z" fill="url(#g14)" /><path d="M40 62 L78 60 L116 60 L154 66 L192 65 L230 62 L268 52 L306 50 L344 49 L382 52 L420 36" fill="none" stroke="#b80f3a" strokeWidth="2.6" />{[40, 78, 116, 154, 192, 230, 268, 306, 344, 382, 420].map((x, i) => <circle key={x} cx={x} cy={[62, 60, 60, 66, 65, 62, 52, 50, 49, 52, 36][i]} r="3.6" fill="#fff" stroke="#b80f3a" strokeWidth="2" />)}</svg>
      <T x={690} y={640} s={20} g={600}>Dernières pièces</T>{["#33475f", "#b8123a", "#d8902c"].map((k, i) => <div key={k} style={{ position: "absolute", left: 688 + i * 202, top: 668, width: 190, height: 262, borderRadius: 15, background: `linear-gradient(170deg,${melange(k, "#ffffff", 0.2)},${melange(k, "#000000", 0.35)})` }}><div style={{ position: "absolute", left: 30, right: 30, top: 26, height: 146, borderRadius: 6, background: "#fff", padding: 14, boxSizing: "border-box" }}>{[70, 100, 84, 100, 56].map((w, j) => <div key={j} style={{ height: 7, width: `${w}%`, background: j ? "#dfe1e6" : melange(k, "#ffffff", 0.3), borderRadius: 4, marginBottom: 12 }} />)}</div><T x={16} y={212} s={18} c="#fff" g={600}>{["Facture 8841", "Devis D-0312", "Bon BL-0871"][i]}</T><T x={16} y={236} s={15} c="rgba(255,255,255,.76)">{["Papeteries Dumas", "Lemaire SAS", "Dépôt nord"][i]}</T></div>)}
      <div style={{ position: "absolute", left: 690, top: 958, width: 62, height: 6, borderRadius: 4, background: "#b9b9c0" }} />
      </div> : null}
      {/* onglet 2 : l'écriture, dévoilée de gauche à droite */}
      <div style={{ position: "absolute", left: -668, top: -314, width: 1920, height: 1080, maskImage: `linear-gradient(90deg,#000 ${mix(560, 1200, dev)}px,transparent ${mix(660, 1330, dev)}px)`, opacity: q(t, 28.2, 28.26, lin) }}>
        <T x={690} y={340} s={20} g={600}>Facture F-2054 · Lemaire</T>
        <Boite i={0} val={nb(2580 * u, 2)} a="débit" b="clients" /><Boite i={1} val={nb(2150 * u, 2)} a="crédit" b="ventes" /><Boite i={2} val={nb(430 * u, 2)} a="crédit" b="TVA" />
        <T x={690} y={500} s={20} g={600}>Équilibre</T>
        {barres.map(([n, h, w], i) => { const e = q(t, 28.32 + i * 0.045, 28.66 + i * 0.045), H = Math.max(3, h * 104 * e); return <React.Fragment key={n}><div style={{ position: "absolute", left: 717 + i * 116, top: 664 - H, width: 46, height: H, borderRadius: 5, background: i === 0 ? "#c40f3c" : i === 3 ? "#d9d9df" : "#eeb3c0" }} /><T x={740 + i * 116} y={664 - H - 16} s={16.5} d="c" f={CHIFFRE} c="#4c4c53" o={e} style={{ letterSpacing: "-.05em" }}>{w}</T><T x={740 + i * 116} y={683} s={16} d="c" c="#74747b">{n}</T></React.Fragment>; })}
        <T x={690} y={724} s={20} g={600}>Débit et crédit</T>
        <div style={{ position: "absolute", left: 688, top: 752, width: 450, height: 11, borderRadius: 6, background: "#ededf1", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 224 * q(t, 28.5, 28.86), background: "#c40f3c" }} /><div style={{ position: "absolute", left: 226, top: 0, bottom: 0, width: 224 * q(t, 28.6, 28.96), background: "#e7899d" }} /></div>
        <T x={690} y={783} s={16.5} c="#5c5c63" o={q(t, 28.56, 28.76, lin)}><b style={{ color: "#17171a", fontWeight: 600 }}>2 580,00</b> au débit</T><T x={914} y={783} s={16.5} c="#5c5c63" o={q(t, 28.66, 28.86, lin)}><b style={{ color: "#17171a", fontWeight: 600 }}>2 580,00</b> au crédit</T>
        <T x={690} y={824} s={20} g={600}>Pièces reliées</T>
        {["Devis signé", "Bon de livraison", "Facture"].map((n, i) => <React.Fragment key={n}><FileText size={21} color={["#c2123a", "#2563c9", "#1f8a4c"][i]} style={{ position: "absolute", left: 688, top: 847 + i * 34 }} /><T x={724} y={858 + i * 34} s={18.5} c="#2a2a2f">{n}</T><div style={{ position: "absolute", left: 908, top: 854 + i * 34, width: 134, height: 8, borderRadius: 5, background: "#ededf1", overflow: "hidden" }}><div style={{ width: `${100 * q(t, 28.56 + i * 0.08, 28.98 + i * 0.08)}%`, height: 8, borderRadius: 5, background: "#b80f3a" }} /></div><T x={1138} y={858 + i * 34} s={17.5} d="d" c="#2a2a2f" o={q(t, 28.8 + i * 0.08, 28.96 + i * 0.08, lin)}>reliée</T></React.Fragment>)}
        <div style={{ position: "absolute", left: 686, top: Math.min(968, bas - 74), width: 454, height: 51, borderRadius: 12, background: "#fdecf0" }}><T x={18} y={26} s={19} g={600}>Votre accord</T><T x={356} y={26} s={18.5} d="d" g={600} c="#b80f3a">À valider</T>{[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 374 + i * 16, top: 20.5, width: 11, height: 11, borderRadius: 8, boxSizing: "border-box", border: "2.4px solid #b80f3a", background: i < 3 && t > 28.76 + i * 0.09 ? "#b80f3a" : "transparent" }} />)}</div>
      </div>
    </div>
  </Contenu>);
};
void CARTE;
