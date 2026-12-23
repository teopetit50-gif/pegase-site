import { CalendarDays, FileText, Landmark, Package, Truck, type LucideIcon } from "lucide-react";
import React from "react";
import { part } from "../../kit/Mouvement";
import { Boule, choix, MotLumiere, teint } from "../../kit/Nuit";
import { E, mix, p, useF } from "../../kit/theme";
import { abs, D, Gros, lin, Phrase, Scene, vient } from "./monde";

/* ═══ 1 · Evey 0 à 48 ═══ la phrase au milieu des pièces éparpillées ; grises et floues, une seule est nette : le devis que le film va suivre.
   Chaque pièce arrive pleine de lumière, qui la traverse et laisse voir son contenu. À la fin, la caméra pousse dans la phrase, les pièces sortent par les bords. */
const Morceau: React.FC<{ x: number; y: number; k?: number; w: number; I: LucideIcon; nom: string; v: string; flou?: number; vif?: boolean; de: number; pres?: number }> = ({ x, y, k = 1, w, I, nom, v, flou, vif, de, pres = 1 }) => {
  const f = useF(), t = f - de, q = part(f, D.deux, 11); if (t < 0) return null;
  const W = w * k, H = 172 * k, cx = x + W / 2 - 960, cy = y + H / 2 - 540, l = p(t, 0, 15, E.jet), loin = (1 - vient(t, 0, 16)) * 0.16 + 0.0011 * t * pres + 1.1 * q * pres;
  return <div style={{ ...abs(x, y, W, H), opacity: p(t, 0, 3, lin), transform: `translate(${cx * loin}px,${cy * loin}px)`, borderRadius: 40 * k, overflow: "hidden", background: vif ? teint("linear-gradient(180deg,#26232a,#19171c)") : teint("linear-gradient(180deg,#29272f,#1a191e)"), boxShadow: vif ? choix("inset 0 0 0 3px #e29a22, 0 0 70px rgba(226,154,34,.28)", "inset 0 0 0 3px #3f7dff, 0 0 70px rgba(63,125,255,.34)") : teint("inset 0 0 0 2px rgba(255,255,255,.1)"), filter: flou ? `blur(${flou}px)` : undefined }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 30 * k, padding: `0 ${40 * k}px` }}><I size={62 * k} strokeWidth={1.6} color={vif ? teint("#fff") : teint("#a3a1ad")} /><div><Gros t={42 * k} c={vif ? teint("#fff") : teint("#bbb9c5")}>{nom}</Gros><Gros t={36 * k} c={vif ? teint("#b9b5bd") : teint("#85838f")}>{v}</Gros></div></div>
    {l < 1 ? <div style={{ position: "absolute", top: -20, bottom: -20, left: `${-150 + 300 * l}%`, width: "240%", background: "linear-gradient(100deg,transparent,#0b1a40 14%,#2f66e0 34%,#cfe0ff 50%,#2456cf 64%,#0a1536 84%,transparent)", opacity: 1 - p(t, 9, 6, lin) }} /> : null}</div>;
};
export const Un: React.FC = () => (<Scene de={D.un} a={D.deux} v={{ s: 3.3 }} d={11} derive={-0.0006}>
  <Morceau de={5} x={150} y={-34} w={600} k={1.1} I={Truck} nom="Commande" v="200 cartouches" flou={3} /><Morceau de={12} pres={1.3} x={1190} y={96} w={560} k={1.14} I={FileText} nom="Devis" v="24 cartouches" vif />
  <Morceau de={3} x={-150} y={372} w={560} k={0.95} I={CalendarDays} nom="Planning" v="Jeudi" flou={6} /><Morceau de={8} x={1560} y={436} w={560} k={0.95} I={Landmark} nom="Relevé" v="+ 1 240,00 €" flou={7} />
  <Morceau de={10} pres={1.15} x={210} y={766} w={560} k={1.12} I={Package} nom="Stock" v="12 cartouches" flou={2} /><Morceau de={7} pres={1.2} x={1080} y={914} w={620} k={1.2} I={FileText} nom="Facture" v="1 920,00 €" flou={5} />
  <Phrase de={-3} cad={3} y={490} m={["Vos", "outils", "ne", "se", "parlent", "pas."]} /></Scene>);

/* ═══ 2 · Evey 49 à 93 ═══ la lumière seule, puis les mots en grand ; la caméra recule d'un coup, l'onde monte, le dernier mot s'allume et s'épaissit */
export const Deux: React.FC = () => {
  const f = useF(), t = f - D.deux; if (t < 0 || f >= D.trois) return null;
  const r = p(t, 11, 9, E.milieu), n = vient(t, 14, 9);
  return <Scene de={D.deux} a={D.trois} e={{ s: 0.66 }} v={{ s: 0.74 }}>
    <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 50%", transform: `scale(${mix(1.72, 1, r)}) translateX(${mix(60, 0, r)}px)` }}>
      <div style={abs(760, 180, 800, 620, { opacity: n, background: teint("radial-gradient(closest-side,rgba(40,190,190,.2),rgba(80,40,150,.08) 55%,transparent)") })} />
      <Phrase de={D.deux - 4} cad={6} y={490} m={["Omega", "les", { el: <span style={{ display: "inline-block", transformOrigin: "0% 70%", transform: `scale(${mix(0.6, 1, n)})`, marginLeft: 12 }}><MotLumiere plein graisse={Math.round(mix(620, 900, p(t, 14, 26, E.doux)))}>relie.</MotLumiere></span> }]} /></div></Scene>;
};

/* ═══ 3 et 4 · Evey 94 à 165 ═══ sur blanc. La boule pousse les mots et se pose devant eux ; puis « Voici Omega. » s'efface de droite à gauche,
   la boule glisse au centre et grossit, la promesse s'écrit devant elle. Un seul mouvement, sans coupe. */
export const TroisQuatre: React.FC = () => {
  const f = useF(), t = f - D.trois, u = f - D.quatre; if (t < 0 || f >= D.six) return null;
  const g = p(t, 3, 13, E.milieu), z = p(u, -3, 15, E.recul), o = p(u, -7, 7, lin);
  return <Scene de={D.trois} a={D.six} e={{ s: 1.7 }} v={{ s: 0.76, x: -160, rz: -3 }} derive={0.0002}>
    {u < 2 ? <div style={{ position: "absolute", inset: 0, WebkitMaskImage: o > 0 ? `linear-gradient(90deg,#000 ${mix(1230, 640, o) / 19.2}%,transparent ${mix(1420, 780, o) / 19.2}%)` : undefined }}><Phrase x={782} y={490} de={D.trois - 6} cad={0} couleur={teint("#1b1a20")} m={["Voici"]} /><Phrase x={974} y={490} de={D.trois + 11} couleur={teint("#1b1a20")} m={[{ el: <span style={{ paddingLeft: 12 }}><MotLumiere>Omega.</MotLumiere></span> }]} /></div> : null}
    <Boule x={mix(mix(1096, 666, g), 960, z)} y={mix(532, 536, z)} d={mix(196, 724, z) * (1 + 0.0009 * Math.max(0, u))} tour={mix(mix(20, 150, g), 8, z)} clair={mix(0, choix(0, 0.4), z)} />
    <Phrase y={494} de={D.quatre + 1} cad={5} couleur={teint("#232127")} m={["Il", "comprend", "votre", "entreprise."]} /></Scene>;
};
